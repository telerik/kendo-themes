/* global figma */
/**
 * Figma writer for the transformed kit: library first, then components and their presentation.
 */

const PLUGIN_KEY = 'fk-id';
const SCRATCH_KEY = 'managed-scratch-file';

/** Figma sometimes rejects with strings or plain objects; keep whatever it gave us. */
function describe(error) {
    if (error instanceof Error) {
        return error.message || error.name;
    }
    if (typeof error === 'string') {
        return error;
    }
    try {
        return JSON.stringify(error);
    // eslint-disable-next-line no-unused-vars
    } catch (e) {
        return String(error);
    }
}

/** Runs one step and prefixes any failure with where it happened. */
async function step(label, fn) {
    try {
        return await fn();
    } catch (error) {
        throw new Error(`${label} → ${describe(error)}`, { cause: error });
    }
}

// #region library
const SINGLE_PAGE_GAP = 400;
/** Vertical gap between the templates sharing a page (the kit's sections sit 64 apart). */
const TEMPLATE_GAP = 64;

async function inspectFile() {
    const pages = [ ...figma.root.children ];
    await Promise.all(pages.map((page) => page.loadAsync()));
    const [ collections, effects, texts, paints, grids ] = await Promise.all([
        figma.variables.getLocalVariableCollectionsAsync(),
        figma.getLocalEffectStylesAsync(),
        figma.getLocalTextStylesAsync(),
        figma.getLocalPaintStylesAsync(),
        figma.getLocalGridStylesAsync(),
    ]);
    const currentPages = figma.root.children;
    if (currentPages.length !== pages.length || currentPages.some((page, index) => page.id !== pages[index].id)) {
        throw new Error('The pages changed while AutoKit was checking the file. Try Rebuild again.');
    }
    const assets = [ ...effects, ...texts, ...paints, ...grids, ...collections ];
    return { pages, assets, empty: !assets.length && pages.every((page) => !page.children.length) };
}

async function assertBlankFile() {
    if (!(await inspectFile()).empty) {
        throw new Error(`"${figma.root.name}" isn't blank. AutoKit builds a fresh kit: run it in a new, empty design file.`);
    }
}

function isManagedFile() {
    return figma.root.getPluginData(SCRATCH_KEY) === '1';
}

export async function requiresReplacement() {
    if (isManagedFile()) {
        return false;
    }
    const { empty, pages } = await inspectFile();
    return !empty || pages.length > 1;
}

/**
 * The `Kendo` collection, one mode: every variable from code with its scopes, the CSS token as WEB code
 * syntax and description, raw values first and aliases after. Keyed by name and by CSS token.
 */
function createVariables(lib) {
    const collection = figma.variables.createVariableCollection(lib.collection);
    const modeId = collection.modes[0].modeId;
    collection.renameMode(modeId, lib.mode);
    const vars = new Map();
    lib.variables.forEach((item) => {
        const variable = figma.variables.createVariable(item.name, collection, item.type);
        variable.scopes = item.scopes;
        variable.description = item.description || item.token;
        variable.setVariableCodeSyntax('WEB', item.codeSyntax || `var(${item.token})`);
        if (item.hidden) {
            variable.hiddenFromPublishing = true;
        }
        vars.set(item.name, variable);
        vars.set(item.token, variable);
    });
    lib.variables.forEach((item) => {
        const target = item.alias && vars.get(item.alias);
        vars.get(item.name).setValueForMode(modeId, target ? figma.variables.createVariableAlias(target) : item.value);
    });
    // Page chrome mixes (`--kendo-color-border-alt 50%`) the same way bind.mjs does for components (D20).
    vars.mix = (token, percent) => {
        const base = vars.get(token);
        const name = base && base.name.replace(/\/([^/]+)$/, `/_$1-${percent}`);
        if (!base || vars.has(name)) {
            return base && vars.get(name);
        }
        const css = `color-mix(in srgb, var(${token}) ${percent}%, transparent)`;
        const value = base.valuesByMode[modeId];
        const mix = figma.variables.createVariable(name, collection, 'COLOR');
        mix.scopes = base.scopes;
        mix.description = `${css}\nGenerated from ${base.name} at ${percent}%.`;
        mix.setVariableCodeSyntax('WEB', css);
        mix.hiddenFromPublishing = true;
        mix.setValueForMode(modeId, { r: value.r, g: value.g, b: value.b, a: (value.a ?? 1) * percent / 100 });
        vars.set(name, mix);
        return mix;
    };
    return vars;
}

/** `elevation/N`: the theme's shadows. CSS never draws a box's shadow under it, so neither does Figma. */
function createEffectStyles(effectStyles, vars) {
    const styles = new Map();
    effectStyles.forEach((item) => {
        const style = figma.createEffectStyle();
        style.name = item.name;
        style.description = item.token;
        style.effects = effectsOf(item.effects, vars);
        styles.set(item.name, style);
    });
    return styles;
}
// #endregion

// #region fonts
function walk(node, fn) {
    fn(node);
    (node.children || []).forEach((child) => walk(child, fn));
}

const fontKey = ({ family, style, monospaceFallbacks }) =>
    `${family}|${style}${monospaceFallbacks ? `|monospace:${monospaceFallbacks.join(',')}` : ''}`;

export async function loadFonts(componentSets, presentations) {
    const wanted = new Map();
    const collect = (n) => {
        if (n.type === 'TEXT') {
            wanted.set(fontKey(n.font), n.font);
        }
        if (n.type === 'INSTANCE') {
            n.overrides.filter((o) => o.props.font).forEach((o) => wanted.set(fontKey(o.props.font), o.props.font));
        }
        n.svgPaints?.forEach(({ font }) => {
            if (font) {
                wanted.set(fontKey(font), font);
            }
        });
    };
    componentSets.forEach((set) => set.variants.forEach((v) => walk(v.node, collect)));
    presentations.forEach(({ node }) => walk(node, collect));
    const loaded = new Map();
    const missing = [];
    for (const [ key, font ] of wanted) {
        const styles = [ ...new Set([ font.style, font.style.replace(' ', '') ]) ];
        const candidates = font.monospaceFallbacks
            ? [ ...new Set([ ...styles, 'Regular' ]) ].flatMap((style) =>
                [ ...new Set([ ...font.monospaceFallbacks, 'Roboto Mono', 'IBM Plex Mono' ]) ].map((family) => ({ family, style })))
            : [
                ...styles.map((style) => ({ family: font.family, style })),
                { family: 'Inter', style: font.style },
                { family: 'Inter', style: 'Regular' },
            ];
        for (const candidate of candidates) {
            try {
                await figma.loadFontAsync(candidate);
                loaded.set(key, candidate);
                break;
            // eslint-disable-next-line no-unused-vars
            } catch (error) {
                missing.push(fontKey(candidate));
            }
        }
        if (!loaded.has(key)) {
            throw new Error(`No available ${font.monospaceFallbacks ? 'monospace ' : ''}font for ${font.family} ${font.style}.`);
        }
    }
    return { loaded, missing };
}
// #endregion

