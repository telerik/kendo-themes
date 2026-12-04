/**
 * Resolves the *declared* (authored) value of CSS properties from CDP
 * `CSS.getMatchedStylesForNode` output, so token references such as
 * `var(--kendo-spacing-2)` survive instead of being flattened to computed px.
 */

const INHERITED = new Set([ 'color', 'fill', 'stroke', 'font-size', 'line-height', 'font-family', 'font-weight', 'letter-spacing', 'stroke-width' ]);
const OUTLINE_STYLES = new Set([ 'none', 'hidden', 'dotted', 'dashed', 'solid', 'double', 'groove', 'ridge', 'inset', 'outset', 'auto' ]);

/** Split a value on top-level whitespace (ignores whitespace inside parentheses). */
export function splitTopLevel(value, separator = /\s/) {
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
            if (current) {
                parts.push(current);
            }
            current = '';
        } else {
            current += ch;
        }
    }
    if (current) {
        parts.push(current);
    }
    return parts;
}

const BOX_INDEX = [ [ 0, 0, 0, 0 ], [ 0, 1, 0, 1 ], [ 0, 1, 2, 1 ], [ 0, 1, 2, 3 ] ];
const box = (i) => (parts) => parts[BOX_INDEX[Math.min(parts.length, 4) - 1][i]];
const pair = (i) => (parts) => parts[parts.length === 1 ? 0 : i];
const whole = (parts) => parts.join(' ');
const lastPart = (parts) => parts[parts.length - 1];
const outlineColor = (parts) => parts.filter((p) => !OUTLINE_STYLES.has(p) && !/^-?[\d.]+[a-z]*$/.test(p) && !/width|offset/.test(p)).pop();
const outlineWidth = (parts) => parts.find((p) => /^-?[\d.]+[a-z]*$/.test(p) || /width/.test(p));

// `flex: <grow> [<shrink>] [<basis>]`: a missing basis is 0%, a lone `auto`/`none`/`initial` keyword leaves it to the width.
const flexBasis = (parts) => {
    if (parts.length === 1 && /^(auto|none|initial|inherit|unset)$/.test(parts[0])) {
        return undefined;
    }
    return parts.length > 2 || (parts.length === 2 && !/^-?[\d.]+$/.test(parts[1])) ? parts[parts.length - 1] : '0%';
};

const sides = [ 'top', 'right', 'bottom', 'left' ];
const logical = { top: [ 'block', 0, 'block-start' ], right: [ 'inline', 1, 'inline-end' ], bottom: [ 'block', 1, 'block-end' ], left: [ 'inline', 0, 'inline-start' ] };

function boxAliases(prefix, suffix = '') {
    const out = {};
    sides.forEach((side, i) => {
        const [ axis, idx, edge ] = logical[side];
        out[`${prefix}-${side}${suffix}`] = [
            [ `${prefix}${suffix}`, box(i) ],
            [ `${prefix}-${axis}${suffix}`, pair(idx) ],
            [ `${prefix}-${edge}${suffix}`, whole ],
            [ `${prefix}-${side}${suffix}`, whole ],
        ];
    });
    return out;
}

const corners = [
    [ 'top-left', 'start-start' ],
    [ 'top-right', 'start-end' ],
    [ 'bottom-right', 'end-end' ],
    [ 'bottom-left', 'end-start' ],
];

function radiusAliases() {
    const out = {};
    corners.forEach(([ physical, logicalName ], i) => {
        out[`border-${physical}-radius`] = [
            [ 'border-radius', (parts) => box(i)(splitTopLevel(parts.join(' ').split('/')[0])) ],
            [ `border-${logicalName}-radius`, whole ],
            [ `border-${physical}-radius`, whole ],
        ];
    });
    return out;
}

const simple = (name) => [ [ name, whole ] ];

