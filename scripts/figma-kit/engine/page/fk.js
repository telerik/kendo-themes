/**
 * In-page helpers for the Figma kit extractor. Loaded via Playwright `addScriptTag`
 * and exposed as `window.__fk`.
 *
 * Pipeline: prepare() -> [CDP declared styles, in Node] -> normalize() -> extract()
 */
(() => {
    const synthDeclared = {};
    // Declared values a workaround replaced (e.g. a padding it reduced), by element id; they win over CDP's.
    const declaredOverrides = {};
    const rewrites = [];

    /**
     * The workaround registry (`workarounds/*.js`): everything that doesn't map 1:1 from CSS to Figma.
     * Each entry documents itself and plugs in through hooks (`normalize`, `measure`, `surface`, `effects`, `geometry`, `children`, `svgElement`, `layers`).
     */
    const workarounds = [ ...(window.__fkWorkarounds || []) ].sort((a, b) => (a.order || 100) - (b.order || 100));

    // #region utils
    function splitTopLevel(value, separator = /\s/) {
        const parts = [];
        let depth = 0;
        let current = '';
        for (const ch of value.trim()) {
            if (ch === '(') {
                depth++;
            } else if (ch === ')') {
                depth--;
            }
            if (depth === 0 && separator.test(ch)) {
                if (current.trim()) {
                    parts.push(current.trim());
                }
                current = '';
            } else {
                current += ch;
            }
        }
        if (current.trim()) {
            parts.push(current.trim());
        }
        return parts;
    }

    let probe = null;
    function toRGBA(css) {
        if (!css || css === 'none') {
            return null;
        }
        if (!probe) {
            probe = document.createElement('div');
            probe.style.display = 'none';
            document.body.appendChild(probe);
        }
        probe.style.color = '';
        probe.style.color = `color-mix(in srgb, ${css} 100%, transparent)`;
        const c = getComputedStyle(probe).color;
        let m = /color\(srgb ([-\d.e]+) ([-\d.e]+) ([-\d.e]+)(?: \/ ([-\d.e]+))?\)/.exec(c);
        if (m) {
            return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
        }
        m = /rgba?\(([\d.]+),? ([\d.]+),? ([\d.]+)(?:[,/] ?([\d.]+))?\)/.exec(c);
        if (m) {
            return { r: m[1] / 255, g: m[2] / 255, b: m[3] / 255, a: m[4] === undefined ? 1 : Number(m[4]) };
        }
        return null;
    }

    const clamp01 = (n) => Math.min(1, Math.max(0, n));
    const round = (n, p = 4) => Math.round(n * 10 ** p) / 10 ** p;
    const roundColor = (c) => c && { r: round(clamp01(c.r)), g: round(clamp01(c.g)), b: round(clamp01(c.b)), a: round(clamp01(c.a)) };

    function toHex(c) {
        const h = (n) => Math.round(clamp01(n) * 255).toString(16).padStart(2, '0');
        return `#${h(c.r)}${h(c.g)}${h(c.b)}`;
    }

    const px = (v) => {
        const n = parseFloat(v);
        return Number.isFinite(n) ? n : 0;
    };
    // #endregion

    // #region prepare
    function wrapAnonymousText(elements, onWrap) {
        elements.filter((el) => !el.closest('svg')).forEach((el) => {
            if (el.children.length === 0) {
                return;
            }
            [ ...el.childNodes ].forEach((node) => {
                if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
                    const span = document.createElement('span');
                    span.setAttribute('data-fk-anon', '');
                    node.replaceWith(span);
                    span.appendChild(node);
                    onWrap?.(el, span);
                }
            });
        });
    }

    /**
     * Template data first: annotations (selector → `data-figma-*` attributes; `{Axis}` in a value is the root's
     * variant value, after `legacy.aliases`), then `legacy.layers` (kit-only layers cloned from the rendered
     * DOM), then the registry's `prepare` hooks (runtime polyfills), then the optional `arrange(root)`
     * escape hatch.
     *
     * `legacy` is structure that exists only because the existing kit was built that way. It must say why.
     */
    let presentationRoot;
    let presentationBoxes;

    function prepare({ annotations, arrange: arrangeSource, legacy, presentation }) {
        if (legacy && !legacy.reason) {
            throw new Error('A template\'s `legacy` structure must declare its `reason`.');
        }
        let nextId = 0;
        const arrange = arrangeSource ? new Function(`return (${arrangeSource});`)() : null;
        presentationRoot = presentation ? document.querySelector(presentation) : null;
        if (presentation && !presentationRoot) {
            throw new Error(`Missing AutoKit presentation: ${presentation}`);
        }
        const roots = [ ...document.querySelectorAll('[data-figma-component]') ];
        const assignIds = (root) => [ root, ...root.querySelectorAll('*') ]
            .filter((el) => !el.hasAttribute('data-fk-id')
                && (el.tagName.toLowerCase() === 'svg' || !el.closest('svg') || getComputedStyle(el).stroke !== 'none'))
            .forEach((el) => el.setAttribute('data-fk-id', String(nextId++)));
        if (presentationRoot) {
            assignIds(presentationRoot);
            presentationBoxes = capturePresentationBoxes(presentationRoot);
        }
        roots.forEach((root) => {
            const variant = Object.fromEntries(rootVariant(root));
            const aliases = (legacy && legacy.aliases) || {};
            const resolve = (value) => value.replace(/\{(\w+)\}/g, (_, axis) => {
                const current = variant[axis];
                return (aliases[axis] && aliases[axis][current]) || current;
            });
            Object.entries(annotations || {}).forEach(([ selector, attrs ]) => {
                const targets = [ ...root.querySelectorAll(selector) ];
                if (root.matches(selector)) {
                    targets.push(root);
                }
                targets.forEach((el) => Object.entries(attrs).forEach(([ k, v ]) => el.setAttribute(k, resolve(v))));
            });
            ((legacy && legacy.layers) || []).forEach(({ clone, name, bool, hidden }) => {
                // Not from inside a nested instance: that layer belongs to the instance's own component.
                const source = [ ...root.querySelectorAll(clone) ].find((el) => {
                    const owner = el.parentElement.closest('[data-figma-instance]');
                    return !owner || owner === root || !root.contains(owner);
                });
                if (!source) {
                    return;
                }
                const layer = source.cloneNode(true);
                layer.setAttribute('data-figma-name', name);
                if (bool) {
                    layer.setAttribute('data-figma-bool', bool);
                }
                if (hidden) {
                    layer.setAttribute('data-figma-hidden', '');
                }
                root.appendChild(layer);
            });
            workarounds.forEach((w) => w.prepare && w.prepare({ root }, apiOf(w)));
            if (arrange) {
                arrange(root);
            }
            wrapAnonymousText([ root, ...root.querySelectorAll('*') ]);
            assignIds(root);
        });
        return { roots: roots.length, elements: nextId };
    }
    // #endregion

    // #region normalize (polyfills)
    function normalize(declared) {
        const elements = [ ...document.querySelectorAll('[data-fk-id]') ]
            .filter((el) => !el.closest(presentationRoot ? 'svg, [data-figma-preview-only]' : 'svg'));
        workarounds.forEach((w) => w.normalize && w.normalize({ elements, declared }, apiOf(w)));
        let nextTextId = 0;
        wrapAnonymousText(elements, (el, span) => {
            const host = el.getAttribute('data-fk-id');
            const id = `${host}::anonymous${nextTextId++}`;
            span.setAttribute('data-fk-id', id);
            synthDeclared[id] = Object.fromEntries(Object.entries(declared[host] || {})
                .filter(([ prop ]) => /^(font-|color$|line-height$|letter-spacing$)/.test(prop)));
        });
        return { rewrites: rewrites.length };
    }

    async function loadPaints() {
        const elements = [ ...document.querySelectorAll('[data-fk-id]') ].filter((el) => !el.closest('[data-figma-preview-only]'));
        await Promise.all(workarounds.map((w) => w.loadPaints?.({ elements }, apiOf(w))));
    }
    // #endregion

    // #region extract
    function createContext(declared) {
        return { declared, variables: new Map(), raw: [], variant: '' };
    }

    function registerToken(ctx, token, type, value) {
        const existing = ctx.variables.get(token);
        if (!existing) {
            ctx.variables.set(token, { cssVar: token, type, value, conflicts: [] });
            return;
        }
        const same = type === 'COLOR'
            ? [ 'r', 'g', 'b', 'a' ].every((k) => Math.abs(existing.value[k] - value[k]) < 0.002)
            : Math.abs(existing.value - value) < 0.01;
        if (!same && existing.conflicts.length < 5) {
            existing.conflicts.push({ value, variant: ctx.variant });
        }
    }

    /** Reads computed values for one element, attaching declared tokens (whole-value `var()` only). */
    function reader(ctx, decl) {
        const tv = (prop, value, type, d = decl[prop]) => {
            const token = d?.token;
            if (token) {
                registerToken(ctx, token, type, value);
            }
            return { value, token: token || null };
        };
        const raw = (prop, computed) => {
            const declared = decl[prop] ? decl[prop].value : null;
            let category = 'unbindable expression';
            if (declared === null) {
                category = 'derived (not declared)';
            } else if (!declared.includes('var(')) {
                category = 'theme literal';
            }
            ctx.raw.push({ prop, category, declared: declared || '(not declared)', computed: String(computed), variant: ctx.variant });
        };
        return {
            decl,
            raw,
            color(prop, css, reportIfRaw = true, d = decl[prop]) {
                const computed = roundColor(toRGBA(css));
                if (!computed) {
                    return null;
                }
                if (d && d.token && d.alpha !== null && d.alpha !== undefined) {
                    // color-mix(var(--x) N%, transparent): bind --x, carry N% as paint opacity.
                    const value = { ...computed, a: round(clamp01(computed.a / d.alpha)) };
                    registerToken(ctx, d.token, 'COLOR', value);
                    return { value, token: d.token, opacity: d.alpha };
                }
                const result = tv(prop, computed, 'COLOR', d);
                if (!result.token && reportIfRaw && computed.a > 0) {
                    raw(prop, css);
                }
                return result;
            },
            number(prop, css, reportIfRaw = true) {
                const result = tv(prop, round(px(css), 3), 'FLOAT');
                if (!result.token && reportIfRaw && result.value !== 0) {
                    raw(prop, css);
                }
                return result;
            },
        };
    }

    function parseShadows(css) {
        if (!css || css === 'none') {
            return [];
        }
        return splitTopLevel(css, /,/).map((shadow) => {
            const parts = splitTopLevel(shadow);
            const inset = parts.includes('inset');
            const lengths = parts.filter((p) => /^-?[\d.]+px$/.test(p)).map(px);
            const colorPart = parts.find((p) => p !== 'inset' && !/^-?[\d.]+px$/.test(p));
            return {
                type: inset ? 'INNER_SHADOW' : 'DROP_SHADOW',
                color: roundColor(toRGBA(colorPart || 'black')),
                offset: { x: lengths[0] || 0, y: lengths[1] || 0 },
                radius: lengths[2] || 0,
                spread: lengths[3] || 0,
            };
        }).filter((s) => s.color && s.color.a > 0);
    }

    const blurOf = (cs) => {
        const m = /blur\(([\d.]+)px\)/.exec(cs.backdropFilter || cs.webkitBackdropFilter || '');
        return m ? Number(m[1]) : 0;
    };

    /** What a workaround hook gets: shared helpers, plus `applied()` to log that it fired (rule = its id). */
    function apiOf(workaround) {
        return {
            px, round, roundColor, toRGBA, blurOf, splitTopLevel, synthDeclared, fontOf,
            /** The element's `prop` is now a raw `value`: it no longer equals the token it was declared with. */
            rawDeclared(el, prop, value) {
                const id = el.getAttribute('data-fk-id');
                declaredOverrides[id] = { ...declaredOverrides[id], [prop]: { value, token: null, alpha: null } };
            },
            /** The element's `prop` is now declared as `entry` (`{ value, token, alpha }`), e.g. a token moved from another property. */
            declare(el, prop, entry) {
                const id = el.getAttribute('data-fk-id');
                declaredOverrides[id] = { ...declaredOverrides[id], [prop]: entry };
            },
            applied(el, detail, target) {
                rewrites.push({ rule: workaround.id, target: target || el.className, detail });
            },
        };
    }

    /** The first workaround that replaces a frame's background with its own layer (translucency). */
    function surfaceLayer(args) {
        for (const w of workarounds) {
            const layer = w.surface && w.surface(args, apiOf(w));
            if (layer) {
                return layer;
            }
        }
        return null;
    }

    /** Effects added by workarounds on top of the host's own `box-shadow`. */
    function workaroundEffects(args) {
        return workarounds.flatMap((w) => (w.effects ? w.effects(args, apiOf(w)) : []));
    }

    /** Geometry a workaround overrides on a node (e.g. the drawn box of a stretched SVG). */
    function workaroundGeometry(args) {
        return Object.assign({}, ...workarounds.map((w) => (w.geometry ? w.geometry(args, apiOf(w)) : {})));
    }

    const JUSTIFY = { 'center': 'CENTER', 'flex-end': 'MAX', 'end': 'MAX', 'space-between': 'SPACE_BETWEEN' };
    const ALIGN = { 'center': 'CENTER', 'flex-end': 'MAX', 'end': 'MAX', 'baseline': 'BASELINE' };

    // Children of `data-figma-unwrap` wrappers are lifted into this frame, so they count.
    const lifted = (e) => [ ...e.children ].flatMap((c) => (c.hasAttribute('data-figma-unwrap') ? lifted(c) : [ c ]));

    function layoutOf(r, el, cs) {
        if (cs.display !== 'flex' && cs.display !== 'inline-flex') {
            // A component boundary (`data-figma-define`) over inline-level children: they sit in a row, as in a text line.
            if (el.hasAttribute('data-figma-define') && el.children.length
                && [ ...el.children ].every((child) => getComputedStyle(child).display.startsWith('inline'))) {
                return { mode: 'HORIZONTAL', wrap: false, gap: r.number('column-gap', '0px', false), primaryAlign: 'MIN', counterAlign: 'CENTER' };
            }
            return { mode: 'NONE' };
        }
        const vertical = cs.flexDirection.startsWith('column');
        const gapProp = vertical ? 'row-gap' : 'column-gap';
        const hasGap = lifted(el).length > 1;
        // A workaround turned overlapping items into a negative gap (CSS gaps can't be negative).
        const forcedGap = el.getAttribute('data-fk-gap');
        let primaryAlign = JUSTIFY[cs.justifyContent] || 'MIN';
        if (primaryAlign === 'SPACE_BETWEEN') {
            // Figma's space-between drops the gap, so with no free space (a hugging container) it would collapse the items.
            const items = lifted(el).filter((c) => !/absolute|fixed/.test(getComputedStyle(c).position) && getComputedStyle(c).display !== 'none');
            const size = (box) => (vertical ? box.height : box.width);
            const inner = size(rectOf(el))
                - (vertical ? px(cs.paddingTop) + px(cs.paddingBottom) + px(cs.borderTopWidth) + px(cs.borderBottomWidth)
                    : px(cs.paddingLeft) + px(cs.paddingRight) + px(cs.borderLeftWidth) + px(cs.borderRightWidth));
            const used = items.filter((c) => !c.hasAttribute('data-figma-hidden')).reduce((sum, c) => sum + size(rectOf(c)), 0)
                + (items.length - 1) * px(vertical ? cs.rowGap : cs.columnGap);
            if (inner - used < 0.5) {
                primaryAlign = 'MIN';
            }
        }
        return {
            mode: vertical ? 'VERTICAL' : 'HORIZONTAL',
            wrap: cs.flexWrap === 'wrap',
            gap: forcedGap === null ? r.number(gapProp, vertical ? cs.rowGap : cs.columnGap, hasGap) : { value: parseFloat(forcedGap), token: null },
            primaryAlign,
            counterAlign: ALIGN[cs.alignItems] || counterFromItems(el),
        };
    }

    /**
     * Figma aligns the cross axis per container, CSS per item (`align-self`). When the container stretches and the
     * in-flow items that opt out (the input validation icon: `align-self: center`) agree on one alignment, it becomes the container's.
     */
    function counterFromItems(el) {
        const aligns = new Set();
        lifted(el).forEach((child) => {
            const cs = getComputedStyle(child);
            if (/absolute|fixed/.test(cs.position) || cs.display === 'none' || [ 'auto', 'normal', 'stretch' ].includes(cs.alignSelf)) {
                return;
            }
            aligns.add(ALIGN[cs.alignSelf] || 'MIN');
        });
        return aligns.size === 1 ? [ ...aligns ][0] : 'MIN';
    }

    function fontStyleName(weight, italic) {
        const names = { 100: 'Thin', 200: 'Extra Light', 300: 'Light', 400: 'Regular', 500: 'Medium', 600: 'Semi Bold', 700: 'Bold', 800: 'Extra Bold', 900: 'Black' };
        const base = names[Math.round(weight / 100) * 100] || 'Regular';
        if (!italic) {
            return base;
        }
        return base === 'Regular' ? 'Italic' : `${base} Italic`;
    }

    function browserFontWeight(family, cs) {
        const weight = Number(cs.fontWeight) || 400;
        if (weight >= 400 || cs.fontStyle !== 'normal') {
            return weight;
        }
        // Below 400, CSS prefers the closest lighter face, then the lightest heavier face.
        // Don't request a Figma Thin face when the browser only has Regular or heavier.
        const faces = [ ...document.fonts ]
            .filter((face) => face.family.replace(/^["']|["']$/g, '') === family && face.style === 'normal')
            .map((face) => face.weight === 'normal' ? 400 : Number(face.weight.split(/\s+/)[0]))
            .filter((minimum) => minimum > 0);
        const lightest = Math.min(...faces);
        return weight < lightest && lightest <= 400 ? lightest : weight;
    }

    function fontOf(cs) {
        const families = splitTopLevel(cs.fontFamily, /,/);
        const unquote = (name) => name.replace(/^["']|["']$/g, '');
        const family = unquote(families[0]);
        const mono = families.findIndex((name) => name.toLowerCase() === 'monospace');
        const weight = browserFontWeight(family, cs);
        return {
            family, style: fontStyleName(weight, cs.fontStyle === 'italic'), weight,
            ...(mono >= 0 ? { monospaceFallbacks: families.slice(0, mono).map(unquote) } : {}),
        };
    }

    function textNode(r, el, cs, rect) {
        const font = fontOf(cs);
        const { family, weight } = font;
        const characters = cs.whiteSpace.startsWith('pre') ? el.textContent : el.textContent.replace(/\s+/g, ' ').trim();
        const letterSpacing = cs.letterSpacing === 'normal' ? 0 : px(cs.letterSpacing);
        const tokenOf = (prop) => (r.decl[prop] && r.decl[prop].token) || null;
        return {
            type: 'TEXT',
            characters,
            font,
            // D19: text binds the font variables directly (no text styles); line height stays px, as the theme's is a ratio.
            fontVars: {
                fontFamily: { value: family, token: tokenOf('font-family') },
                fontWeight: { value: weight, token: weight === Number(cs.fontWeight) ? tokenOf('font-weight') : null },
                letterSpacing: { value: letterSpacing, token: tokenOf('letter-spacing') },
            },
            fontSize: r.number('font-size', cs.fontSize),
            lineHeight: cs.lineHeight === 'normal' ? rect.height : px(cs.lineHeight),
            letterSpacing,
            color: r.color('color', cs.color),
            textCase: { uppercase: 'UPPER', lowercase: 'LOWER', capitalize: 'TITLE' }[cs.textTransform] || 'ORIGINAL',
            textAlign: { center: 'CENTER', right: 'RIGHT', end: 'RIGHT', justify: 'JUSTIFIED' }[cs.textAlign] || 'LEFT',
            textDecoration: cs.textDecorationLine.includes('underline') ? 'UNDERLINE' : 'NONE',
            textTruncation: el.hasAttribute('data-fk-single-line-control') && cs.textOverflow === 'ellipsis' ? 'ENDING' : 'DISABLED',
        };
    }

    function svgNode({ ctx, r }, el, cs, rect) {
        const clone = el.cloneNode(true);
        const src = [ el, ...el.querySelectorAll('*') ];
        const dst = [ clone, ...clone.querySelectorAll('*') ];
        const svgWorkarounds = workarounds.filter((w) => w.svgElement);
        const strokeWidths = [];
        const isHidden = (element) => {
            if (getComputedStyle(element).visibility !== 'visible') {
                return true;
            }
            for (let current = element; current && current !== el.parentElement; current = current.parentElement) {
                const style = getComputedStyle(current);
                if (style.display === 'none' || Number(style.opacity) === 0) {
                    return true;
                }
            }
            return false;
        };
        src.forEach((element, index) => {
            if (element.localName === 'foreignObject') {
                if (!isHidden(element)) {
                    throw new Error(`SVG "${nodeName(el)}" contains a visible foreignObject, which Figma cannot import.`);
                }
                dst[index].remove();
            }
        });
        const shapes = new Set([ 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'text', 'tspan' ]);
        const isPaintedShape = (s) => shapes.has(s.localName) && !s.closest('defs') && !s.closest('foreignObject')
            && (![ 'text', 'tspan' ].includes(s.localName)
                || [ ...s.childNodes ].some((child) => child.nodeType === Node.TEXT_NODE && child.textContent.trim()));
        const paints = src.filter(isPaintedShape).flatMap((s) => {
            const style = getComputedStyle(s);
            return [ 'fill', 'stroke' ].filter((prop) => s.localName !== 'line' || prop !== 'fill')
                .map((prop) => ({ s, prop, value: toRGBA(style[prop]) })).filter((p) => p.value);
        });
        const svgPaints = [];
        const paintByMarker = new Map();
        const textMarkers = new WeakMap();
        const usedColors = new Set(src.flatMap((s) => {
            const style = getComputedStyle(s);
            return [ 'fill', 'stroke' ].map((prop) => toRGBA(style[prop])).filter(Boolean).map(toHex);
        }));
        let nextMarker = 1;
        const explicitPaint = (shape, prop, decl) => decl?.currentColor ? 'currentColor'
            : decl?.value || shape.style.getPropertyValue(prop) || shape.getAttribute(prop);
        const tokenForPaint = (shape, prop) => {
            const computed = getComputedStyle(shape)[prop];
            for (let current = shape; current && current !== el.parentElement; current = current.parentElement) {
                if (getComputedStyle(current)[prop] !== computed) {
                    break;
                }
                const annotation = current.getAttribute(`data-figma-${prop}`);
                if (annotation) {
                    return annotation;
                }
            }
            const id = shape.getAttribute('data-fk-id');
            const declared = { ...(ctx.declared[id] || synthDeclared[id] || {}), ...declaredOverrides[id] };
            if (declared[prop]?.token) {
                return declared[prop].token;
            }
            if (/^currentcolor$/i.test(explicitPaint(shape, prop, declared[prop]) || '')) {
                return declared.color?.token || null;
            }
            for (let current = shape; current && current !== el.parentElement; current = current.parentElement) {
                if (getComputedStyle(current)[prop] !== computed) {
                    break;
                }
                const declared = current.style.getPropertyValue(prop) || current.getAttribute(prop);
                if (declared) {
                    return /^var\(\s*(--[\w-]+)/.exec(declared)?.[1] || null;
                }
            }
            return null;
        };
        const colors = new Set(paints.map(({ value }) => JSON.stringify(roundColor(value))));
        const separatePaints = colors.size > 1 || paints.some(({ s, prop }) => {
            const holder = s.closest(`[data-figma-${prop}]`);
            const id = s.getAttribute('data-fk-id');
            const explicit = explicitPaint(s, prop, ctx.declared[id]?.[prop]);
            const inheritedColor = toRGBA(cs.color);
            const color = toRGBA(getComputedStyle(s)[prop]);
            return (holder && el.contains(holder))
                || (Boolean(tokenForPaint(s, prop)) && !/^currentcolor$/i.test(explicit || ''))
                || (explicit && !/^(?:currentColor|inherit)$/i.test(explicit.trim()))
                || px(getComputedStyle(s)[`${prop}Opacity`]) !== 1
                || (color && inheritedColor && JSON.stringify(roundColor(color)) !== JSON.stringify(roundColor(inheritedColor)));
        });
        src.forEach((s, i) => {
            const d = dst[i];
            if (s.closest('foreignObject')) {
                return;
            }
            [ 'class', 'style', 'aria-hidden', 'focusable' ].forEach((a) => d.removeAttribute(a));
            [ ...d.attributes ].filter((a) => a.name.startsWith('data-')).forEach((a) => d.removeAttribute(a.name));
            if (i === 0) {
                return;
            }
            const scs = getComputedStyle(s);
            let font;
            svgWorkarounds.forEach((w) => {
                const result = w.svgElement({ source: s, target: d, style: scs }, apiOf(w));
                font = result?.font ?? font;
            });
            if (scs.display === 'none') {
                d.setAttribute('display', 'none');
            }
            if (scs.visibility !== 'visible') {
                d.setAttribute('visibility', scs.visibility);
            }
            if (scs.opacity !== '1') {
                d.setAttribute('opacity', scs.opacity);
            }
            if (scs.stroke !== 'none') {
                d.setAttribute('stroke-width', String(px(scs.strokeWidth)));
                const id = s.getAttribute('data-fk-id');
                const decl = { ...(ctx.declared[id] || synthDeclared[id] || {}), ...declaredOverrides[id] };
                const matrix = s.getScreenCTM?.();
                const unscaled = matrix && Math.abs(Math.hypot(matrix.a, matrix.b) - 1) < 0.001
                    && Math.abs(Math.hypot(matrix.c, matrix.d) - 1) < 0.001;
                // Figma's importer scales SVG user units. Only reapply a stroke token directly at unit scale.
                strokeWidths.push(unscaled ? reader(ctx, decl).number('stroke-width', scs.strokeWidth, false) : null);
            }
            [ 'fill', 'stroke' ].forEach((paint) => {
                const c = toRGBA(scs[paint]);
                if (scs[paint] !== 'none' && c) {
                    if (separatePaints && isPaintedShape(s) && (s.localName !== 'line' || paint !== 'fill')) {
                        const token = tokenForPaint(s, paint);
                        const textRoot = s.closest('text');
                        const paintOpacity = clamp01(px(scs[`${paint}Opacity`]));
                        const key = `${paint}|${scs[paint]}|${paintOpacity}|${token || ''}`;
                        const markers = textRoot && (textMarkers.get(textRoot) || new Map());
                        let marker = markers?.get(key);
                        const required = !isHidden(s) && c.a > 0 && px(scs[`${paint}Opacity`]) > 0
                            && (paint !== 'stroke' || px(scs.strokeWidth) > 0);
                        if (!marker) {
                            while (nextMarker <= 0xffffff && usedColors.has(`#${nextMarker.toString(16).padStart(6, '0')}`)) {
                                nextMarker++;
                            }
                            if (nextMarker > 0xffffff) {
                                throw new Error('SVG has too many individually painted shapes.');
                            }
                            marker = nextMarker++;
                            const color = r.color(paint, scs[paint], false, token ? { token } : null);
                            if (paintOpacity !== 1) {
                                color.opacity = paintOpacity;
                            }
                            const source = `${s.getAttribute('data-figma-name') || s.localName} ${paint}`;
                            const entry = {
                                marker, color, source,
                                ...(required ? {} : { optional: true }),
                                ...(font && paint === 'fill' ? { font } : {}),
                            };
                            svgPaints.push(entry);
                            paintByMarker.set(marker, entry);
                            if (textRoot) {
                                markers.set(key, marker);
                                textMarkers.set(textRoot, markers);
                            }
                        } else if (required) {
                            delete paintByMarker.get(marker).optional;
                        }
                        d.setAttribute(paint, `#${marker.toString(16).padStart(6, '0')}`);
                        d.setAttribute(`${paint}-opacity`, '1');
                    } else {
                        d.setAttribute(paint, toHex(c));
                        if (c.a < 1) {
                            d.setAttribute(`${paint}-opacity`, String(round(c.a)));
                        }
                    }
                }
            });
        });
        clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
        clone.setAttribute('width', String(rect.width));
        clone.setAttribute('height', String(rect.height));
        const strokeWidth = strokeWidths[0];
        const uniformStroke = strokeWidth && strokeWidths.every((value) =>
            value && value.token === strokeWidth.token && value.value === strokeWidth.value);
        if (separatePaints) {
            rewrites.push({ rule: 'svg-paints', target: nodeName(el), detail: 'individual SVG paints → token-bound vector paints' });
        }
        return {
            type: 'SVG', svg: clone.outerHTML, color: separatePaints ? null : r.color('color', cs.color, false),
            ...(separatePaints ? { svgPaints } : {}),
            svgClip: cs.overflowX !== 'visible' || cs.overflowY !== 'visible',
            ...(uniformStroke ? { svgStrokeWidth: strokeWidth } : {}),
        };
    }

    /** An `<img>` is a frame whose fill is the picture (`object-fit: cover | fill | contain` → FILL | STRETCH | FIT). */
    function imageNode(r, el, cs, rect) {
        if (!el.complete || !el.naturalWidth) {
            throw new Error(`img "${el.getAttribute('src')}" did not load`);
        }
        let src = el.currentSrc;
        if (!src.startsWith('data:')) {
            const canvas = document.createElement('canvas');
            canvas.width = el.naturalWidth;
            canvas.height = el.naturalHeight;
            canvas.getContext('2d').drawImage(el, 0, 0);
            src = canvas.toDataURL('image/png');
        }
        const frame = frameNode({ r, el, cs, rect });
        delete frame.surface;
        const mode = { fill: 'STRETCH', contain: 'FIT' }[cs.objectFit] || 'FILL';
        return { ...frame, fills: [ { type: 'IMAGE', src, mode } ] };
    }

    const hasBox = (cs) => px(cs.paddingTop) + px(cs.paddingRight) + px(cs.paddingBottom) + px(cs.paddingLeft) > 0
        || px(cs.borderTopWidth) + px(cs.borderRightWidth) + px(cs.borderBottomWidth) + px(cs.borderLeftWidth) > 0
        || (toRGBA(cs.backgroundColor) || { a: 0 }).a > 0
        || cs.boxShadow !== 'none'
        || [ 'hidden', 'clip' ].some((value) => [ cs.overflowX, cs.overflowY ].includes(value))
        || px(cs.minWidth) > 0 || px(cs.minHeight) > 0;

    const BLOCK = new Set([ 'block', 'flex', 'grid', 'list-item', 'flow-root', 'table' ]);

    /**
     * Figma sizing per axis: FIXED for a declared length, FILL for a flex item that grows (main
     * axis) or stretches (cross axis), or a block box in normal flow (width), HUG otherwise.
     * FILL needs a parent with a definite size on that axis: in Figma, a FILL child turns a
     * hugging parent into a fixed one.
     */
    function sizingOf(r, el, cs, parent) {
        const declared = (prop) => {
            const value = r.decl[prop] && r.decl[prop].value;
            return value && !/^(auto|fit-content|max-content|min-content|initial|unset)$/.test(value) ? value : null;
        };
        // A component root has no parent in Figma, but its container still sized it (stretch, share, grow): read the DOM parent.
        const isRoot = el.hasAttribute('data-figma-component');
        const rootContainer = isRoot && el.parentElement ? getComputedStyle(el.parentElement) : null;
        const container = parent ? parent.cs : rootContainer;
        const flexParent = Boolean(container) && /flex/.test(container.display);
        const column = flexParent && container.flexDirection.startsWith('column');
        const inherited = cs.alignSelf === 'auto' || cs.alignSelf === 'normal';
        const selfAlign = inherited ? container && container.alignItems : cs.alignSelf;
        const stretches = flexParent && [ 'normal', 'stretch' ].includes(selfAlign);
        const grows = flexParent && px(cs.flexGrow) > 0;
        const rect = rectOf(el);
        // A min size larger than the declared length wins in CSS. Figma applies min sizes only to hugging frames.
        const minWins = (prop) => {
            const min = px(cs[prop === 'width' ? 'minWidth' : 'minHeight']);
            return min > 0 && Math.abs(rect[prop] - min) < 0.5;
        };
        // A growing editable input needs the width supplied by its host's minimum, not the width of its glyphs.
        const fixedInputWidth = minWins('width') && cs.flexDirection.startsWith('row')
            && [ 'flex', 'inline-flex' ].includes(cs.display)
            && [ ...el.children ].some((child) =>
                child.hasAttribute('data-fk-single-line-control') && px(getComputedStyle(child).flexGrow) > 0);
        // An svg is a replaced element: its size is the drawn box, never a share of its parent.
        const replaced = el.tagName.toLowerCase() === 'svg';
        const axis = (prop, main, parentSizing) => {
            if (replaced || (prop === 'width' && fixedInputWidth)) {
                return 'FIXED';
            }
            // The main size of a flex item can come from `flex-basis` instead of `width`: a percentage is a share of the container, a length is a size.
            const basis = flexParent && main ? declared('flex-basis') : null;
            const fromBasis = basis && !/^0(px|%)?$/.test(basis) ? basis : null;
            const value = declared(prop) || fromBasis;
            if (isRoot && value && value.endsWith('%')) {
                return 'FIXED';
            }
            if (value && !value.endsWith('%')) {
                return minWins(prop) ? 'HUG' : 'FIXED';
            }
            const definite = isRoot || parentSizing === 'FIXED' || parentSizing === 'FILL';
            if (definite && (value || (flexParent && (main ? grows : stretches)))) {
                return isRoot ? 'FIXED' : 'FILL';
            }
            return 'HUG';
        };
        const sizing = {
            horizontal: axis('width', flexParent && !column, parent && parent.sizing.horizontal),
            vertical: axis('height', column, parent && parent.sizing.vertical),
        };
        // A block box in normal flow takes its container's width; the container is positioned by x/y in Figma.
        if (parent && !flexParent && sizing.horizontal === 'HUG' && BLOCK.has(cs.display) && el.tagName.toLowerCase() !== 'svg') {
            sizing.horizontal = 'FIXED';
        }
        // An empty box (a separator line, a dot badge) has nothing to hug in Figma: an empty frame keeps the size it
        // was created with, whatever its padding. So it is FIXED at the measured size.
        if (!replaced && !/absolute|fixed/.test(cs.position) && !el.children.length && !el.textContent.trim()) {
            [ 'horizontal', 'vertical' ].forEach((axis) => {
                if (sizing[axis] === 'HUG') {
                    sizing[axis] = 'FIXED';
                }
            });
        }
        return sizing;
    }

    function strokesOf(r, cs) {
        const sides = [ 'top', 'right', 'bottom', 'left' ];
        const cap = (s) => s[0].toUpperCase() + s.slice(1);
        const weights = sides.map((s) => (cs[`border${cap(s)}Style`] === 'none' ? 0 : px(cs[`border${cap(s)}Width`])));
        if (weights.every((w) => w === 0)) {
            return null;
        }
        const side = sides[weights.findIndex((w) => w > 0)];
        return {
            color: r.color(`border-${side}-color`, cs[`border${cap(side)}Color`]),
            weights: Object.fromEntries(sides.map((s, i) => [ s, r.number(`border-${s}-width`, `${weights[i]}px`) ])),
        };
    }

    function frameNode({ r, el, cs, rect, previewSet = false }) {
        const bg = r.color('background-color', cs.backgroundColor, false);
        const fill = bg && bg.value.a > 0 ? bg : null;
        const surface = surfaceLayer({ r, el, cs, rect, bg: fill });
        if (!surface && bg && !bg.token && bg.value.a > 0) {
            r.raw('background-color', cs.backgroundColor);
        }
        const backgroundPaints = workarounds.flatMap((w) => w.backgroundPaint?.({ r, el, cs, rect }, apiOf(w)) || []);
        const corner = (prop, css) => r.number(prop, css);
        return {
            type: 'FRAME',
            surface,
            clip: [ 'hidden', 'clip' ].includes(cs.overflowX) || [ 'hidden', 'clip' ].includes(cs.overflowY),
            fills: [ ...(fill && !surface ? [ bg ] : []), ...backgroundPaints ],
            strokes: previewSet ? null : strokesOf(r, cs),
            radius: {
                topLeft: corner('border-top-left-radius', cs.borderTopLeftRadius),
                topRight: corner('border-top-right-radius', cs.borderTopRightRadius),
                bottomRight: corner('border-bottom-right-radius', cs.borderBottomRightRadius),
                bottomLeft: corner('border-bottom-left-radius', cs.borderBottomLeftRadius),
            },
            padding: {
                top: r.number('padding-top', cs.paddingTop),
                right: r.number('padding-right', cs.paddingRight),
                bottom: r.number('padding-bottom', cs.paddingBottom),
                left: r.number('padding-left', cs.paddingLeft),
            },
            layout: layoutOf(r, el, cs),
            minSize: { width: px(cs.minWidth), height: px(cs.minHeight) },
            effects: [ ...parseShadows(cs.boxShadow), ...workaroundEffects({ el, cs, fill, surface }) ],
            effectToken: (r.decl['box-shadow'] && r.decl['box-shadow'].token) || null,
            grow: px(cs.flexGrow) > 0,
        };
    }

    function isUnpaintedFrame(node) {
        return node.type === 'FRAME' && node.visible && node.opacity === 1 && !node.layerOpacity
            && !node.fills.length && !node.strokes && !node.effects.length;
    }

    function isCaption(node) {
        return node.type === 'TEXT' || isUnpaintedFrame(node) && !node.clip
            && node.children.length > 0 && node.children.every(isCaption);
    }

    /** `data-figma-unwrap` elements have no layer of their own: their children are lifted into the parent frame. */
    function buildChildren(ctx, el, frameInfo, into) {
        const { rect, parent } = frameInfo;
        let lifted;
        const lift = (child) => {
            if (ctx.lifted?.has(child) || lifted?.has(child)) {
                return false;
            }
            lifted ??= new Set(ctx.lifted);
            lifted.add(child);
            return true;
        };
        const children = workarounds.reduce((items, w) => (
            w.children ? w.children({ el, children: items, measured: ctx.measured, lift }, apiOf(w)) : items
        ), [ ...el.children ].filter((child) => !ctx.lifted?.has(child)));
        const childCtx = lifted ? { ...ctx, lifted } : ctx;
        children.forEach((child) => {
            if (ctx.presentation && child.hasAttribute('data-figma-preview-only')) {
                return;
            }
            const display = getComputedStyle(child).display;
            if ((child.hasAttribute('data-figma-unwrap') || ctx.measured && display === 'contents') && display !== 'none') {
                buildChildren(childCtx, child, frameInfo, into);
                return;
            }
            const node = buildNode(childCtx, child, rect, parent);
            if (!node) {
                return;
            }
            const transparent = ctx.presentation && isUnpaintedFrame(node);
            const example = transparent && child.hasAttribute('data-figma-example');
            const vacated = transparent && ctx.presentation.displaced.has(child);
            if (vacated && !node.children.length) {
                return;
            }
            const anonymous = node.name === child.localName && !child.hasAttribute('data-figma-name');
            const liftVacated = vacated && (anonymous || node.children.every(isCaption)) && !ctx.presentation.placements.has(child);
            // Keep captions and specimens, not the browser example's full-sized selection box.
            if (!node.clip && (example || liftVacated)) {
                into.push(...node.children.map((layer) => ({
                    ...layer,
                    x: round(node.x + layer.x, 2),
                    y: round(node.y + layer.y, 2),
                })));
            } else {
                into.push(node);
            }
        });
    }

    function nodeName(el) {
        if (el.getAttribute('data-figma-name')) {
            return el.getAttribute('data-figma-name');
        }
        if (el.getAttribute('data-figma-text')) {
            return el.getAttribute('data-figma-text');
        }
        if (el.getAttribute('data-figma-spec')) {
            return el.getAttribute('data-figma-spec');
        }
        const cls = [ ...el.classList ].find((c) => c.startsWith('k-') && !/^k-(hover|focus|active|disabled|selected)$/.test(c));
        return cls ? cls.replace(/^k-/, '') : el.tagName.toLowerCase();
    }

    function singleLineOffset(el, rect) {
        const range = document.createRange();
        range.selectNodeContents(el);
        const lines = range.getClientRects();
        const [ first ] = lines;
        if (!first) {
            return null;
        }
        if (lines.length === 1 || el.hasAttribute('data-fk-single-line-control')
            || [ ...lines ].every((line) => line.top === first.top && line.bottom === first.bottom)) {
            const bounds = range.getBoundingClientRect();
            return { x: bounds.left - rect.left, y: bounds.top - rect.top, width: bounds.width, height: bounds.height };
        }
        // A single vertical line can have multiple glyph runs, for example Inter's digits and percent sign.
        if (getComputedStyle(el).writingMode.startsWith('vertical-')
            && [ ...lines ].every((line) => line.left === first.left && line.right === first.right)) {
            const bounds = range.getBoundingClientRect();
            return { x: bounds.left - rect.left, y: bounds.top - rect.top };
        }
        return null;
    }

    function inlineEllipsisWidth(el, left, width, measure) {
        for (let parent = el.parentElement; parent; parent = parent.parentElement) {
            const cs = getComputedStyle(parent);
            if (cs.display === 'inline' || cs.display === 'contents') {
                continue;
            }
            if (cs.whiteSpace === 'nowrap' && cs.textOverflow === 'ellipsis' && [ 'hidden', 'clip' ].includes(cs.overflowX)) {
                const available = measure(parent).right - px(cs.borderRightWidth) - px(cs.paddingRight) - left;
                if (available > 0 && width > available + 0.1) {
                    return round(available, 2);
                }
            }
            break;
        }
        return null;
    }

    function capturePresentationBoxes(root) {
        const boxes = new Map();
        const visit = (el) => {
            const rect = el.getBoundingClientRect();
            const specimen = el.hasAttribute('data-figma-component');
            const textOffset = !specimen && !el.children.length && el.textContent.trim() ? singleLineOffset(el, rect) : null;
            boxes.set(el.getAttribute('data-fk-id'), { rect, textOffset });
            if (specimen && el.hasAttribute('data-figma-component-part')) {
                el.querySelectorAll(el.getAttribute('data-figma-component-part')).forEach(visit);
            } else if (!specimen && el.tagName.toLowerCase() !== 'svg') {
                [ ...el.children ].forEach(visit);
            }
        };
        visit(root);
        return boxes;
    }

    function sceneBox(el) {
        return presentationBoxes.get(el.getAttribute('data-fk-id'));
    }

    function sceneRect(el) {
        const saved = sceneBox(el);
        if (saved) {
            return saved.rect;
        }
        // Synthetic workaround layers keep their local positions under the authored ancestor.
        const box = rectOf(el);
        for (let ancestor = el.parentElement; ancestor; ancestor = ancestor.parentElement) {
            const original = sceneBox(ancestor);
            if (original) {
                const current = rectOf(ancestor);
                return DOMRect.fromRect({
                    x: box.left + original.rect.left - current.left,
                    y: box.top + original.rect.top - current.top,
                    width: box.width,
                    height: box.height,
                });
            }
        }
        return box;
    }

    function presentationPlacements(root) {
        const specimens = new Map();
        root.querySelectorAll('[data-figma-component]').forEach((el) => {
            const name = el.getAttribute('data-figma-component');
            if (!specimens.has(name)) {
                specimens.set(name, []);
            }
            specimens.get(name).push(el);
        });
        const placements = new Map();
        const displaced = new Set();
        for (const [ name, elements ] of specimens) {
            const [ first ] = elements;
            const set = first.closest(`[data-figma-set="${CSS.escape(name)}"]`);
            const declared = set && root.contains(set) && elements.every((el) => set.contains(el));
            let host = declared ? set : first;
            // Figma variants must share a parent. Put loose variants in one set at their common scene ancestor.
            for (const el of elements) {
                while (!host.contains(el)) {
                    host = host.parentElement;
                }
            }
            while (host.hasAttribute('data-figma-unwrap') || getComputedStyle(host).display === 'contents') {
                host = host.parentElement;
            }
            for (const el of elements.filter((element) => element !== host)) {
                for (let part = el.parentElement; part !== host; part = part.parentElement) {
                    displaced.add(part);
                }
            }
            const boxes = elements.map(sceneRect);
            const bounds = declared ? sceneRect(set) : {
                left: Math.min(...boxes.map((box) => box.left)),
                top: Math.min(...boxes.map((box) => box.top)),
                right: Math.max(...boxes.map((box) => box.right)),
                bottom: Math.max(...boxes.map((box) => box.bottom)),
            };
            const variants = elements.map((el, index) => ({
                variant: rootVariant(el),
                x: round(boxes[index].left - bounds.left, 2),
                y: round(boxes[index].top - bounds.top, 2),
            }));
            if (!placements.has(host)) {
                placements.set(host, []);
            }
            const aboveContext = elements.every((el) => el.hasAttribute('data-fk-component-part'));
            placements.get(host).push({ name, bounds, variants, aboveContext });
        }
        return { placements, displaced };
    }

    function placeSet({ name, bounds, variants }, origin) {
        return {
            type: 'SET',
            name,
            x: round(bounds.left - origin.left, 2),
            y: round(bounds.top - origin.top, 2),
            width: round(bounds.right - bounds.left, 2),
            height: round(bounds.bottom - bounds.top, 2),
            variants,
        };
    }

    function buildNode(ctx, el, parentRect, parent = null) {
        const cs = getComputedStyle(el);
        if (cs.display === 'none') {
            return null;
        }
        const placements = ctx.presentation?.placements.get(el) || [];
        if (ctx.presentation && el.hasAttribute('data-figma-component')) {
            return placements.length ? placeSet(placements[0], parentRect) : null;
        }
        const rect = ctx.presentation ? sceneRect(el) : rectOf(el);
        const id = el.getAttribute('data-fk-id');
        const decl = { ...(ctx.declared[id] || synthDeclared[id] || {}), ...declaredOverrides[id] };
        const r = reader(ctx, decl);
        const rotation = ctx.rotations?.get(el);
        const common = {
            name: ctx.presentation && el.hasAttribute('data-figma-page-header') ? 'Header' : nodeName(el),
            x: round(rect.left - parentRect.left, 2),
            y: round(rect.top - parentRect.top, 2),
            width: round(rect.width, 2),
            height: round(rect.height, 2),
            ...(rotation ? { rotation } : {}),
            visible: cs.visibility !== 'hidden' && !el.hasAttribute('data-figma-hidden'),
            baseVisible: el.hasAttribute('data-figma-base-visible'),
            opacity: px(cs.opacity),
            ...(decl.opacity?.token ? { layerOpacity: r.number('opacity', cs.opacity, false) } : {}),
            absolute: cs.position === 'absolute' || cs.position === 'fixed',
            textProperty: el.getAttribute('data-figma-text') || null,
            boolProperty: el.getAttribute('data-figma-bool') || null,
            constraints: el.getAttribute('data-fk-constraints') || null,
            instanceOf: ctx.presentation ? null : instanceRef(el),
            ...(!ctx.presentation && el.hasAttribute('data-figma-spec-reuse') && !el.hasAttribute('data-figma-component')
                ? { specRef: specIdentity(el) }
                : {}),
            defines: el.hasAttribute('data-figma-define'),
            definePage: el.getAttribute('data-figma-define-page') || null,
            ...(el.hasAttribute('data-fk-outside-outline') ? { outsideOutline: true } : {}),
            swapProperty: el.getAttribute('data-figma-swap') || null,
            slotProperty: el.getAttribute('data-figma-slot') || null,
            exposed: el.hasAttribute('data-figma-expose'),
            sizing: ctx.measured ? { horizontal: 'FIXED', vertical: 'FIXED' } : sizingOf(r, el, cs, parent),
        };
        if (cs.opacity !== '1' && !decl.opacity) {
            r.raw('opacity', cs.opacity);
        }

        if (el.tagName.toLowerCase() === 'svg') {
            const geometry = workaroundGeometry({ el, rect, common });
            const svg = svgNode({ ctx, r }, el, cs, {
                width: geometry.width ?? rect.width,
                height: geometry.height ?? rect.height,
            });
            return { ...common, ...svg, ...(ctx.presentation ? { color: null } : {}), ...geometry };
        }
        if (el.tagName.toLowerCase() === 'img') {
            return { ...common, ...imageNode(r, el, cs, rect), ...(ctx.measured ? { layout: { mode: 'NONE' } } : {}), children: [] };
        }
        const isTextLeaf = el.children.length === 0 && el.textContent.trim() !== '';
        const saved = ctx.presentation && sceneBox(el);
        const offset = isTextLeaf && ctx.measured && (saved ? saved.textOffset : singleLineOffset(el, rectOf(el)));
        const text = (bounds, content) => {
            const props = { ...bounds, ...textNode(r, el, cs, content) };
            if (offset) {
                // Font metrics may differ slightly in Figma. Give single-line text room to hug without rewrapping.
                props.sizing = { horizontal: 'HUG', vertical: 'HUG' };
                const origin = content === rect ? bounds : { x: 0, y: 0 };
                const textOffset = { x: round(origin.x + offset.x, 2), y: round(origin.y + offset.y, 2) };
                const geometry = workaroundGeometry({ el, cs, rect: content, common: props, textOffset });
                Object.assign(props, { x: textOffset.x }, geometry);
            } else if (ctx.measured && cs.whiteSpace === 'pre') {
                // Native line breaks are authored; don't let a fallback font introduce soft wraps.
                props.sizing = { horizontal: 'HUG', vertical: 'HUG' };
            }
            if (el.hasAttribute('data-fk-single-line-control')) {
                let horizontal = 'HUG';
                if (props.textTruncation === 'ENDING') {
                    horizontal = !ctx.measured && hasBox(cs) && common.sizing.horizontal !== 'HUG' ? 'FILL' : 'FIXED';
                }
                props.sizing = {
                    ...props.sizing,
                    horizontal,
                };
            }
            if (!ctx.presentation) {
                return props;
            }
            const anchor = el.closest('a[href]');
            const href = anchor?.getAttribute('href').trim();
            const hyperlink = href && !href.startsWith('#') && /^https?:/.test(anchor.href) ? anchor.href : null;
            return { ...props, hyperlink, textDecoration: hyperlink ? 'UNDERLINE' : props.textDecoration };
        };
        // A text-only master and its references need the same component wrapper in Figma.
        if (isTextLeaf && !hasBox(cs) && !common.instanceOf && !el.hasAttribute('data-figma-component')) {
            const label = text(common, rect);
            if (cs.display === 'inline' && cs.whiteSpace === 'nowrap' && Number.isFinite(offset?.width)) {
                const width = inlineEllipsisWidth(el, rect.left + offset.x, offset.width, ctx.presentation ? sceneRect : rectOf);
                if (width !== null) {
                    label.width = width;
                    label.sizing = { horizontal: 'FIXED', vertical: 'HUG' };
                    label.textTruncation = 'ENDING';
                }
            }
            return label;
        }
        const previewSet = ctx.presentation && el.hasAttribute('data-figma-set');
        const { surface, ...frameProps } = frameNode({ r, el, cs, rect, previewSet });
        const frame = { ...common, ...frameProps, children: surface ? [ surface ] : [] };
        if (ctx.measured) {
            frame.layout = { mode: 'NONE' };
            frame.clip ||= [ 'auto', 'scroll' ].some((value) => [ cs.overflowX, cs.overflowY ].includes(value));
        }
        if (cs.backgroundImage !== 'none') {
            for (const w of workarounds) {
                const layer = w.backgroundImage?.({ r, el, cs, frame }, apiOf(w));
                if (layer) {
                    frame.children.push(layer);
                    break;
                }
            }
        }
        frame.children.push(...placements.filter((placement) => !placement.aboveContext).map((placement) => placeSet(placement, rect)));
        if (cs.boxShadow !== 'none') {
            r.raw('box-shadow', cs.boxShadow);
        }
        if (isTextLeaf) {
            // The text is the content box. A block box (no auto layout) gets one, so its padding still applies.
            const content = {
                x: px(cs.borderLeftWidth) + px(cs.paddingLeft),
                y: px(cs.borderTopWidth) + px(cs.paddingTop),
                width: round(rect.width - px(cs.borderLeftWidth) - px(cs.paddingLeft) - px(cs.paddingRight) - px(cs.borderRightWidth), 2),
                height: round(rect.height - px(cs.borderTopWidth) - px(cs.paddingTop) - px(cs.paddingBottom) - px(cs.borderBottomWidth), 2),
            };
            const ellipsis = Number.isFinite(offset?.width) && frame.clip && cs.whiteSpace === 'nowrap' && cs.textOverflow === 'ellipsis';
            const truncated = ellipsis && offset.x + offset.width > content.x + content.width + 0.1;
            if (ellipsis && !truncated) {
                // This line was not truncated in CSS; don't crop slightly wider Figma glyphs.
                frame.clip = false;
            }
            if (!ctx.measured && frame.layout.mode === 'NONE' && (content.x || content.y)) {
                const align = { center: 'CENTER', right: 'MAX', end: 'MAX' }[cs.textAlign] || 'MIN';
                frame.layout = { mode: 'VERTICAL', wrap: false, gap: { value: 0, token: null }, primaryAlign: 'MIN', counterAlign: align };
            }
            const label = text({
                ...common, ...content, rotation: undefined, boolProperty: null, instanceOf: null, specRef: undefined, exposed: false, name: 'text',
                sizing: ctx.measured ? common.sizing : { horizontal: frame.clip ? 'FIXED' : 'HUG', vertical: 'HUG' },
            }, content);
            const centered = /^(inline-)?flex$/.test(cs.display)
                && (cs.flexDirection.startsWith('row') ? cs.alignItems : cs.justifyContent) === 'center';
            if (ctx.measured && centered && Number.isFinite(offset?.height)) {
                label.y = round(offset.y + (offset.height - label.lineHeight) / 2, 2);
                if (!truncated && label.textAlign === 'CENTER') {
                    label.x = content.x;
                    label.sizing.horizontal = 'FIXED';
                }
            }
            if (truncated) {
                label.x = content.x;
                label.sizing = { horizontal: 'FIXED', vertical: 'HUG' };
                label.textTruncation = 'ENDING';
            }
            frame.children.push(label);
            frame.textProperty = null;
        } else {
            buildChildren(ctx, el, { rect, parent: { cs, sizing: common.sizing } }, frame.children);
        }
        // A component part is drawn inside its specimen in CSS, but its shared set must be a sibling.
        // Place it above the context frames so their backgrounds cannot cover the exported parts.
        frame.children.push(...placements.filter((placement) => placement.aboveContext).map((placement) => placeSet(placement, rect)));
        workarounds.forEach((w) => w.layers?.({ el, cs, frame, measured: ctx.measured, presentation: ctx.presentation }, apiOf(w)));
        return frame;
    }

    /**
     * `data-figma-instance` (+ `-variant`): an instance of a set some template defines, or
     * `data-figma-define="Name"`: the element becomes a component defined by its first occurrence.
     * A fresh kit has nothing outside itself to point at (D19), so external and library references fail.
     */
    function instanceRef(el) {
        if (el.hasAttribute('data-figma-define')) {
            return { set: el.getAttribute('data-figma-define'), variant: [] };
        }
        if (!el.hasAttribute('data-figma-instance')) {
            return null;
        }
        const set = el.getAttribute('data-figma-instance');
        if (el.hasAttribute('data-figma-instance-external') || el.hasAttribute('data-figma-instance-key')) {
            throw new Error(`"${set}": external and library instances are gone (D19); a template must define the set.`);
        }
        return { set, variant: parseVariant(el.getAttribute('data-figma-instance-variant')) };
    }

    function specIdentity(el) {
        const set = el.getAttribute('data-figma-spec');
        if (!set) {
            return null;
        }
        const parentName = el.getAttribute('data-figma-spec-parent');
        let parent = null;
        if (parentName) {
            parent = el.parentElement?.closest(`[data-figma-spec="${CSS.escape(parentName)}"]`);
            if (!parent?.hasAttribute('data-figma-spec-variant')) {
                return null;
            }
        }
        const variant = new Map([
            ...parseVariant(parent?.getAttribute('data-figma-spec-variant')),
            ...parseVariant(el.getAttribute('data-figma-spec-variant')),
        ]);
        return { set, variant: [ ...variant ] };
    }

    function rootVariant(root) {
        const authored = root.getAttribute('data-figma-variant');
        if (authored !== null) {
            return parseVariant(authored);
        }
        const ref = specIdentity(root);
        return ref?.set === root.getAttribute('data-figma-component') ? ref.variant : [];
    }

    function parseVariant(value) {
        return (value || '').split(',').map((pair) => pair.split('=').map((s) => s.trim())).filter((p) => p.length === 2 && p[0]);
    }

    /**
     * Figma leaves hidden layers out of auto layout; CSS still lays them out. Boxes are measured twice: with
     * everything shown (a hidden layer keeps its own size) and with `data-figma-hidden` layers taken out of the
     * flow (everything else gets the size and position Figma gives it).
     */
    let rectOf = (el) => el.getBoundingClientRect();

    function measure() {
        const all = [ ...new Set([
            ...document.querySelectorAll('[data-figma-component], [data-figma-component] *'),
            ...(presentationRoot ? [ presentationRoot, ...presentationRoot.querySelectorAll('*') ] : []),
        ]) ];
        const shown = new Map(all.map((el) => [ el, el.getBoundingClientRect() ]));
        const hidden = [ ...document.querySelectorAll('[data-figma-component] [data-figma-hidden]') ]
            .filter((el) => getComputedStyle(el).display !== 'none');
        const saved = hidden.map((el) => [ el.style.getPropertyValue('display'), el.style.getPropertyPriority('display') ]);
        hidden.forEach((el) => el.style.setProperty('display', 'none', 'important'));
        const laidOut = new Map(all.filter((el) => getComputedStyle(el).display !== 'none' && !el.closest('[data-figma-hidden]'))
            .map((el) => [ el, el.getBoundingClientRect() ]));
        hidden.forEach((el, i) => (saved[i][0] ? el.style.setProperty('display', saved[i][0], saved[i][1]) : el.style.removeProperty('display')));
        rectOf = (el) => laidOut.get(el) || shown.get(el) || el.getBoundingClientRect();
    }

    function extract(declared, { measured = false } = {}) {
        const ctx = createContext(declared);
        ctx.measured = measured;
        const sets = new Map();
        const restore = [];
        document.documentElement.setAttribute('data-fk-measure-hidden', '');
        try {
            if (measured) {
                ctx.rotations = new WeakMap();
                const measuring = workarounds.filter((w) => w.measure);
                document.querySelectorAll('[data-figma-component] *').forEach((el) => {
                    measuring.forEach((w) => {
                        const cleanup = w.measure(el, ctx.rotations, apiOf(w));
                        if (cleanup) {
                            restore.push(cleanup);
                        }
                    });
                });
            }
            measure();
            document.querySelectorAll('[data-figma-component]').forEach((root) => {
                const name = root.getAttribute('data-figma-component');
                const variant = rootVariant(root);
                ctx.variant = variant.map((p) => p.join('=')).join(', ');
                const rect = rectOf(root);
                const node = buildNode(ctx, root, rect);
                node.x = 0;
                node.y = 0;
                if (!sets.has(name)) {
                    sets.set(name, { name, variants: [] });
                }
                sets.get(name).variants.push({
                    variant,
                    node,
                    ...(root.hasAttribute('data-figma-instance-add-state-layers') ? { addsInstanceLayers: true } : {}),
                });
            });
        } finally {
            restore.reverse().forEach((cleanup) => cleanup());
            delete ctx.rotations;
            document.documentElement.removeAttribute('data-fk-measure-hidden');
        }
        ctx.variant = '';
        const presentation = presentationRoot && buildNode({
            ...ctx, measured: true, presentation: presentationPlacements(presentationRoot),
        }, presentationRoot, sceneRect(presentationRoot));
        return {
            componentSets: [ ...sets.values() ],
            presentation,
            variables: [ ...ctx.variables.values() ],
            raw: ctx.raw,
            rewrites,
        };
    }
    // #endregion

    window.__fk = { prepare, normalize, loadPaints, extract };
})();