// #region nodes
function paintOf(tv, vars) {
    if (tv.type === 'IMAGE') {
        const image = figma.createImage(figma.base64Decode(tv.src.slice(tv.src.indexOf(',') + 1)));
        if (tv.mode === 'STRETCH') {
            // The Plugin API calls this CROP; identity maps the entire image to the layer.
            return { type: 'IMAGE', imageHash: image.hash, scaleMode: 'CROP', imageTransform: [ [ 1, 0, 0 ], [ 0, 1, 0 ] ] };
        }
        return {
            type: 'IMAGE', imageHash: image.hash, scaleMode: tv.mode,
            ...(tv.mode === 'TILE' ? { scalingFactor: tv.scalingFactor } : {}),
        };
    }
    if (tv.type === 'GRADIENT_LINEAR') {
        return {
            type: 'GRADIENT_LINEAR',
            gradientTransform: tv.transform || [ [ 1, 0, 0 ], [ 0, 1, 0 ] ],
            gradientStops: tv.stops.map((stop, index) => {
                const variable = vars.get(stop.variable) || (stop.token && vars.get(stop.token));
                const color = { ...stop.value, a: stop.value.a * (stop.opacity ?? 1) };
                return {
                    position: stop.position ?? index / (tv.stops.length - 1),
                    color,
                    ...(variable ? { boundVariables: { color: figma.variables.createVariableAlias(variable) } } : {}),
                };
            }),
        };
    }
    const c = tv.value;
    const variable = vars.get(tv.variable) || (tv.token && vars.get(tv.token));
    const boundOpacity = tv.opacity === undefined || tv.opacity === null ? 1 : tv.opacity;
    const opacity = variable ? boundOpacity : c.a * boundOpacity;
    const paint = { type: 'SOLID', color: { r: c.r, g: c.g, b: c.b }, opacity };
    // Figma takes a bound paint's opacity from the variable's alpha; mixed colors bind a `_x-N` variable (D20).
    return variable ? figma.variables.setBoundVariableForPaint(paint, 'color', variable) : paint;
}

function bindNumber(node, field, tv, vars) {
    // A raw value over a bound one (e.g. an override of a token padding) must drop the binding first.
    if (node.boundVariables && node.boundVariables[field]) {
        node.setBoundVariable(field, null);
    }
    node[field] = tv.value;
    const variable = vars.get(tv.variable) || (tv.token && vars.get(tv.token));
    if (variable && !tv.localOverride) {
        node.setBoundVariable(field, variable);
    }
}

/** Raw typography plus the font variables it binds (D19: no text styles); `props` may be a partial override. */
async function applyTypography(node, props, ctx) {
    if (props.font) {
        node.fontName = ctx.fonts.get(fontKey(props.font));
    }
    if (props.fontSize) {
        bindNumber(node, 'fontSize', props.fontSize, ctx.vars);
    }
    if (typeof props.lineHeight === 'number') {
        node.lineHeight = { unit: 'PIXELS', value: props.lineHeight };
    }
    if (typeof props.letterSpacing === 'number') {
        node.letterSpacing = { unit: 'PIXELS', value: props.letterSpacing };
    }
    if (props.fontVars) {
        bindFontVars(node, props.fontVars, ctx);
    }
}

/** Font family, weight and letter spacing bound to their variables; a binding Figma rejects stays raw, with a warning. */
function bindFontVars(node, fontVars, ctx) {
    Object.entries(fontVars).forEach(([ field, tv ]) => {
        const variable = tv && (ctx.vars.get(tv.variable) || (tv.token && ctx.vars.get(tv.token)));
        if (!variable) {
            return;
        }
        try {
            node.setBoundVariable(field, variable);
        } catch (error) {
            ctx.warn(`text ${field} → ${variable.name}: ${describe(error)}`);
        }
    });
}

async function applyText(node, n, ctx) {
    node.fontName = ctx.fonts.get(fontKey(n.font));
    node.characters = n.characters;
    node.fills = n.color ? [ paintOf(n.color, ctx.vars) ] : [];
    node.textCase = n.textCase;
    node.textAlignHorizontal = n.textAlign;
    node.textAutoResize = 'WIDTH_AND_HEIGHT';
    await applyTypography(node, n, ctx);
    if (n.hyperlink) {
        node.setRangeHyperlink(0, node.characters.length, { type: 'URL', value: n.hyperlink });
    }
    if (n.textDecoration) {
        node.textDecoration = n.textDecoration;
    }
}

function applySvgColor(node, color, ctx) {
    if (!color) {
        return;
    }
    const recolor = (paints) => paints.map((p) => (p.type === 'SOLID' ? paintOf(color, ctx.vars) : p));
    node.findAll((child) => child.type === 'VECTOR' || child.type === 'BOOLEAN_OPERATION').forEach((vector) => {
        vector.fills = recolor(vector.fills);
        vector.strokes = recolor(vector.strokes);
    });
}

export function applySvgPaints(node, svgPaints, ctx) {
    const entries = new Map(svgPaints.map((entry) => [ entry.marker, entry ]));
    const required = new Set(svgPaints.filter((entry) => !entry.optional).map((entry) => entry.marker));
    const found = new Set();
    const entryFor = (paint) => paint.type === 'SOLID' && entries.get(
        (Math.round(paint.color.r * 255) << 16) | (Math.round(paint.color.g * 255) << 8) | Math.round(paint.color.b * 255));
    const bindPaints = (paints) => paints.map((paint) => {
        const entry = entryFor(paint);
        if (!entry) {
            return paint;
        }
        found.add(entry.marker);
        const bound = paintOf(entry.color, ctx.vars);
        return { ...paint, ...bound, opacity: (paint.opacity ?? 1) * (bound.opacity ?? 1) };
    });
    node.findAll((child) => [ 'VECTOR', 'BOOLEAN_OPERATION', 'TEXT' ].includes(child.type)).forEach((child) => {
        if (child.type === 'TEXT' && Array.isArray(child.fills)) {
            const font = child.fills.map((paint) => entryFor(paint)?.font).find(Boolean);
            if (font) {
                child.fontName = ctx.fonts.get(fontKey(font));
            }
        }
        for (const field of [ 'fills', 'strokes' ]) {
            if (child.type === 'TEXT' && field === 'fills' && child.fills === figma.mixed) {
                child.getStyledTextSegments([ 'fills' ]).forEach(({ start, end, fills }) => {
                    if (Array.isArray(fills)) {
                        child.setRangeFills(start, end, bindPaints(fills));
                    }
                });
                continue;
            }
            if (!Array.isArray(child[field])) {
                continue;
            }
            child[field] = bindPaints(child[field]);
        }
    });
    const missing = svgPaints.filter((entry) => required.has(entry.marker) && !found.has(entry.marker));
    if (missing.length) {
        const details = missing.slice(0, 5).map((entry) => entry.source || `paint ${entry.marker}`).join(', ');
        throw new Error(`SVG importer did not preserve ${missing.length} individually painted shape(s): ${details}.`);
    }
}

function applySvgStrokeWidth(node, strokeWidth, ctx) {
    if (!strokeWidth) {
        return;
    }
    node.findAll((child) => (child.type === 'VECTOR' || child.type === 'BOOLEAN_OPERATION')
        && Array.isArray(child.strokes) && child.strokes.length > 0).forEach((vector) => {
        bindNumber(vector, 'strokeWeight', strokeWidth, ctx.vars);
    });
}

function applyStrokes(node, strokes, ctx) {
    if (!strokes) {
        node.strokes = [];
        return;
    }
    if (strokes.color) {
        node.strokes = [ paintOf(strokes.color, ctx.vars) ];
        node.strokeAlign = 'INSIDE';
    }
    if (!strokes.weights) {
        return;
    }
    bindNumber(node, 'strokeTopWeight', strokes.weights.top, ctx.vars);
    bindNumber(node, 'strokeRightWeight', strokes.weights.right, ctx.vars);
    bindNumber(node, 'strokeBottomWeight', strokes.weights.bottom, ctx.vars);
    bindNumber(node, 'strokeLeftWeight', strokes.weights.left, ctx.vars);
}

function applyRadius(node, radius, ctx) {
    bindNumber(node, 'topLeftRadius', radius.topLeft, ctx.vars);
    bindNumber(node, 'topRightRadius', radius.topRight, ctx.vars);
    bindNumber(node, 'bottomRightRadius', radius.bottomRight, ctx.vars);
    bindNumber(node, 'bottomLeftRadius', radius.bottomLeft, ctx.vars);
}

