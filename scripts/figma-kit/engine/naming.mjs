/**
 * Code-first naming (D19): a theme token's Figma variable or style name is derived from the CSS
 * custom property alone, never looked up in an existing kit.
 *
 *   --kendo-color-primary-hover  → color/primary-hover
 *   --kendo-spacing-1.5          → spacing/1_5         (Figma rejects `.` in variable names)
 *   --kendo-font-size            → font-size/default
 *   --kendo-elevation-2          → elevation/2         (effect style)
 *
 * The CSS var itself is kept as the variable's WEB code syntax.
 */

/** Token families, in match order (longest prefix first where they overlap). */
const FAMILIES = {
    'color': { type: 'COLOR', scopes: [ 'ALL_FILLS', 'STROKE_COLOR', 'EFFECT_COLOR' ] },
    'spacing': { type: 'FLOAT', scopes: [ 'GAP', 'WIDTH_HEIGHT' ] },
    'border-radius': { type: 'FLOAT', scopes: [ 'CORNER_RADIUS' ] },
    'border-width': { type: 'FLOAT', scopes: [ 'STROKE_FLOAT' ] },
    'font-family': { type: 'STRING', scopes: [ 'FONT_FAMILY' ] },
    'font-weight': { type: 'FLOAT', scopes: [ 'FONT_WEIGHT' ] },
    'font-size': { type: 'FLOAT', scopes: [ 'FONT_SIZE' ] },
    'line-height': { type: 'FLOAT', scopes: [] },
    'letter-spacing': { type: 'FLOAT', scopes: [ 'LETTER_SPACING' ] },
    'icon-size': { type: 'FLOAT', scopes: [ 'WIDTH_HEIGHT' ] },
    'icon-stroke-width': { type: 'FLOAT', scopes: [ 'STROKE_FLOAT' ] },
    'disabled-opacity': { type: 'FLOAT', scopes: [ 'OPACITY' ] },
    'translucency': { type: 'FLOAT', scopes: [ 'OPACITY' ] },
};

/** The family a token belongs to, or null when it isn't a variable (motion, z-index, shadows…). */
export function familyOf(token) {
    const bare = token.replace(/^--kendo-/, '');
    return Object.keys(FAMILIES).find((f) => bare === f || bare.startsWith(`${f}-`)) || null;
}

const leafOf = (token, family) => {
    const rest = token.replace(/^--kendo-/, '').slice(family.length + 1);
    return (rest || 'default').replace(/\\?\./g, '_');
};

/** `{ name, type, scopes }` for a token that becomes a variable, or null. */
export function variableOf(token) {
    const family = familyOf(token);
    if (!family) {
        return null;
    }
    return { name: `${family}/${leafOf(token, family)}`, ...FAMILIES[family] };
}

export const variableName = (token) => (variableOf(token) || {}).name || null;

/** `--kendo-elevation-2` → `elevation/2`. */
export const effectStyleName = (token) => {
    const m = /^--kendo-elevation-(\d+)$/.exec(token);
    return m ? `elevation/${m[1]}` : null;
};

/** The single collection all variables live in; its one mode is the theme (swatches come later, Q2). */
export const COLLECTION = 'Kendo';
export const modeName = (theme) => theme[0].toUpperCase() + theme.slice(1);
