function componentWrapper(name, node) {
    const zero = () => ({ value: 0, token: null });
    return {
        type: 'FRAME',
        name,
        x: 0,
        y: 0,
        width: node.width,
        height: node.height,
        visible: true,
        opacity: 1,
        absolute: false,
        instanceWrapper: true,
        fills: [],
        strokes: null,
        radius: { topLeft: zero(), topRight: zero(), bottomRight: zero(), bottomLeft: zero() },
        padding: { top: zero(), right: zero(), bottom: zero(), left: zero() },
        layout: { mode: 'HORIZONTAL', wrap: false, gap: zero(), primaryAlign: 'MIN', counterAlign: 'MIN' },
        effects: [],
        children: [ { ...node, x: 0, y: 0 } ],
    };
}

/**
 * Turns extracted (fully expanded) node trees into a composed kit:
 * - nested instances (`instanceOf`) → INSTANCE nodes + overrides (diff vs. the referenced variant)
 * - base-component pattern (D9) → private `_Base X` set + public variants wrapping a base instance
 * - inline sub-components (`data-figma-define`) → a component from the first occurrence, instances elsewhere
 * - dependency order between sets, failing loudly on cycles (D6)
 *
 * Overrides are always bound to theme tokens directly — never intermediate variables (D7).
 */

const PROPS = {
    FRAME: [ 'fills', 'strokes', 'radius', 'padding', 'minSize', 'effects', 'effectStyle', 'opacity', 'layerOpacity', 'visible' ],
    TEXT: [ 'characters', 'font', 'fontVars', 'fontSize', 'lineHeight', 'letterSpacing', 'color', 'textCase', 'textAlign', 'textDecoration', 'textTruncation', 'opacity', 'layerOpacity', 'visible' ],
    SVG: [ 'color', 'svgStrokeWidth', 'opacity', 'layerOpacity', 'visible' ],
};

export const variantKey = (variant) => variant.map((p) => p.join('=')).join(', ');

const TYPOGRAPHY = [ 'font', 'fontVars', 'fontSize', 'lineHeight', 'letterSpacing' ];