function applyPadding(node, padding, ctx) {
    bindNumber(node, 'paddingTop', padding.top, ctx.vars);
    bindNumber(node, 'paddingRight', padding.right, ctx.vars);
    bindNumber(node, 'paddingBottom', padding.bottom, ctx.vars);
    bindNumber(node, 'paddingLeft', padding.left, ctx.vars);
}

function effectsOf(effects, vars) {
    return effects.map((e) => {
        if (e.type === 'BACKGROUND_BLUR' || e.type === 'LAYER_BLUR') {
            return { type: e.type, blurType: 'NORMAL', radius: e.radius, visible: true };
        }
        const effect = {
            type: e.type,
            color: e.color,
            offset: e.offset,
            radius: e.radius,
            spread: e.spread,
            visible: true,
            blendMode: 'NORMAL',
            ...(e.type === 'DROP_SHADOW' ? { showShadowBehindNode: false } : {}),
        };
        const variable = e.variable && vars.get(e.variable);
        return variable ? figma.variables.setBoundVariableForEffect(effect, 'color', variable) : effect;
    });
}

async function applyEffects(node, effects, effectStyle, ctx) {
    const style = effectStyle && ctx.styles.effect.get(effectStyle);
    if (style) {
        await node.setEffectStyleIdAsync(style.id);
        return;
    }
    if (node.effectStyleId) {
        await node.setEffectStyleIdAsync('');
    }
    node.effects = effectsOf(effects || [], ctx.vars);
}

function applyLayoutAlign(node, layout, ctx) {
    node.primaryAxisAlignItems = layout.primaryAlign;
    node.counterAxisAlignItems = layout.counterAlign === 'BASELINE' && layout.mode === 'VERTICAL' ? 'MIN' : layout.counterAlign;
    bindNumber(node, 'itemSpacing', layout.gap, ctx.vars);
}

async function applyFrame(node, n, ctx) {
    node.fills = n.fills.map((f) => paintOf(f, ctx.vars));
    node.clipsContent = Boolean(n.clip);
    if (n.strokes) {
        applyStrokes(node, n.strokes, ctx);
    }
    applyRadius(node, n.radius, ctx);
    await applyEffects(node, n.effects, n.effectStyle, ctx);

    if (n.layout.mode === 'NONE') {
        node.resize(Math.max(n.width, 0.01), Math.max(n.height, 0.01));
        return;
    }
    node.layoutMode = n.layout.mode;
    node.layoutWrap = n.layout.wrap ? 'WRAP' : 'NO_WRAP';
    node.primaryAxisSizingMode = 'AUTO';
    node.counterAxisSizingMode = 'AUTO';
    node.strokesIncludedInLayout = true;
    applyLayoutAlign(node, n.layout, ctx);
    applyPadding(node, n.padding, ctx);
    applyMinSize(node, n.minSize);
}

function applyMinSize(node, minSize) {
    if (!minSize || node.layoutMode === 'NONE') {
        return;
    }
    node.minWidth = minSize.width > 0 ? minSize.width : null;
    node.minHeight = minSize.height > 0 ? minSize.height : null;
}

/** Applies instance overrides (diffs computed in scripts/compose.mjs), shallow paths first. */
async function applyOverrides(instance, overrides, ctx) {
    for (const { path, props } of [ ...overrides ].sort((a, b) => a.path.length - b.path.length)) {
        const target = path.reduce((node, i) => node && node.children && node.children[i], instance);
        if (!target) {
            throw new Error(`no layer at [${path}] (instance has ${instance.children.map((c) => c.name).join(', ')})`);
        }
        await step(`[${path}] ${target.name} {${Object.keys(props).join(',')}}`, () => applyOverride(target, props, ctx));
    }
}

async function applyOverride(target, props, ctx) {
    if (props.swap) {
        target.swapComponent(ctx.component(props.swap));
    }
    if (props.layerOpacity && props.opacity === undefined) {
        bindNumber(target, 'opacity', props.layerOpacity, ctx.vars);
    }
    if (props.svgStrokeWidth) {
        applySvgStrokeWidth(target, props.svgStrokeWidth, ctx);
    }
    if (props.fills) {
        target.fills = props.fills.map((f) => paintOf(f, ctx.vars));
    }
    if ('strokes' in props) {
        applyStrokes(target, props.strokes, ctx);
    }
    if (props.radius) {
        applyRadius(target, props.radius, ctx);
    }
    if (props.padding && target.layoutMode !== 'NONE') {
        applyPadding(target, props.padding, ctx);
    }
    if (props.layout && props.layout.mode !== 'NONE' && target.layoutMode !== 'NONE') {
        applyLayoutAlign(target, props.layout, ctx);
    }
    if (props.sizing && target.layoutMode !== 'NONE') {
        // Inside an instance the frame is always in its parent's flow; FIXED takes `props.size`, set below.
        const inFlow = target.parent && 'layoutMode' in target.parent && target.parent.layoutMode !== 'NONE';
        const axis = (value) => (value === 'FILL' && !inFlow ? 'FIXED' : value);
        target.layoutSizingHorizontal = axis(props.sizing.horizontal);
        target.layoutSizingVertical = axis(props.sizing.vertical);
    }
    if ('minSize' in props) {
        applyMinSize(target, props.minSize);
    }
    if ('effects' in props || 'effectStyle' in props) {
        await applyEffects(target, props.effects, props.effectStyle, ctx);
    }
    if (props.characters !== undefined) {
        target.characters = props.characters;
    }
    if (target.type === 'TEXT') {
        await applyTypography(target, props, ctx);
    }
    if (props.textCase) {
        target.textCase = props.textCase;
    }
    if (props.textAlign) {
        target.textAlignHorizontal = props.textAlign;
    }
    if (props.textDecoration) {
        target.textDecoration = props.textDecoration;
    }
    if (props.textTruncation) {
        target.textTruncation = props.textTruncation;
        target.maxLines = props.textTruncation === 'ENDING' ? 1 : null;
    }
    if ('color' in props) {
        if (target.type === 'TEXT') {
            target.fills = props.color ? [ paintOf(props.color, ctx.vars) ] : [];
        } else {
            applySvgColor(target, props.color, ctx);
        }
    }
    if (props.size) {
        // A missing axis keeps its size and sizing mode (resize() fixes both axes of an auto layout child).
        const keep = 'layoutSizingHorizontal' in target ? [ target.layoutSizingHorizontal, target.layoutSizingVertical ] : null;
        target.resize(Math.max(props.size.width ?? target.width, 0.01), Math.max(props.size.height ?? target.height, 0.01));
        if (keep && target.parent && 'layoutMode' in target.parent && target.parent.layoutMode !== 'NONE') {
            if (props.size.width === undefined) {
                target.layoutSizingHorizontal = keep[0];
            }
            if (props.size.height === undefined) {
                target.layoutSizingVertical = keep[1];
            }
        }
    }
    if (props.opacity !== undefined) {
        bindNumber(target, 'opacity', props.layerOpacity || { value: props.opacity, token: null }, ctx.vars);
    }
    if (props.visible !== undefined) {
        target.visible = props.visible;
    }
}

const uniformConstraints = (value) => ({ horizontal: value, vertical: value });

function placeInParent(placement, placements) {
    const { node, n, parent } = placement;
    parent.appendChild(node);
    if (!parent.layoutMode || parent.layoutMode === 'NONE') {
        node.x = n.x;
        node.y = n.y;
        const constraints = n.constraints ? uniformConstraints(n.constraints) : n.sizing && {
            horizontal: n.sizing.horizontal === 'FILL' ? 'STRETCH' : 'MIN',
            vertical: n.sizing.vertical === 'FILL' ? 'STRETCH' : 'MIN',
        };
        if (constraints?.horizontal === 'STRETCH' || constraints?.vertical === 'STRETCH') {
            // A filling ancestor can temporarily collapse during construction. Stretching through
            // a negative inner size makes Figma reflect the child, even after the ancestor grows.
            node.constraints = uniformConstraints('MIN');
            placements.push({ ...placement, constraints, absolute: false });
        } else if (constraints) {
            node.constraints = constraints;
        }
        return;
    }
    if (n.absolute) {
        node.layoutPositioning = 'ABSOLUTE';
        placements.push({ ...placement, constraints: n.constraints && uniformConstraints(n.constraints), absolute: true });
    }
}