export const ALIASES = {
    ...boxAliases('padding'),
    ...boxAliases('margin'),
    ...boxAliases('border', '-color'),
    ...boxAliases('border', '-width'),
    ...radiusAliases(),
    'row-gap': [ [ 'gap', pair(0) ], [ 'row-gap', whole ] ],
    'column-gap': [ [ 'gap', pair(1) ], [ 'column-gap', whole ] ],
    'background-color': [ [ 'background', lastPart ], [ 'background-color', whole ] ],
    'background-image': [ [ 'background', (parts) => parts.find((part) => part.startsWith('linear-gradient(')) || 'none' ], [ 'background-image', whole ] ],
    'outline-color': [ [ 'outline', outlineColor ], [ 'outline-color', whole ] ],
    'outline-width': [ [ 'outline', outlineWidth ], [ 'outline-width', whole ] ],
    'outline-offset': simple('outline-offset'),
    'color': simple('color'),
    'fill': simple('fill'),
    'stroke': simple('stroke'),
    'font-size': simple('font-size'),
    'line-height': simple('line-height'),
    'font-weight': simple('font-weight'),
    'font-family': simple('font-family'),
    'letter-spacing': simple('letter-spacing'),
    'flex-basis': [ [ 'flex', flexBasis ], [ 'flex-basis', whole ] ],
    'opacity': simple('opacity'),
    'stroke-width': simple('stroke-width'),
    'box-shadow': simple('box-shadow'),
    'width': [ [ 'inline-size', whole ], [ 'width', whole ] ],
    'height': [ [ 'block-size', whole ], [ 'height', whole ] ],
};

function styleDecls(style) {
    if (!style) {
        return [];
    }
    return style.cssProperties.filter((p) => p.value && !p.disabled && p.parsedOk !== false);
}

function ruleDecls(entry) {
    const list = [];
    if (entry.attributesStyle) {
        list.push(...styleDecls(entry.attributesStyle));
    }
    for (const match of entry.matchedCSSRules || []) {
        list.push(...styleDecls(match.rule.style));
        if (match.rule.origin === 'user-agent') {
            // The UA's `font: -webkit-small-control` on form controls comes through as empty longhands. They still
            // stop inheritance (a <button> doesn't inherit the page font), so they count as a raw value.
            list.push(...match.rule.style.cssProperties.filter((p) => !p.value && !p.disabled).map((p) => ({ ...p, value: 'user-agent' })));
        }
    }
    list.push(...styleDecls(entry.inlineStyle));
    return list;
}

function pick(decls, prop) {
    let normal = null;
    let important = null;
    for (const decl of decls) {
        const alias = ALIASES[prop].find(([ name ]) => name === decl.name);
        if (alias) {
            const value = alias[1](splitTopLevel(decl.value.replace(/\s*!important\s*$/, '')));
            if (value !== undefined) {
                if (decl.important) {
                    important = value;
                } else {
                    normal = value;
                }
            }
        }
    }
    return important ?? normal;
}