const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const clone = (value) => JSON.parse(JSON.stringify(value));
// Paint and the root box aren't geometry: colors and sizes are carried as overrides.
const svgShape = (svg, uniformStroke = false) => (uniformStroke ? (svg || '').replace(/\sstroke-width="[^"]*"/g, '') : svg || '')
    .replace(/\s(fill|stroke)(-opacity)?="[^"]*"/g, '').replace(/^(<svg[^>]*?)\s(width|height)="[^"]*"/, '$1').replace(/^(<svg[^>]*?)\s(width|height)="[^"]*"/, '$1');
const fixedSize = (n) => n.type === 'SVG' || (n.type === 'FRAME' && n.layout.mode === 'NONE');
const DIM = { horizontal: 'width', vertical: 'height' };

/** Layers whose size an instance can't override (no auto layout to pad), by set › layer; reported by run.mjs. */
export const unsizable = new Map();

/** Axes added to a set's `baseAxes` because its variants differ in structure; reported by run.mjs. */
export const promotedAxes = new Map();

/**
 * Padding that makes an auto layout frame, hugging its children, as big as `local` on `axes`.
 * The extra space goes where the frame's alignment leaves it (centered: both sides). Null without children.
 */
function padToSize(local, axes, base) {
    const children = (local.children || []).filter((c) => c.visible && !c.absolute);
    if (!children.length) {
        return null;
    }
    const horizontal = local.layout.mode === 'HORIZONTAL';
    const gap = local.layout.gap ? local.layout.gap.value : 0;
    const along = (dim) => children.reduce((sum, c) => sum + c[dim], 0) + gap * (children.length - 1);
    const across = (dim) => Math.max(...children.map((c) => c[dim]));
    const content = { width: horizontal ? along('width') : across('width'), height: horizontal ? across('height') : along('height') };
    const padding = clone(base);
    const sides = { horizontal: [ 'left', 'right' ], vertical: [ 'top', 'bottom' ] };
    for (const axis of axes) {
        const [ start, end ] = sides[axis];
        const extra = local[DIM[axis]] - content[DIM[axis]] - padding[start].value - padding[end].value;
        if (extra < -0.01) {
            return null;
        }
        const align = (horizontal === (axis === 'horizontal')) ? local.layout.primaryAlign : local.layout.counterAlign;
        const share = { MIN: 0, MAX: 1 }[align] ?? 0.5;
        const round = (v) => Math.round(v * 100) / 100;
        padding[start] = { value: round(padding[start].value + extra * share), token: null };
        padding[end] = { value: round(padding[end].value + extra * (1 - share)), token: null };
    }
    return padding;
}

/**
 * Whether a hugging frame's size difference on `axis` is just its padding, which the instance overrides.
 * Only for text-only boxes (hug their one text child), which the plugin builds as auto layout.
 */
function paddingExplains(main, local, axis, padding) {
    const kids = (local.children || []).filter((c) => c.visible && !c.absolute);
    if (!padding || main.sizing?.[axis] !== 'HUG' || local.sizing?.[axis] !== 'HUG' || kids.length !== 1 || kids[0].type !== 'TEXT') {
        return false;
    }
    const [ start, end ] = { horizontal: [ 'left', 'right' ], vertical: [ 'top', 'bottom' ] }[axis];
    const delta = (main.padding[start].value + main.padding[end].value) - (padding[start].value + padding[end].value);
    return Math.abs((main[DIM[axis]] - local[DIM[axis]]) - delta) < 0.01;
}

function keyed(children) {
    const seen = {};
    return (children || []).map((child) => {
        seen[child.name] = (seen[child.name] || 0) + 1;
        return [ `${child.name}#${seen[child.name]}`, child ];
    });
}

class ComposeError extends Error {}

/** The shared children of two child lists, if they come in a different order. */
function orderConflict(mainChildren, localChildren) {
    const a = keyed(mainChildren).map(([ k ]) => k);
    const b = keyed(localChildren).map(([ k ]) => k);
    const main = a.filter((k) => b.includes(k));
    const local = b.filter((k) => a.includes(k));
    return same(main, local) ? null : { main: main.join(', '), local: local.join(', ') };
}

/** Why two trees can't share one component (a layer type or child order differs), or null. */
function structureConflict(a, b, path = []) {
    if (a.type !== b.type) {
        return `"${b.name}" at [${path}] is ${b.type} in one variant and ${a.type} in another`;
    }
    if (a.type !== 'FRAME') {
        return null;
    }
    const order = orderConflict(a.children, b.children);
    if (order) {
        return `children of "${a.name}" at [${path}] are ordered ${order.main} in one variant and ${order.local} in another`;
    }
    const others = new Map(keyed(b.children));
    for (const [ index, [ key, child ] ] of keyed(a.children).entries()) {
        const match = others.get(key);
        const conflict = match && structureConflict(child, match, [ ...path, index ]);
        if (conflict) {
            return conflict;
        }
    }
    return null;
}

/**
 * Overrides that turn `main` (what an instance shows by default) into `local`.
 * Paths use the native tree's child indices, including layers hidden by inherited overrides.
 */
export function diff(main, local, ctx, { path = [], native = main } = {}) {
    const { lookup, where, out } = ctx;
    if (main.type !== local.type) {
        throw new ComposeError(`${where}: node "${local.name}" at [${path}] is ${local.type}, the component has ${main.type}`);
    }
    // Instances take their geometry from their component; a different glyph is a swap, handled below.
    const uniformStroke = Boolean(main.svgStrokeWidth && local.svgStrokeWidth);
    if (main.type === 'SVG' && !(main.instanceOf && local.instanceOf) && svgShape(main.svg, uniformStroke) !== svgShape(local.svg, uniformStroke)) {
        throw new ComposeError(`${where}: SVG geometry differs at [${path}]; geometry can't be overridden\n  component: ${svgShape(main.svg).slice(0, 300)}\n  local:     ${svgShape(local.svg).slice(0, 300)}`);
    }
    if (main.type === 'SVG' && (!same(main.svgPaints, local.svgPaints) || main.svgClip !== local.svgClip)) {
        throw new ComposeError(`${where}: SVG individual paints or clipping differ at [${path}]; they can't be overridden`);
    }
    if (path.length && !same(main.rotation, local.rotation)) {
        throw new ComposeError(`${where}: rotation differs at [${path}]; it can't be overridden inside an instance`);
    }
    const props = {};
    PROPS[main.type].forEach((prop) => {
        if (!same(main[prop], local[prop])) {
            props[prop] = local[prop];
        }
    });
    // Measured frames have no alignment settings to override on a native instance.
    if (main.type === 'FRAME' && main.layout.mode !== 'NONE' && local.layout.mode !== 'NONE' && !same(main.layout, local.layout)) {
        props.layout = local.layout;
    }
    // Override only the stroke fields that differ, so e.g. a border width edited in the base still propagates.
    if (props.strokes && main.strokes) {
        props.strokes = Object.fromEntries([ 'color', 'weights' ].filter((k) => !same(main.strokes[k], local.strokes[k])).map((k) => [ k, local.strokes[k] ]));
    }
    // Sizing per axis, e.g. an icon box FIXED at 16px that hugs in Icon Only variants, where its min size wins in CSS.
    // Not on the instance root: its own sizing is applied where it's placed.
    if (path.length && main.type === 'FRAME' && main.layout.mode !== 'NONE' && local.sizing && !same(main.sizing, local.sizing)) {
        props.sizing = local.sizing;
    }
    // Figma ignores min sizes set on an instance's layers (F20): where the min size decides the box, fix the box instead.
    if (path.length && props.minSize && main.type === 'FRAME' && main.layout.mode !== 'NONE') {
        const wins = (min, value) => min > 0 && Math.abs(value - min) < 0.5;
        const sizing = { ...(props.sizing || local.sizing || main.sizing) };
        if (wins(local.minSize.width, local.width)) {
            sizing.horizontal = 'FIXED';
        }
        if (wins(local.minSize.height, local.height)) {
            sizing.vertical = 'FIXED';
        }
        delete props.minSize;
        props.sizing = sizing;
        if (same(sizing, main.sizing)) {
            delete props.sizing;
        }
    }
    const fixedNow = fixedSize(main) || (main.type === 'FRAME' && Object.values(props.sizing || main.sizing || {}).includes('FIXED'));
    if (fixedNow && (Math.abs(main.width - local.width) > 0.01 || Math.abs(main.height - local.height) > 0.01)) {
        // Only the FIXED axes: resizing a hugging or filling axis would freeze it.
        const sizing = fixedSize(main) ? { horizontal: 'FIXED', vertical: 'FIXED' } : { ...(props.sizing || main.sizing) };
        const axes = [ 'horizontal', 'vertical' ].filter((axis) => sizing[axis] === 'FIXED' && Math.abs(main[DIM[axis]] - local[DIM[axis]]) > 0.01 && !paddingExplains(main, local, axis, props.padding) && !(main.sizing?.[axis] === 'FILL' && (props.sizing || local.sizing)?.[axis] === 'FILL'));
        if (!path.length && axes.length) {
            // An instance itself can be resized.
            props.size = Object.fromEntries(axes.map((axis) => [ DIM[axis], local[DIM[axis]] ]));
        } else if (axes.length && !local.absolute) {
            // Figma ignores resize() and min sizes on an instance's layers (F20), so an auto layout frame hugs
            // its content and padding makes up the difference. Absolute layers (focus rings) follow their
            // constraints instead.
            const padding = main.type === 'FRAME' && main.layout.mode !== 'NONE' && padToSize(local, axes, props.padding || local.padding);
            if (padding) {
                axes.forEach((axis) => {
                    sizing[axis] = 'HUG';
                });
                props.sizing = sizing;
                props.padding = padding;
            } else {
                unsizable.set(`${where.split(' › ')[0]} › ${local.name}`, (unsizable.get(`${where.split(' › ')[0]} › ${local.name}`) || 0) + 1);
            }
        }
    }
    // Typography overrides together, so the font and its bound variables never half-apply.
    if (main.type === 'TEXT' && TYPOGRAPHY.some((p) => p in props)) {
        TYPOGRAPHY.forEach((p) => {
            props[p] = local[p] ?? null;
        });
    }
    if (main.type === 'FRAME' && ('effects' in props || 'effectStyle' in props)) {
        props.effects = local.effects;
        props.effectStyle = local.effectStyle || null;
    }

    let reference = main;
    if (Boolean(main.instanceOf) !== Boolean(local.instanceOf)) {
        throw new ComposeError(`${where}: "${local.name}" at [${path}] is an instance in one tree only`);
    }
    let nativeRoot = native;
    if (main.instanceOf) {
        nativeRoot = lookup(local.instanceOf, where);
        if (!same(main.instanceOf, local.instanceOf)) {
            props.swap = local.instanceOf;
            reference = nativeRoot;
        }
    }
    if (Object.keys(props).length) {
        out.push({ path, props });
    }

    const mainChildren = keyed(reference.children);
    const localChildren = new Map(keyed(local.children));
    localChildren.forEach((_, key) => {
        if (!mainChildren.some(([ k ]) => k === key)) {
            throw new ComposeError(`${where}: "${key}" under [${path}] doesn't exist in the component; structure can't be overridden`);
        }
    });
    // An instance can't reorder its children: overrides would land on the wrong layers.
    const order = orderConflict(reference.children, local.children);
    if (order) {
        throw new ComposeError(`${where}: children under [${path}] are ordered ${order.local} here and ${order.main} in the component; order can't be overridden`);
    }
    const nativeChildren = nativeRoot === reference ? null
        : new Map(keyed(nativeRoot.children).map(([ key, node ], index) => [ key, { node, index } ]));
    mainChildren.forEach(([ key, child ], index) => {
        const match = localChildren.get(key);
        if (!match && !child.visible) {
            return;
        }
        const target = nativeChildren?.get(key);
        if (nativeChildren && !target) {
            throw new ComposeError(`${where}: "${key}" under [${path}] doesn't exist in the native instance tree`);
        }
        const childPath = [ ...path, target?.index ?? index ];
        if (!match) {
            out.push({ path: childPath, props: { visible: false } });
            return;
        }
        diff(child, match, ctx, { path: childPath, native: target?.node ?? child });
    });
    return out;
}

/** Structural union of two trees; nodes only in `other` are added hidden. Mutates `into`. */
function union(into, other, where) {
    if (into.type !== other.type) {
        throw new ComposeError(`${where}: "${other.name}" is ${other.type} in one variant and ${into.type} in another`);
    }
    if (into.type !== 'FRAME') {
        return;
    }
    let insertAt = 0;
    keyed(other.children).forEach(([ key, child ]) => {
        const index = keyed(into.children).findIndex(([ k ]) => k === key);
        if (index >= 0) {
            union(into.children[index], child, where);
            insertAt = index + 1;
            return;
        }
        into.children.splice(insertAt, 0, { ...clone(child), visible: false });
        insertAt++;
    });
}

function separateOutsideOutlines(node) {
    const outlines = node.clip ? node.children.filter((child) => child.outsideOutline) : [];
    const content = outlines.length ? { ...node, children: node.children.filter((child) => !child.outsideOutline) } : node;
    return { content, outlines };
}

export function wrapStandaloneOutlines(source, scene = false) {
    if (source.type !== 'FRAME') {
        return source;
    }
    const node = { ...source, children: source.children.map((child) => wrapStandaloneOutlines(child, scene)) };
    if (node.instanceOf) {
        return node;
    }
    const { content, outlines } = separateOutsideOutlines(node);
    if (!outlines.length) {
        return node;
    }
    const wrapper = componentWrapper(node.name, {
        ...content,
        name: 'Content',
        opacity: 1,
        layerOpacity: null,
        absolute: false,
        constraints: null,
        boolProperty: null,
        exposed: false,
        grow: false,
        ...(scene ? { rotation: undefined } : {}),
        sizing: scene ? node.sizing : Object.fromEntries(Object.entries(node.sizing || {}).map(([ axis, size ]) =>
            [ axis, size === 'HUG' ? 'HUG' : 'FILL' ])),
    });
    return {
        ...node,
        ...wrapper,
        x: node.x,
        y: node.y,
        visible: node.visible,
        opacity: node.opacity,
        absolute: node.absolute,
        layout: scene ? { mode: 'NONE' } : wrapper.layout,
        clip: false,
        instanceWrapper: false,
        outlineWrapper: true,
        effectToken: null,
        effectStyle: null,
        slotProperty: null,
        children: [ ...wrapper.children, ...outlines ],
    };
}

/**
 * Public variants wrap an exposed `_Base` instance (D9), but local markup is the expanded component.
 * Put the markup under that instance so its overrides land at [0, ...], beside any outside outline.
 */
function asWrapped(node, main) {
    if (main.outlineWrapper) {
        return wrapStandaloneOutlines({ ...node, instanceOf: null });
    }
    const [ inner ] = main.children || [];
    const legacyWrapper = main.children?.length === 1 && inner.exposed && inner.instanceOf?.set.startsWith('_Base ');
    if (!inner?.instanceOf || !(main.instanceWrapper || legacyWrapper)) {
        return { ...node, instanceOf: main.instanceOf || null };
    }
    const { content, outlines } = separateOutsideOutlines(node);
    return { ...main, children: [ { ...content, name: inner.name, instanceOf: inner.instanceOf }, ...outlines ] };
}

function instanceOverrides(main, node, lookup, where) {
    const overrides = diff(main, asWrapped(node, main), { lookup, where: `${where} › ${node.name}`, out: [] });
    const root = overrides.find((o) => o.path.length === 0);
    if (root) {
        delete root.props.visible;
        delete root.props.opacity;
    }
    return overrides;
}

function toInstance(node, lookup, where) {
    const main = lookup(node.instanceOf, where);
    const overrides = instanceOverrides(main, node, lookup, where);
    const sizing = node.sizing ? { ...node.sizing } : null;
    if (sizing && main.instanceWrapper && main.children[0].layout?.mode === 'NONE'
        && node.layout && node.layout.mode !== 'NONE') {
        // A flex host can add padding around a fixed-layout base (e.g. a CheckboxGroup row).
        // Figma cannot apply that padding inside the base, so retain the measured outer size.
        for (const axis of Object.keys(DIM)) {
            if (sizing[axis] === 'HUG' && Math.abs(node[DIM[axis]] - main[DIM[axis]]) > 0.01) {
                sizing[axis] = 'FIXED';
            }
        }
    }
    return {
        type: 'INSTANCE',
        set: node.instanceOf.set,
        variant: node.instanceOf.variant,
        name: node.name,
        x: node.x,
        y: node.y,
        width: node.width,
        height: node.height,
        ...(node.rotation ? { rotation: node.rotation } : {}),
        visible: node.visible,
        opacity: node.opacity,
        absolute: node.absolute,
        constraints: node.constraints,
        grow: node.grow || false,
        sizing,
        textProperty: node.textProperty,
        boolProperty: node.boolProperty,
        swapProperty: node.swapProperty || null,
        exposed: node.exposed,
        overrides: overrides.filter((o) => Object.keys(o.props).length),
    };
}

function convert(node, lookup, where) {
    if (node.instanceOf) {
        return toInstance(node, lookup, where);
    }
    if (node.type !== 'FRAME') {
        return node;
    }
    return { ...node, children: node.children.map((child) => convert(child, lookup, where)) };
}

/** Component-property bindings and exposed instances, as paths from the variant root. */
function bindingsOf(node, path = [], out = { properties: [], bindings: [], exposed: [] }) {
    if (node.textProperty && node.type === 'TEXT') {
        out.bindings.push({ path, field: 'characters', name: node.textProperty });
        if (!out.properties.some((p) => p.name === node.textProperty)) {
            out.properties.push({ name: node.textProperty, type: 'TEXT', defaultValue: node.characters });
        }
    }
    if (node.boolProperty) {
        out.bindings.push({ path, field: 'visible', name: node.boolProperty });
        if (!out.properties.some((p) => p.name === node.boolProperty)) {
            out.properties.push({ name: node.boolProperty, type: 'BOOLEAN', defaultValue: node.visible });
        }
    }
    if (node.slotProperty && node.type === 'FRAME') {
        out.bindings.push({ path, field: 'slotContentId', name: node.slotProperty });
        if (!out.properties.some((p) => p.name === node.slotProperty)) {
            out.properties.push({ name: node.slotProperty, type: 'SLOT', defaultValue: '' });
        }
    }
    if (node.type === 'INSTANCE' && node.swapProperty) {
        out.bindings.push({ path, field: 'mainComponent', name: node.swapProperty });
        if (!out.properties.some((p) => p.name === node.swapProperty)) {
            out.properties.push({ name: node.swapProperty, type: 'INSTANCE_SWAP', defaultRef: { set: node.set, variant: node.variant } });
        }
    }
    if (node.type === 'INSTANCE') {
        if (node.exposed) {
            out.exposed.push(path);
        }
        return out;
    }
    (node.children || []).forEach((child, i) => bindingsOf(child, [ ...path, i ], out));
    return out;
}

/**
 * A text property has one default for the whole set: binding it overwrites every variant's text with that default.
 * So it is only exposed when all variants carry the same text (a `Label`); where they differ (a placeholder in one
 * variant, a value in another) the texts stay as authored, without a property.
 */
function dropDivergingTextProperties(set) {
    const seen = new Map();
    const walk = (node, visit) => {
        visit(node);
        (node.children || []).forEach((child) => walk(child, visit));
    };
    set.variants.forEach((v) => walk(v.node, (n) => {
        if (n.textProperty && n.type === 'TEXT') {
            seen.set(n.textProperty, new Set([ ...(seen.get(n.textProperty) || []), n.characters ]));
        }
    }));
    const diverging = new Set([ ...seen ].filter(([ , texts ]) => texts.size > 1).map(([ name ]) => name));
    if (diverging.size) {
        set.variants.forEach((v) => walk(v.node, (n) => {
            if (diverging.has(n.textProperty)) {
                n.textProperty = null;
            }
        }));
    }
}

function finalizeSet(set) {
    const axesOf = (variant) => variant.map(([axis]) => axis).sort();
    const axes = axesOf(set.variants[0]?.variant ?? []);
    for (const { variant, node } of set.variants) {
        const currentAxes = axesOf(variant);
        if (!same(currentAxes, axes)) {
            throw new ComposeError(`${set.name} [${variantKey(variant)}]: variant axes [${currentAxes.join(', ')}] must match [${axes.join(', ')}]`);
        }
        if (node.boolProperty) {
            throw new ComposeError(`${set.name} [${variantKey(variant)}]: visibility property "${node.boolProperty}" must target a descendant, not the component root`);
        }
    }
    dropDivergingTextProperties(set);
    const properties = [];
    const variants = set.variants.map((v) => {
        const { properties: props, bindings, exposed } = bindingsOf(v.node);
        const slots = bindings.filter(({ field }) => field === 'slotContentId');
        for (const slot of slots) {
            const enclosing = slots.find(({ path }) => path.length < slot.path.length
                && path.every((index, i) => index === slot.path[i]));
            if (enclosing) {
                throw new ComposeError(`${set.name} [${variantKey(v.variant)}]: slot "${slot.name}" cannot be nested inside slot "${enclosing.name}"`);
            }
        }
        props.forEach((p) => {
            if (!properties.some((q) => q.name === p.name)) {
                properties.push(p);
            }
        });
        return { ...v, bindings, exposed };
    });
    return { ...set, properties, variants };
}

function groupBy(variants, axes) {
    const groups = new Map();
    variants.forEach((v) => {
        const baseVariant = v.variant.filter(([ k ]) => axes.includes(k));
        const key = variantKey(baseVariant);
        if (!groups.has(key)) {
            groups.set(key, { variant: baseVariant, members: [] });
        }
        groups.get(key).members.push(v);
    });
    return groups;
}

/** The first structural conflict inside any group (members vs. the union so far), or null. */
function groupConflict(groups) {
    for (const { variant, members } of groups.values()) {
        const node = clone(members[0].node);
        for (const m of members.slice(1)) {
            const conflict = structureConflict(node, m.node);
            if (conflict) {
                return `${variantKey(variant) || 'all variants'}: ${conflict} (e.g. ${variantKey(m.variant)})`;
            }
            union(node, m.node, '');
        }
    }
    return null;
}

/**
 * The template's base axes, plus the fewest other axes needed so every base variant has one structure:
 * an instance can't change its component's layer types or child order (e.g. FAB Expanded `Button Position`
 * puts the button before or after the popup). Fails loudly when no combination of axes explains the difference.
 */
export function resolveBaseAxes(set, declared) {
    const conflict = groupConflict(groupBy(set.variants, declared));
    if (!conflict) {
        return { axes: declared, promoted: [], reason: null };
    }
    const candidates = (set.variants[0]?.variant || []).map(([ k ]) => k).filter((k) => !declared.includes(k));
    const subsets = (n, from = 0) => (n === 0 ? [ [] ] : candidates.slice(from).flatMap((axis, i) => subsets(n - 1, from + i + 1).map((rest) => [ axis, ...rest ])));
    for (let n = 1; n <= candidates.length; n++) {
        const found = subsets(n).find((extra) => !groupConflict(groupBy(set.variants, [ ...declared, ...extra ])));
        if (found) {
            return { axes: [ ...declared, ...found ], promoted: found, reason: conflict };
        }
    }
    throw new ComposeError(`_Base ${set.name}: variants differ in structure and no variant axis explains it: ${conflict}`);
}

/**
 * Layers marked `data-figma-base-visible` are shown in the `_Base` set even when every public variant hides them
 * (the kit's Chip: icon and actions on in the base, off in each public variant through overrides).
 */
function showInBase(node) {
    if (node.baseVisible) {
        node.visible = true;
    }
    (node.children || []).forEach(showInBase);
}

/**
 * A set's declared base axes: `setOptions[set].baseAxes` when given (`null` or `[]`: no base set), else the
 * template's `baseAxes`.
 */
export function baseAxesOf(template, setName) {
    const options = (template.setOptions || {})[setName] || {};
    return ('baseAxes' in options ? options.baseAxes : template.baseAxes) || [];
}

function splitBase(set, template) {
    const declaredAxes = baseAxesOf(template, set.name);
    const { axes: baseAxes, promoted, reason } = resolveBaseAxes(set, declaredAxes);
    if (promoted.length) {
        promotedAxes.set(`_Base ${set.name}`, { axes: promoted, reason });
    }
    const baseName = `_Base ${set.name}`;
    const groups = groupBy(set.variants, baseAxes);

    const base = {
        name: baseName,
        page: set.page,
        private: true,
        columns: declaredAxes[declaredAxes.length - 1],
        variants: [ ...groups.values() ].map(({ variant, members }) => {
            const node = clone(members[0].node);
            members.slice(1).forEach((m) => union(node, m.node, `${baseName} ${variantKey(variant)}`));
            showInBase(node);
            node.name = baseName;
            return { variant, node };
        }),
    };

    const publicSet = {
        ...set,
        variants: set.variants.map((v) => {
            const baseVariant = v.variant.filter(([ k ]) => baseAxes.includes(k));
            const wrapper = componentWrapper(set.name, { ...v.node, name: baseName, instanceOf: { set: baseName, variant: baseVariant }, exposed: true, textProperty: null, boolProperty: null, swapProperty: null });
            return { variant: v.variant, node: wrapper };
        }),
    };
    return [ base, publicSet ];
}

function dependencyOrder(sets) {
    const byName = new Map(sets.map((s) => [ s.name, s ]));
    const deps = new Map(sets.map((s) => [ s.name, new Set() ]));
    const collect = (name, node) => {
        if (node.instanceOf) {
            deps.get(name).add(node.instanceOf.set);
        }
        (node.children || []).forEach((child) => collect(name, child));
    };
    sets.forEach((s) => s.variants.forEach((v) => collect(s.name, v.node)));

    const order = [];
    const state = new Map();
    const visit = (name, trail) => {
        if (!byName.has(name)) {
            throw new ComposeError(`"${trail[trail.length - 1]}" references missing component set "${name}"`);
        }
        if (state.get(name) === 'done') {
            return;
        }
        if (state.get(name) === 'visiting') {
            throw new ComposeError(`Circular instance dependency (D6): ${[ ...trail.slice(trail.indexOf(name)), name ].join(' → ')}`);
        }
        state.set(name, 'visiting');
        deps.get(name).forEach((dep) => visit(dep, [ ...trail, name ]));
        state.set(name, 'done');
        order.push(byName.get(name));
    };
    sets.forEach((s) => visit(s.name, []));
    return { order, deps };
}

function addAuthoredStateLayers(sets) {
    const authoredBases = new Map(sets.filter((set) => set.name.startsWith('_Base '))
        .map((set) => [ set.name, new Map(set.variants.map((v) => [ variantKey(v.variant), v ])) ]));
    for (const set of sets) {
        for (const { variant, node, addsInstanceLayers } of set.variants) {
            if (!addsInstanceLayers) {
                continue;
            }
            const where = `${set.name} [${variantKey(variant)}]`;
            const ref = node.instanceOf;
            const base = ref && authoredBases.get(ref.set)?.get(variantKey(ref.variant));
            if (!base || base.node.instanceOf || ref.set === set.name) {
                throw new ComposeError(`${where}: state layers must target an existing, authored _Base variant, not an instance.`);
            }
            const { content } = separateOutsideOutlines(node);
            const conflict = structureConflict(base.node, content);
            if (conflict) {
                throw new ComposeError(`${where}: cannot add state layers to "${ref.set}": ${conflict}`);
            }
            // Preserve the authored default. Only missing layers from explicitly opted-in states are added.
            const merged = clone(base.node);
            union(merged, content, where);
            base.node = merged;
        }
    }
}

/**
 * @param {Array<{ template: object, set: object }>} extracted Expanded sets with their template meta.
 */
export function compose(extracted) {
    const definitions = new Map();
    const collectDefinitions = (node, page) => {
        if (node.defines && !definitions.has(node.instanceOf.set)) {
            const main = { ...clone(node), name: node.instanceOf.set, x: 0, y: 0, absolute: false, constraints: null, instanceOf: null, defines: false, definePage: null, exposed: false, boolProperty: null, swapProperty: null };
            // `data-figma-define-page`: shared definitions (e.g. `_Focus Ring`) get their own page, not the first user's.
            definitions.set(node.instanceOf.set, { name: node.instanceOf.set, page: node.definePage || page, private: true, columns: null, variants: [ { variant: [], node: main } ] });
        }
        (node.children || []).forEach((child) => collectDefinitions(child, page));
    };
    const authored = extracted.map(({ template, set }) => {
        const options = (template.setOptions || {})[set.name] || {};
        const pick = (key, fallback) => (key in options ? options[key] : fallback);
        const withMeta = {
            ...set,
            page: template.page || set.name,
            private: false,
            columns: pick('columns', template.columns || null),
            chrome: pick('chrome', template.chrome || null),
            pageLayout: template.layout || null,
            description: options.description || null,
        };
        if (options.label) {
            withMeta.variants = withMeta.variants.map((v) => ({ ...v, label: options.label(Object.fromEntries(v.variant)) }));
        }
        return { template, set: { ...withMeta, variants: withMeta.variants.map((v) => ({
            ...v,
            node: wrapStandaloneOutlines(v.node),
        })) } };
    });
    addAuthoredStateLayers(authored.map(({ set }) => set));
    const expanded = authored.flatMap(({ template, set }) => {
        set.variants.forEach((v) => collectDefinitions(v.node, set.page));
        return baseAxesOf(template, set.name).length ? splitBase(set, template) : [ set ];
    });
    expanded.unshift(...definitions.values());
    expanded.forEach((set) => {
        set.variants = set.variants.map((v) => {
            if (!v.node.instanceOf) {
                return v;
            }
            const { content, outlines } = separateOutsideOutlines(v.node);
            const wrapper = componentWrapper(set.name, { ...content, exposed: true });
            wrapper.children.push(...outlines);
            return { ...v, node: { ...wrapper, sizing: v.node.sizing } };
        });
    });

    const index = new Map(expanded.map((s) => [ s.name, new Map(s.variants.map((v) => [ variantKey(v.variant), v.node ])) ]));
    const lookup = (ref, where) => {
        const set = index.get(ref.set);
        const node = set && set.get(variantKey(ref.variant));
        if (!node) {
            throw new ComposeError(`${where}: no variant "${variantKey(ref.variant)}" in component set "${ref.set}"`);
        }
        return node;
    };

    const { order, deps } = dependencyOrder(expanded);
    const componentSets = order.map((set) => finalizeSet({
        ...set,
        dependsOn: [ ...deps.get(set.name) ],
        variants: set.variants.map((v) => ({
            variant: v.variant,
            label: v.label,
            node: convert(v.node, lookup, `${set.name} [${variantKey(v.variant)}]`),
        })),
    }));
    return { componentSets, dependencies: Object.fromEntries([ ...deps ].map(([ k, v ]) => [ k, [ ...v ] ])) };
}