const canHug = (node) => node.type === 'TEXT' || Boolean(node.layoutMode && node.layoutMode !== 'NONE');

/**
 * Figma sizing per axis (`n.sizing`, see `sizingOf` in fk.js). Runs once the node's children exist:
 * a FILL child turns a hugging parent fixed at whatever size it has at that moment, so the parent's
 * own sizing must be set after its children.
 */
function applySizing(node, n, parent) {
    const inFlow = Boolean(parent) && parent.layoutMode !== 'NONE' && !n.absolute;
    const fallback = canHug(node) ? 'HUG' : 'FIXED';
    const sizing = n.sizing ? { ...n.sizing } : { horizontal: fallback, vertical: fallback };
    if (!n.sizing && n.grow && inFlow) {
        sizing[parent.layoutMode === 'HORIZONTAL' ? 'horizontal' : 'vertical'] = 'FILL';
    }
    const resolve = (value) => {
        if (value === 'HUG' && !canHug(node)) {
            return 'FIXED';
        }
        return value === 'FILL' && !inFlow ? 'FIXED' : value;
    };
    const h = resolve(sizing.horizontal);
    const v = resolve(sizing.vertical);
    if (h === 'FIXED' || v === 'FIXED') {
        node.resize(h === 'FIXED' ? Math.max(n.width, 0.01) : node.width, v === 'FIXED' ? Math.max(n.height, 0.01) : node.height);
    }
    if (inFlow) {
        node.layoutSizingHorizontal = h;
        node.layoutSizingVertical = v;
    } else if (node.type !== 'TEXT' && canHug(node)) {
        const mode = (value) => (value === 'HUG' ? 'AUTO' : 'FIXED');
        const [ primary, counter ] = node.layoutMode === 'HORIZONTAL' ? [ h, v ] : [ v, h ];
        node.primaryAxisSizingMode = mode(primary);
        node.counterAxisSizingMode = mode(counter);
    }
    if (node.type === 'TEXT') {
        let resize = 'NONE';
        if (h === 'HUG') {
            resize = 'WIDTH_AND_HEIGHT';
        } else if (v === 'HUG') {
            resize = 'HEIGHT';
        }
        node.textAutoResize = resize;
    }
}

/**
 * Place absolute and stretch-constrained children parent-first after layout settles.
 * Use the measured browser insets, even if a Figma auto-layout sibling has slightly different metrics.
 */
function placeDeferred(placements) {
    for (const { node, n, parent, parentN, constraints, absolute } of placements) {
        const fit = (dimension, axis) => {
            if (constraints?.[axis] === 'STRETCH') {
                return Math.max(n[dimension] + parent[dimension] - parentN[dimension], 0.01);
            }
            return absolute ? Math.max(n[dimension], 0.01) : node[dimension];
        };
        const width = fit('width', 'horizontal');
        const height = fit('height', 'vertical');
        if (Math.abs(width - node.width) > 0.001 || Math.abs(height - node.height) > 0.001) {
            node.resize(width, height);
        }
        if (n.rotation || n.verticalText) {
            placeMeasuredTransform(node, n);
        } else {
            node.x = n.x;
            node.y = n.y;
        }
        if (constraints) {
            node.constraints = constraints;
        }
    }
}

function placeMeasuredTransform(node, n) {
    const [ [ a, c, x ], [ b, d, y ] ] = n.rotation || [ [ 0, -1, n.height ], [ 1, 0, 0 ] ];
    node.relativeTransform = [ [ a, c, n.x + x ], [ b, d, n.y + y ] ];
}

async function createNode(n, parent, ctx, parentN = null) {
    const root = !parent;
    if (root) {
        ctx.placements = [];
    }
    let node;
    if (n.type === 'SET') {
        const entry = ctx.sceneSets.get(n.name);
        if (!entry || entry.components.length !== n.variants.length) {
            throw new Error(`Missing or incomplete presentation set "${n.name}".`);
        }
        node = entry.node;
        parent.appendChild(node);
        ctx.sceneSets.delete(n.name);
        if (node.type !== 'COMPONENT_SET') {
            node.x = n.x + n.variants[0].x;
            node.y = n.y + n.variants[0].y;
            return node;
        }
        node.x = n.x;
        node.y = n.y;
        node.resizeWithoutConstraints(n.width, n.height);
        for (const { variant, x, y } of n.variants) {
            const component = ctx.component({ set: n.name, variant });
            component.x = x;
            component.y = y;
        }
        return node;
    } else if (n.type === 'TEXT') {
        node = figma.createText();
        await applyText(node, n, ctx);
    } else if (n.type === 'SVG') {
        const drawn = figma.createNodeFromSvg(n.svg);
        // An icon is its own component (templates/icon.figma.tsx): the drawn layers move into it.
        node = parent ? drawn : figma.createComponent();
        if (!parent) {
            node.resize(Math.max(drawn.width, 0.01), Math.max(drawn.height, 0.01));
            [ ...drawn.children ].forEach((child) => node.appendChild(child));
            drawn.remove();
        }
        node.fills = [];
        node.resize(Math.max(n.width, 0.01), Math.max(n.height, 0.01));
        node.clipsContent = n.svgClip ?? true;
        if (n.svgPaints) {
            applySvgPaints(node, n.svgPaints, ctx);
        }
        applySvgColor(node, n.color, ctx);
        applySvgStrokeWidth(node, n.svgStrokeWidth, ctx);
    } else if (n.type === 'INSTANCE') {
        node = await step(`instance "${n.name}" of ${n.set}`, () => ctx.component(n).createInstance());
        await step(`overrides on "${n.name}"`, () => applyOverrides(node, n.overrides, ctx));
    } else {
        node = parent || ctx.sceneSets ? figma.createFrame() : figma.createComponent();
        await applyFrame(node, n, ctx);
    }
    node.name = n.name;
    node.opacity = n.opacity;
    if (n.layerOpacity) {
        bindNumber(node, 'opacity', n.layerOpacity, ctx.vars);
    }
    node.visible = n.visible;
    if (parent) {
        placeInParent({ node, n, parent, parentN }, ctx.placements);
    }
    if (n.type === 'FRAME') {
        for (const child of n.children) {
            await createNode(child, node, ctx, n);
        }
    }
    applySizing(node, n, parent);
    // Resizing an auto-layout child in a free-positioned parent can shift its origin in Figma.
    if (parent && (!parent.layoutMode || parent.layoutMode === 'NONE')) {
        node.x = n.x;
        node.y = n.y;
    }
    if (n.type === 'TEXT' && n.textTruncation === 'ENDING') {
        node.textTruncation = 'ENDING';
        node.maxLines = 1;
    }
    if (n.rotation || n.verticalText) {
        placeMeasuredTransform(node, n);
    }
    if (root) {
        placeDeferred(ctx.placements);
    }
    return node;
}
// #endregion

// #region component sets
const variantKey = (variant) => variant.map((p) => p.join('=')).join(', ');
const nodeAt = (root, path) => path.reduce((node, i) => node.children[i], root);