/** Returns the css custom property name if the value is exactly one `var(...)`. */
export function tokenOf(value) {
    if (!value || !value.startsWith('var(')) {
        return null;
    }
    let depth = 0;
    for (let i = 3; i < value.length; i++) {
        if (value[i] === '(') {
            depth++;
        } else if (value[i] === ')') {
            depth--;
            if (depth === 0) {
                if (i !== value.length - 1) {
                    return null;
                }
                break;
            }
        }
    }
    const match = /^var\(\s*(--[A-Za-z0-9_\\.-]+)/.exec(value);
    return match ? match[1].replace(/\\/g, '') : null;
}

/** Map of property -> { value, token } for one element. */
/**
 * `color-mix(in srgb, var(--x) N%, transparent)` (either order) → `{ token: '--x', alpha: N / 100 }`.
 * Exact in Figma: bind the paint to `--x` and set the paint opacity to N%.
 */
export function mixOf(value) {
    const match = /^color-mix\(\s*in srgb\s*,\s*(.+)\)$/.exec(value || '');
    if (!match) {
        return null;
    }
    const parts = splitTopLevel(match[1], /,/);
    if (parts.length !== 2) {
        return null;
    }
    const [ colorPart, other ] = parts[0].trim() === 'transparent' ? [ parts[1], parts[0] ] : parts;
    if (other.trim() !== 'transparent') {
        return null;
    }
    const color = /^(var\(.+\))\s+([\d.]+)%$/.exec(colorPart.trim());
    const token = color && tokenOf(color[1]);
    return token ? { token, alpha: Number(color[2]) / 100 } : null;
}

export function resolveDeclared(matched) {
    const own = ruleDecls(matched);
    const inherited = (matched.inherited || []).map(ruleDecls);
    const levels = [ own, ...inherited ];
    const paintLevels = {};
    const out = {};
    for (const prop of Object.keys(ALIASES)) {
        let value = pick(own, prop);
        let levelIndex = 0;
        if (INHERITED.has(prop) && (value == null || value === 'inherit')) {
            value = null;
            for (let i = 0; i < inherited.length; i++) {
                const v = pick(inherited[i], prop);
                if (v != null && v !== 'inherit') {
                    value = v;
                    levelIndex = i + 1;
                    break;
                }
            }
        }
        if (value != null) {
            paintLevels[prop] = levelIndex;
            const mix = mixOf(value);
            out[prop] = { value, token: tokenOf(value) || (mix && mix.token), alpha: mix ? mix.alpha : null };
            if (prop === 'background-image' && value.startsWith('linear-gradient(')) {
                const stops = splitTopLevel(value.slice('linear-gradient('.length, -1), /,/).map((part) => part.trim());
                if (stops.length === 3 && /^to (left|right|top|bottom)$/.test(stops[0])) {
                    out[prop].gradientStops = stops.slice(1).map((value) => {
                        const mix = mixOf(value);
                        return { value, token: tokenOf(value) || mix?.token || null, alpha: mix?.alpha ?? null };
                    });
                    if ([ 'to left', 'to top' ].includes(stops[0])) {
                        out[prop].gradientStops.reverse();
                    }
                }
                const stripe = /^(.*) 25%$/.exec(stops[1] || '')?.[1];
                if (stripe && stops[4] === `${stripe} 50%` && stops[5] === `${stripe} 75%`) {
                    const tint = mixOf(stripe);
                    out[prop].stripeColor = { value: stripe, token: tokenOf(stripe) || tint?.token || null, alpha: tint?.alpha ?? null };
                }
            }
        }
    }
    // Follow declared SVG paint aliases to a global color token or currentColor.
    for (const prop of [ 'fill', 'stroke' ]) {
        const entry = out[prop];
        const seen = new Set();
        let start = paintLevels[prop];
        while (entry?.token && !entry.token.startsWith('--kendo-color-') && !seen.has(entry.token)) {
            seen.add(entry.token);
            let value;
            for (let i = start; i < levels.length; i++) {
                const declarations = levels[i].filter((d) => d.name === entry.token);
                if (declarations.length) {
                    value = declarations.filter((d) => d.important).at(-1)?.value ?? declarations.at(-1).value;
                    value = value.replace(/\s*!important\s*$/, '').trim();
                    if (value === 'inherit' || value === 'unset') {
                        continue;
                    }
                    start = i;
                    break;
                }
            }
            if (entry.alpha === null && /^currentcolor$/i.test(value || '')) {
                entry.currentColor = true;
                entry.token = null;
                break;
            }
            const alias = /^var\(\s*(--[A-Za-z0-9_\\.-]+)\s*\)$/.exec(value || '')?.[1].replace(/\\/g, '');
            if (!alias) {
                break;
            }
            entry.token = alias;
        }
    }
    return out;
}

/** Read authored declarations for elements and generated content before normalization changes the DOM. */
export async function collectDeclared(page) {
    const cdp = await page.context().newCDPSession(page);
    try {
        await cdp.send('DOM.enable');
        await cdp.send('CSS.enable');
        const { root } = await cdp.send('DOM.getDocument', { depth: 0 });
        const { nodeIds } = await cdp.send('DOM.querySelectorAll', { nodeId: root.nodeId, selector: '[data-fk-id]' });
        const declared = {};
        const batchSize = 16;
        for (let i = 0; i < nodeIds.length; i += batchSize) {
            const batch = await Promise.all(nodeIds.slice(i, i + batchSize).map((nodeId) => Promise.all([
                cdp.send('DOM.getAttributes', { nodeId }),
                cdp.send('CSS.getMatchedStylesForNode', { nodeId }),
            ])));
            for (const [ { attributes }, matched ] of batch) {
                const id = attributes[attributes.indexOf('data-fk-id') + 1];
                declared[id] = resolveDeclared(matched);
                for (const pseudo of matched.pseudoElements || []) {
                    if ([ 'before', 'after' ].includes(pseudo.pseudoType)) {
                        declared[`${id}::${pseudo.pseudoType}`] = resolveDeclared({
                            matchedCSSRules: pseudo.matches,
                            inherited: [ matched, ...(matched.inherited || []) ],
                        });
                    }
                }
            }
        }
        return declared;
    } finally {
        await cdp.detach();
    }
}