function addProperties(owner, set, components, ctx) {
    const keys = new Map();
    set.properties.forEach((p) => {
        const defaultValue = p.type === 'INSTANCE_SWAP' ? ctx.component(p.defaultRef).id : p.defaultValue;
        try {
            keys.set(p.name, owner.addComponentProperty(p.name, p.type, defaultValue));
        } catch (error) {
            // Slots are newer than the rest of the Plugin API; without them the frame stays a plain frame.
            if (p.type !== 'SLOT') {
                throw error;
            }
            ctx.warnings.push(`slot "${set.name} › ${p.name}": ${describe(error)}`);
        }
    });
    set.variants.forEach((v, i) => {
        // A frame turned into a slot rejects references on its content, so slots are bound last.
        const isSlot = (b) => b.field === 'slotContentId';
        const bound = v.bindings.filter((b) => keys.has(b.name));
        [ ...bound.filter((b) => !isSlot(b)), ...bound.filter(isSlot) ].forEach((b) => {
            const node = nodeAt(components[i], b.path);
            try {
                node.componentPropertyReferences = { ...(node.componentPropertyReferences || {}), [b.field]: keys.get(b.name) };
            } catch (error) {
                if (!isSlot(b) && /slot sublayer/.test(describe(error))) {
                    ctx.warnings.push(`"${set.name}" › "${node.name}" ${b.field}: ${describe(error)}`);
                    return;
                }
                throw error;
            }
        });
        v.exposed.forEach((path) => {
            const node = nodeAt(components[i], path);
            try {
                node.isExposedInstance = true;
            } catch (error) {
                // Figma doesn't expose instances inside a slot; the instance stays, unexposed.
                if (!/within slots/.test(describe(error))) {
                    throw error;
                }
                ctx.warnings.push(`"${set.name}" › "${node.name}" not exposed: ${describe(error)}`);
            }
        });
    });
}

/**
 * Variants that carry their own label (`label`) are laid out as the kit's Popup page is: columns as wide as
 * their variants, top-aligned, rows separated by room for the next row's labels. Returns the labels' positions.
 */
function layoutLabelled(componentSet, set, components) {
    const padX = 20;
    const padY = 23;
    const gapX = 60;
    const rowGap = 156;
    const labelOffset = 61;
    const columnAxes = [ set.columns || [] ].flat();
    const keyOf = (v, axes) => axes.map((axis) => Object.fromEntries(v.variant)[axis]).join(', ');
    const colKeys = [ ...new Set(set.variants.map((v) => keyOf(v, columnAxes))) ];
    const rowKeys = [ ...new Set(set.variants.map((v) => v.variant.filter(([ k ]) => !columnAxes.includes(k)).map((p) => p.join('=')).join(', '))) ];
    const rowOf = (v) => rowKeys.indexOf(v.variant.filter(([ k ]) => !columnAxes.includes(k)).map((p) => p.join('=')).join(', '));
    const colOf = (v) => colKeys.indexOf(keyOf(v, columnAxes));
    const colW = colKeys.map(() => 0);
    const rowH = rowKeys.map(() => 0);
    components.forEach((c, i) => {
        const v = set.variants[i];
        colW[colOf(v)] = Math.max(colW[colOf(v)], c.width);
        rowH[rowOf(v)] = Math.max(rowH[rowOf(v)], c.height);
    });
    const colX = colW.map((_, i) => padX + colW.slice(0, i).reduce((sum, w) => sum + w + gapX, 0));
    const rowY = rowH.map((_, i) => padY + rowH.slice(0, i).reduce((sum, h) => sum + h + rowGap, 0));
    const labels = [];
    components.forEach((c, i) => {
        const v = set.variants[i];
        c.x = colX[colOf(v)];
        c.y = rowY[rowOf(v)];
        labels.push({ text: v.label, x: c.x, y: c.y - labelOffset });
    });
    const right = colX[colX.length - 1] + colW[colW.length - 1];
    componentSet.resizeWithoutConstraints(right + padX * 2, rowY[rowY.length - 1] + rowH[rowH.length - 1] + padY);
    return { labelled: labels };
}

/**
 * Variants in a grid: the `columns` axes across, everything else down. With page chrome, rows are grouped
 * into blocks (e.g. per Size) and each block gets room above it for its column labels.
 * Review labels are measured before positioning the grid so longer headings can widen their columns.
 */
async function layoutGrid(componentSet, set, components, labelContext) {
    if (componentSet.type !== 'COMPONENT_SET') {
        const [ variant ] = set.variants;
        return labelContext && variant.label ? setLabels(set, { labelled: [ { text: variant.label, x: 0, y: -58 } ] }, labelContext) : [];
    }
    if (set.variants.some((v) => v.label)) {
        const geometry = layoutLabelled(componentSet, set, components);
        return labelContext ? setLabels(set, geometry, labelContext) : [];
    }
    const chrome = set.chrome || null;
    const gap = 24;
    const pad = 32;
    const blockExtra = chrome ? 48 : 0;
    const columnAxes = [ set.columns || [] ].flat();
    const cols = [];
    const rows = [];
    const blocks = [];
    const index = (list, key, make) => {
        let at = list.findIndex((item) => item.key === key);
        if (at < 0) {
            list.push({ key, ...make() });
            at = list.length - 1;
        }
        return list[at];
    };
    const cells = set.variants.map((v) => {
        const values = Object.fromEntries(v.variant);
        const colKey = columnAxes.map((axis) => values[axis]).join(', ');
        const rowKey = v.variant.filter(([ k ]) => !columnAxes.includes(k)).map((p) => p.join('=')).join(', ');
        const blockValue = chrome && chrome.blocks ? values[chrome.blocks] : '';
        const block = index(blocks, blockValue, () => ({ value: blockValue }));
        return {
            col: index(cols, colKey, () => ({ values })),
            row: index(rows, rowKey, () => ({ values, block })),
        };
    });
    // Rows of one block stay together, in the order they first appear.
    rows.sort((x, y) => blocks.indexOf(x.block) - blocks.indexOf(y.block));
    const cellW = Math.max(...components.map((c) => c.width));
    const cellH = Math.max(...components.map((c) => c.height));
    const rowY = rows.map((row, i) => pad + i * (cellH + gap) + (blocks.indexOf(row.block) + 1) * blockExtra);
    const labels = labelContext ? await setLabels(set, { cols, rows, blocks, rowY, cellH }, labelContext) : [];
    const widths = cols.map(() => cellW);
    labels.forEach(({ column, node }) => {
        if (column !== undefined) {
            widths[column] = Math.max(widths[column], node.width);
        }
    });
    let right = pad;
    const colX = widths.map((width) => {
        const x = right;
        right += width + gap;
        return x;
    });
    labels.forEach((label) => {
        if (label.column !== undefined) {
            label.x = colX[label.column];
        }
    });
    components.forEach((c, i) => {
        c.x = colX[cols.indexOf(cells[i].col)];
        c.y = rowY[rows.indexOf(cells[i].row)] + (cellH - c.height) / 2;
    });
    componentSet.resizeWithoutConstraints(right + pad - gap, rowY[rowY.length - 1] + cellH + pad);
    return labels;
}

async function buildSet(set, page, ctx, meta) {
    const components = [];
    for (const v of set.variants) {
        const component = await step(`variant [${variantKey(v.variant)}]`, async () => {
            const node = await createNode(v.node, null, ctx);
            if (node.type !== 'COMPONENT') {
                throw new Error(`Expected a component root, got ${node.type}.`);
            }
            return node;
        });
        component.name = variantKey(v.variant);
        component.setPluginData(PLUGIN_KEY, set.name);
        // createComponent() lands on figma.currentPage; combineAsVariants requires the target page.
        page.appendChild(component);
        components.push(component);
    }
    const stamp = meta.revision?.slice(0, 12) || meta.generatedAt;
    const generated = `Generated by ${meta.generator} · theme: ${meta.theme}${stamp ? ` · ${stamp}` : ''}`;
    const description = set.description ? `${set.description}\n\n${generated}` : `${set.private ? 'Private component — edit structure here. ' : ''}${generated}`;
    const standalone = set.variants.length === 1 && set.variants[0].variant.length === 0;
    if (standalone) {
        const [ component ] = components;
        component.name = set.name;
        component.setPluginData(PLUGIN_KEY, set.name);
        component.description = description;
        await step('component properties', () => addProperties(component, set, components, ctx));
        ctx.registry.set(set.name, new Map([ [ '', component ] ]));
        return { node: component, components };
    }
    const componentSet = await step('combine as variants', () => figma.combineAsVariants(components, page));
    componentSet.name = set.name;
    componentSet.setPluginData(PLUGIN_KEY, set.name);
    componentSet.description = description;
    outlineSet(componentSet);
    await step('component properties', () => addProperties(componentSet, set, components, ctx));
    ctx.registry.set(set.name, new Map(set.variants.map((v, i) => [ variantKey(v.variant), components[i] ])));
    return { node: componentSet, components };
}
// #endregion

// #region page chrome
// Sections, headers, separators and labels are plain layers (D19), drawn from the layer page
// (scripts/layer.mjs). Colors are CSS tokens bound to their variables, e.g. `--kendo-color-border-alt 50%`.
const SECTION_MARGIN = 128;
const LABEL_GAP = 20;
const GREY = { r: 0.8, g: 0.8, b: 0.8 };

/** `--kendo-color-subtle` or `--kendo-color-border-alt 50%` → a paint bound to the token's variable. */
function boundPaint(spec, ctx, color = GREY) {
    const [ token, percent ] = spec.split(/\s+/);
    const opacity = percent ? parseFloat(percent) / 100 : 1;
    const paint = { type: 'SOLID', color: { r: color.r, g: color.g, b: color.b }, opacity };
    const variable = opacity === 1 ? ctx.vars.get(token) : ctx.vars.mix(token, Math.round(opacity * 100));
    if (!variable) {
        ctx.warn(`chrome color ${token} has no variable`);
        return paint;
    }
    return figma.variables.setBoundVariableForPaint({ ...paint, opacity: 1 }, 'color', variable);
}

const WEIGHT_STYLES = {
    100: [ 'Thin' ], 200: [ 'ExtraLight', 'Extra Light' ], 300: [ 'Light' ], 400: [ 'Regular' ], 500: [ 'Medium' ],
    600: [ 'SemiBold', 'Semi Bold' ], 700: [ 'Bold' ], 800: [ 'ExtraBold', 'Extra Bold' ], 900: [ 'Black' ],
};

/** The chrome's own fonts (e.g. Roboto in the header), loaded on first use; Inter if the file can't get them. */
async function chromeFont(family, weight, ctx) {
    const key = `${family}|${weight}`;
    if (!ctx.chromeFonts.has(key)) {
        const styles = WEIGHT_STYLES[Math.round(weight / 100) * 100] || WEIGHT_STYLES[400];
        const candidates = [ ...styles.map((style) => ({ family, style })), ...styles.map((style) => ({ family: 'Inter', style })), { family: 'Inter', style: 'Regular' } ];
        let font = null;
        for (const candidate of candidates) {
            try {
                await figma.loadFontAsync(candidate);
                font = candidate;
                break;
            // eslint-disable-next-line no-unused-vars
            } catch (error) {
                // next candidate
            }
        }
        if (font.family !== family) {
            ctx.missing.push(`${family} ${weight}`);
        }
        ctx.chromeFonts.set(key, font);
    }
    return ctx.chromeFonts.get(key);
}

/** A text item from the layer page; `wrap` keeps the measured width (paragraphs), otherwise it hugs. */
async function createTextItem(item, ctx) {
    const node = figma.createText();
    node.name = item.name;
    node.fontName = await chromeFont(item.font.family, item.font.weight, ctx);
    node.characters = item.characters;
    node.fontSize = item.font.size;
    node.lineHeight = { unit: 'PIXELS', value: item.font.lineHeight };
    node.textCase = item.textCase || 'ORIGINAL';
    node.textDecoration = item.decoration || 'NONE';
    node.textAlignHorizontal = item.align || 'LEFT';
    node.fills = [ item.color ? boundPaint(item.color, ctx, item.rgba) : { type: 'SOLID', color: item.rgba || GREY } ];
    if (item.wrap) {
        node.textAutoResize = 'HEIGHT';
        node.resize(Math.max(item.w, 1), node.height);
    } else {
        node.textAutoResize = 'WIDTH_AND_HEIGHT';
    }
    node.setPluginData(PLUGIN_KEY, 'chrome');
    return node;
}

/** The uppercase label that pages without a layer put next to rows and above columns. */
const createLabel = (text, ctx) => createTextItem({
    name: text, characters: text, font: { family: 'Inter', weight: 400, size: 12, lineHeight: 18 },
    textCase: 'UPPER', color: '--kendo-color-subtle', rgba: { r: 0.39, g: 0.45, b: 0.55 },
}, ctx);

/** An inline icon; its solid paints are rebound to the item's color token. */
function createSvgItem(item, ctx) {
    const node = figma.createNodeFromSvg(item.svg);
    node.name = item.name;
    node.fills = [];
    node.resize(Math.max(item.w, 0.01), Math.max(item.h, 0.01));
    if (item.color) {
        const recolor = (paints) => paints.map((p) => (p.type === 'SOLID' ? boundPaint(item.color, ctx, item.rgba) : p));
        node.findAll((n) => n.type === 'VECTOR' || n.type === 'BOOLEAN_OPERATION').forEach((vector) => {
            vector.fills = recolor(vector.fills);
            vector.strokes = recolor(vector.strokes);
        });
    }
    return node;
}

const fillTemplate = (template, values) => template.replace(/\{([^}]+)\}/g, (_, axis) => values[axis] || '');

/** Labels for a set, positioned relative to the set's top-left corner. */
async function setLabels(set, geo, ctx) {
    const chrome = set.chrome;
    const labels = [];
    if (!geo) {
        return labels;
    }
    const add = async (kind, text, position, y) => {
        labels.push({ kind, ...position, y, node: await createLabel(text, ctx) });
    };
    if (geo.labelled) {
        for (const label of geo.labelled) {
            await add('var', label.text, { x: label.x }, label.y);
        }
    } else if (chrome) {
        const columnAxis = chrome.blocks;
        for (const block of geo.blocks) {
            const top = geo.rowY[geo.rows.findIndex((row) => row.block === block)];
            let previous = null;
            for (let c = 0; c < geo.cols.length; c++) {
                const values = { ...geo.cols[c].values, [columnAxis]: block.value };
                const entries = Array.isArray(chrome.columnLabel) ? chrome.columnLabel : [ { label: chrome.columnLabel || '' } ];
                const match = entries.find((entry) => Object.entries(entry.when || {}).every(([ axis, value ]) => values[axis] === value));
                const text = match ? fillTemplate(match.label, values) : '';
                if (text && text !== previous) {
                    await add('col', text, { column: c }, top - 30);
                }
                previous = text;
            }
        }
        for (let r = 0; r < geo.rows.length; r++) {
            const text = (chrome.rows || []).map((axis) => geo.rows[r].values[axis]).join(' / ');
            if (text) {
                await add('row', text, { x: -LABEL_GAP }, geo.rowY[r] + geo.cellH / 2);
            }
        }
    } else if (set.variants.length > 1) {
        const axes = [ set.columns || [] ].flat();
        for (let c = 0; c < geo.cols.length; c++) {
            await add('col', axes.map((axis) => geo.cols[c].values[axis]).join(', '), { column: c }, -30);
        }
    }
    return labels;
}

function placeLabels(labels, origin) {
    labels.forEach(({ kind, x, y, node }) => {
        node.x = origin.x + (kind === 'row' ? x - node.width : x);
        node.y = origin.y + y - (kind === 'row' ? node.height / 2 : 0);
    });
}

/** Side by side, labelled variants share one label line: a bare component drops to where the sets' components start. */
function alignLabelled(entries) {
    const withLabels = entries.filter((e) => e.labels.length);
    if (!withLabels.length) {
        return;
    }
    const top = Math.max(...withLabels.flatMap((e) => e.labels.map((l) => l.node.y)));
    withLabels.forEach((entry) => {
        const first = entry.labels.reduce((min, l) => Math.min(min, l.node.y), Infinity);
        const shift = top - first;
        entry.node.y += shift;
        entry.labels.forEach((l) => {
            l.node.y += shift;
        });
    });
}

/** Rounded corners and the border depend on the Figma version; the section works without them. */
function createSection(page, name, ctx, fill = '--kendo-color-app-surface') {
    const section = figma.createSection();
    page.appendChild(section);
    section.name = name;
    section.setPluginData(PLUGIN_KEY, 'chrome');
    section.fills = [ boundPaint(fill, ctx, { r: 1, g: 1, b: 1 }) ];
    try {
        section.cornerRadius = 64;
        section.strokeWeight = 2;
        section.strokeAlign = 'INSIDE';
        section.strokes = [ boundPaint('--kendo-color-border-alt 50%', ctx) ];
    } catch (error) {
        section.setPluginData('borderSkipped', describe(error));
    }
    return section;
}

/** Style the native set's border; Figma renders its name on the canvas. */
function outlineSet(node) {
    node.cornerRadius = 5;
    node.strokeWeight = 1;
    node.strokeAlign = 'INSIDE';
    node.dashPattern = [ 10, 5 ];
    node.strokes = [ { type: 'SOLID', color: { r: 0.592, g: 0.278, b: 1 } } ];
}

function fitContents(frame, padding = SECTION_MARGIN) {
    const right = Math.max(1, ...frame.children.map((n) => n.x + n.width).filter(Number.isFinite));
    const bottom = Math.max(1, ...frame.children.map((n) => n.y + n.height).filter(Number.isFinite));
    frame.resizeWithoutConstraints(right + padding, bottom + padding);
}

function placeReviewSets(parent, entries, { left = 0, top = 0, row, gap }) {
    const labelWidth = Math.max(0, ...entries.flatMap((e) => e.labels.filter((l) => l.kind === 'row').map((l) => l.node.width)));
    const setX = left + (labelWidth ? labelWidth + LABEL_GAP : 0);
    let x = setX;
    let y = top;
    for (const entry of entries) {
        parent.appendChild(entry.node);
        entry.node.x = row ? x : setX;
        entry.node.y = y;
        entry.labels.forEach((l) => parent.appendChild(l.node));
        placeLabels(entry.labels, entry.node);
        if (row) {
            const right = Math.max(entry.node.x + entry.node.width, ...entry.labels.map(({ node }) => node.x + node.width));
            x = right + gap;
        } else {
            y += entry.node.height + gap;
        }
    }
    if (row) {
        alignLabelled(entries);
    }
}

/** Legacy review groups without an authored presentation. */
function assemblePage(page, entries, ctx) {
    const shared = entries.filter((e) => !e.set.private);
    const base = entries.filter((e) => e.set.private);
    const publicSection = createSection(page, shared.length ? shared[0].set.name : 'Components', ctx);
    const row = shared.some((e) => e.set.pageLayout === 'row');
    try {
        placeReviewSets(publicSection, shared, { left: SECTION_MARGIN, top: 100, row, gap: row ? 48 : 160 });
    } finally {
        // Even if placing fails, the section still wraps what was placed, instead of staying at its default size.
        fitContents(publicSection);
    }
    publicSection.x = 0;
    publicSection.y = 0;

    const sections = [ publicSection ];
    let baseSection = null;
    if (base.length) {
        baseSection = createSection(page, 'Base components', ctx);
        let x = SECTION_MARGIN;
        const top = 64;
        for (const entry of base) {
            baseSection.appendChild(entry.node);
            entry.node.x = x;
            entry.node.y = top;
            entry.labels.forEach((l) => baseSection.appendChild(l.node));
            placeLabels(entry.labels, entry.node);
            x += entry.node.width + 160;
        }
        fitContents(baseSection);
        baseSection.x = 0;
        baseSection.y = 0;
        publicSection.y = baseSection.height + 200;
        sections.unshift(baseSection);
    }
    return sections;
}

/**
 * A page placed from its layer (the layout the browser computed from scripts/layer.mjs): sections, header
 * frames, texts, icons, labels, schematic and the generated sets, each at its extracted box.
 */
async function assembleLayer(page, layer, entries, ctx) {
    const nodes = new Map(entries.map((e) => [ e.set.name, e.node ]));

    const applyLayout = (node, l) => {
        node.layoutMode = l.mode;
        [ node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft ] = l.padding;
        node.itemSpacing = l.gap;
        node.primaryAxisAlignItems = l.primary;
        node.counterAxisAlignItems = l.counter === 'SPACE_BETWEEN' ? 'MIN' : l.counter;
        const row = l.mode === 'HORIZONTAL';
        node.primaryAxisSizingMode = (row ? l.hugX : l.hugY) ? 'AUTO' : 'FIXED';
        node.counterAxisSizingMode = (row ? l.hugY : l.hugX) ? 'AUTO' : 'FIXED';
    };

    // Children of an auto layout frame are positioned by it; only free-floating ones take their box's x/y.
    const place = async (parent, item, parentAuto = false) => {
        let node = null;
        if (item.kind === 'text') {
            node = await createTextItem(item, ctx);
            parent.appendChild(node);
            if (!parentAuto) {
                node.x = item.align === 'RIGHT' && !item.wrap ? item.x + item.w - node.width : item.x;
                node.y = item.y;
            }
            return;
        } else if (item.kind === 'svg') {
            node = createSvgItem(item, ctx);
            parent.appendChild(node);
        } else if (item.kind === 'frame') {
            node = figma.createFrame();
            node.name = item.name;
            node.fills = item.fill ? [ boundPaint(item.fill, ctx) ] : [];
            node.cornerRadius = item.radius || 0;
            if (item.stroke) {
                node.strokes = [ boundPaint(item.stroke, ctx) ];
                node.strokeWeight = item.strokeWeight || 1;
                // A rule (0 high) draws its stroke centred, as the CSS border does.
                node.strokeAlign = item.h < 1 ? 'CENTER' : 'INSIDE';
            }
            node.clipsContent = false;
            node.resize(Math.max(item.w, 1), Math.max(item.h, 0.01));
            parent.appendChild(node);
            if (item.stretch && parentAuto) {
                node.layoutSizingHorizontal = 'FILL';
            }
            if (item.layout) {
                applyLayout(node, item.layout);
            }
            for (const child of item.children) {
                await place(node, child, Boolean(item.layout));
            }
        } else if (item.kind === 'set') {
            node = nodes.get(item.name);
            if (!node) {
                return;
            }
            parent.appendChild(node);
            if (node.type === 'COMPONENT_SET' && item.wrap) {
                // Variants flow in the set's own wrapping auto layout, in a fixed width.
                node.resizeWithoutConstraints(item.w, item.h);
                node.layoutMode = 'HORIZONTAL';
                node.layoutWrap = 'WRAP';
                node.strokesIncludedInLayout = false;
                [ node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft ] = item.wrap.padding;
                node.itemSpacing = item.wrap.gap;
                node.counterAxisSpacing = item.wrap.rowGap;
                node.primaryAxisSizingMode = 'FIXED';
                node.counterAxisSizingMode = 'AUTO';
                // Turning on auto layout resized the set to its content; the wrap width is set last.
                node.resize(item.w, node.height);
                // A min height leaves room for content that hangs out of its variant (an opened popup).
                if (item.wrap.minHeight) {
                    node.minHeight = item.wrap.minHeight;
                }
            } else if (node.type === 'COMPONENT_SET') {
                node.resizeWithoutConstraints(item.w, item.h);
                item.variants.forEach((v) => {
                    const variant = node.children.find((c) => c.name === v.key);
                    if (variant) {
                        variant.x = v.x;
                        variant.y = v.y;
                    }
                });
            }
        }
        if (node && !parentAuto) {
            node.x = item.x;
            node.y = item.y;
        }
    };

    const sections = [];
    for (const spec of layer.sections) {
        const section = createSection(page, spec.name, ctx, spec.fill || undefined);
        section.x = spec.x;
        section.y = spec.y;
        section.resizeWithoutConstraints(spec.w, spec.h);
        for (const item of spec.items) {
            await place(section, item);
        }
        sections.push(section);
    }
    return sections;
}
// #endregion

/**
 * A page holds one or more templates (Buttons: Button, DropDownButton, SplitButton). Each template's layer is
 * placed below the previous one; sets no layer places (templates without `chrome`) get the plain layout.
 */
async function assembleTemplates(page, entries, ctx, { name, kitLayers }) {
    const layers = kitLayers.filter((l) => l.page === name);
    const placed = new Set();
    const walk = (items) => items.forEach((i) => {
        if (i.kind === 'set') {
            placed.add(i.name);
        }
        walk(i.children || []);
    });
    const sections = [];
    let top = 0;
    const stack = (added) => {
        const shift = top - (added.length ? Math.min(...added.map((s) => s.y)) : 0);
        added.forEach((s) => (s.y += shift));
        sections.push(...added);
        top = Math.max(top, ...added.map((s) => s.y + s.height)) + TEMPLATE_GAP;
    };
    layers.forEach((layer) => layer.sections.forEach((spec) => walk(spec.items)));
    for (const entry of entries) {
        const { set, node, components } = entry;
        entry.labels = await step(`grid layout "${set.name}"`, () => layoutGrid(node, set, components, placed.has(set.name) ? null : ctx));
    }
    for (const layer of layers) {
        stack(await assembleLayer(page, layer, entries, ctx));
    }
    const rest = entries.filter((e) => !placed.has(e.set.name));
    if (rest.length) {
        if (layers.length) {
            ctx.warnings.push(`no layer places ${rest.map((e) => e.set.name).join(', ')} on "${name}"`);
        }
        stack(assemblePage(page, rest, ctx));
    }
    return sections;
}

async function assemblePresentation(page, presentation, entries, ctx) {
    const { node } = presentation;
    const sceneSets = new Map(entries.map((entry) => [ entry.set.name, entry ]));
    const section = createSection(page, presentation.page, ctx);
    section.x = 0;
    section.y = 0;
    const frame = await createNode(node, null, { ...ctx, sceneSets });
    section.appendChild(frame);
    frame.x = SECTION_MARGIN;
    frame.y = SECTION_MARGIN;
    if (sceneSets.size) {
        throw new Error(`Unplaced presentation sets: ${[ ...sceneSets.keys() ].join(', ')}.`);
    }
    fitContents(section);
    return section;
}

async function writeKit(kit, { pages, single, beforeWrite, onWarning }, progress) {
    const presentations = new Map((kit.presentations || []).map((presentation) => [ presentation.page, presentation ]));
    const { loaded, missing } = await step('fonts', () => loadFonts(kit.componentSets, presentations));
    if (beforeWrite) {
        await step('reset file', beforeWrite);
    }
    progress('Creating design tokens and styles…');
    const vars = await step('variables', () => createVariables(kit.library));
    const effect = await step('effect styles', () => createEffectStyles(kit.library.effectStyles, vars));
    const registry = new Map();
    const warnings = new Set();
    const ctx = {
        vars,
        styles: { effect },
        fonts: loaded,
        chromeFonts: new Map(),
        missing,
        registry,
        warnings: [],
        warn(message) {
            if (!warnings.has(message)) {
                warnings.add(message);
                console.warn(message); // eslint-disable-line no-console
                onWarning?.(message);
            }
        },
        component(ref) {
            const set = registry.get(ref.set);
            const component = set && set.get(variantKey(ref.variant));
            if (!component) {
                throw new Error(`Missing component ${ref.set} [${variantKey(ref.variant)}] — build order bug`);
            }
            return component;
        },
    };

    // Keyed by the template's page name: in single-page mode several names share one Figma page.
    const byPage = new Map();
    for (const set of kit.componentSets) {
        const page = pages.get(set.page);
        progress(`Building ${set.name} (${set.variants.length})…`);
        const builtSet = await step(`set "${set.name}"`, () => buildSet(set, page, ctx, kit.meta));
        byPage.set(set.page, [ ...(byPage.get(set.page) || []), { set, ...builtSet } ]);
    }

    const built = [];
    let top = 0;
    // Dependencies build first, but the selected pages appear first in the picker order.
    const pageOrder = new Set([ ...presentations.keys(), ...byPage.keys() ]);
    for (const name of pageOrder) {
        const page = pages.get(name);
        const entries = byPage.get(name) || [];
        const presentation = presentations.get(name);
        const sections = await step(`page "${name}"`, async () => presentation
            ? [ await assemblePresentation(page, presentation, entries, ctx) ]
            : assembleTemplates(page, entries, ctx, { name, kitLayers: kit.layers || [] }));
        if (typeof single === 'string') {
            const label = name.replace(/^AutoKit · /, '');
            const shift = top - (sections.length ? Math.min(...sections.map((s) => s.y)) : 0);
            sections.forEach((s) => {
                if (!presentation) {
                    s.name = `${label} · ${s.name}`;
                }
                s.y += shift;
            });
            top = Math.max(top, ...sections.map((s) => s.y + s.height)) + SINGLE_PAGE_GAP;
        }
        built.push(...sections);
    }
    if (single) {
        ctx.warnings.push(`all pages on "${figma.currentPage.name}" (${single})`);
    }

    const lastPage = [ ...pages.values() ].at(-1);
    await figma.setCurrentPageAsync(lastPage);
    figma.viewport.scrollAndZoomIntoView(built.filter((b) => b.parent === lastPage));

    const variants = kit.componentSets.reduce((sum, s) => sum + s.variants.length, 0);
    const fontNote = missing.length ? ` · font fallbacks: ${[ ...new Set(missing) ].join(', ')}` : '';
    const warningNote = `${ctx.warnings.length ? ` · ⚠ ${ctx.warnings.join('; ')}` : ''}${warnings.size ? ` · ⚠ ${warnings.size} binding warnings (console)` : ''}`;
    return `✔ ${kit.library.variables.length} variables · ${effect.size} effect styles · ${kit.componentSets.length} sets · ${variants} variants${fontNote}${warningNote}`;
}

export async function rebuildPilot(kit, progress, replace, onWarning) {
    const names = [ ...new Set([ ...(kit.presentations || []).map(({ page }) => page), ...kit.componentSets.map(({ page }) => page) ]) ];
    if (!names.length) {
        throw new Error('The prepared kit contains no presentations or component sets.');
    }
    const layout = new Map();
    const beforeWrite = async () => {
        const { pages, assets, empty } = await inspectFile();
        if (!replace && !isManagedFile() && (!empty || pages.length > 1)) {
            throw new Error('This file is no longer blank. Click Rebuild to review the replacement warning.');
        }
        const page = pages.find(({ id }) => id === figma.currentPage.id);
        if (!page) {
            throw new Error('The active page changed while AutoKit was checking the file. Try Rebuild again.');
        }
        names.forEach((name) => layout.set(name, page));
        progress('Clearing the scratch file…');
        figma.root.setPluginData(SCRATCH_KEY, '1');
        for (const existing of pages) {
            if (existing === page) {
                [ ...existing.children ].forEach((node) => node.remove());
            } else {
                existing.remove();
            }
        }
        assets.forEach((asset) => asset.remove());
        page.name = 'AutoKit';
    };
    return writeKit(kit, { pages: layout, single: names.length > 1 ? 'shared review page' : false, beforeWrite, onWarning }, progress);
}

export { applyOverride, applySvgStrokeWidth, assemblePresentation, assertBlankFile, bindNumber, describe, layoutGrid, step, writeKit };
