#!/usr/bin/env node
/* eslint-disable no-console */
/**
 * The kit library, code first (D19): every global `--kendo-*` token on `:root` becomes a Figma
 * variable, every `--kendo-elevation-N` an effect style. Nothing is read from an existing kit.
 *
 * Usage: node experiments/figma-kit/scripts/tokens.mjs [--theme meridian]
 *
 * - Values are resolved by the browser, so derived tokens (`oklch(from var(--x) …)`, `color-mix()`,
 *   `calc()`) come out exactly as the components render them.
 * - A token declared as a plain `var(--y)` stays an alias (Figma can express that).
 * - Names follow `naming.mjs` (`--kendo-color-primary` → `color/primary`), with the CSS var as code syntax.
 * - One collection, one mode: the theme's `dist/all.css` (swatches come later, Q2).
 * - The translucency knob (D16) is the one derived variable: `translucency/opacity` = 100 − `--kendo-translucency-base`.
 *
 * Output: `out/library.<theme>.json` (inlined into the plugin by `run.mjs`) and `out/library.<theme>.report.md`.
 * `run.mjs` also calls `buildLibrary()` directly, so running this on its own is only needed for the report.
 */
import { chromium } from 'playwright';
import { writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { parseArgs } from 'node:util';
import { variableOf, effectStyleName, COLLECTION, modeName } from './naming.mjs';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO = resolve(ROOT, '../..');
const OUT = resolve(ROOT, 'out');

/** Tokens that don't become variables although their family does. */
const SKIPPED = {
    '--kendo-translucency-base': 'scale input: projected as the `translucency/opacity` knob (D16)',
};

/** How the browser resolves a token's value: by the CSS property that accepts it. */
function kindOf(token) {
    const variable = !SKIPPED[token] && variableOf(token);
    if (!variable) {
        return null;
    }
    if (variable.type === 'COLOR') {
        return 'color';
    }
    if (variable.scopes.includes('OPACITY')) {
        return 'opacity';
    }
    if (variable.scopes.includes('STROKE_FLOAT')) {
        return 'stroke';
    }
    if (/font-family/.test(token)) {
        return 'family';
    }
    if (/font-weight/.test(token)) {
        return 'weight';
    }
    if (/line-height/.test(token)) {
        return 'ratio';
    }
    return 'length';
}

/** In-page: every `--kendo-*` declared on `:root`, its declared text and its resolved value. */
function resolveTokens(kinds) {
    const declared = new Map();
    const walk = (rules) => [ ...rules ].forEach((rule) => {
        if (rule.selectorText && rule.selectorText.split(',').some((s) => s.trim() === ':root')) {
            [ ...rule.style ].filter((p) => p.startsWith('--kendo-')).forEach((p) => declared.set(p, rule.style.getPropertyValue(p).trim()));
        } else if (rule.cssRules) {
            walk(rule.cssRules);
        }
    });
    [ ...document.styleSheets ].forEach((sheet) => walk(sheet.cssRules));

    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden;font-size:100px';
    document.body.appendChild(probe);
    const read = (prop, css) => {
        probe.style[prop] = '';
        probe.style[prop] = css;
        return getComputedStyle(probe)[prop];
    };
    const color = (css) => {
        const c = read('color', `color-mix(in srgb, ${css} 100%, transparent)`);
        const m = /color\(srgb ([-\d.e]+) ([-\d.e]+) ([-\d.e]+)(?: \/ ([-\d.e]+))?\)/.exec(c)
            || /rgba?\(([\d.]+),? ([\d.]+),? ([\d.]+)(?:[,/] ?([\d.]+))?\)/.exec(c);
        if (!m) {
            return null;
        }
        const scale = c.startsWith('color(') ? 1 : 255;
        const channel = (n) => Math.round(Math.min(1, Math.max(0, Number(n) / scale)) * 10000) / 10000;
        return { r: channel(m[1]), g: channel(m[2]), b: channel(m[3]), a: m[4] === undefined ? 1 : Number(m[4]) };
    };
    const px = (prop, css) => {
        const v = read(prop, css);
        return v === 'normal' ? 0 : parseFloat(v);
    };
    const resolvers = {
        color: (css) => color(css),
        length: (css) => px('width', css),
        ratio: (css) => Math.round((px('lineHeight', css) / 100) * 1000) / 1000,
        weight: (css) => Number(read('fontWeight', css)),
        family: (css) => read('fontFamily', css).split(',')[0].trim().replace(/^["']|["']$/g, ''),
        opacity: (css) => Number(read('opacity', css)) * 100,
        stroke: (css) => px('strokeWidth', css),
    };
    // Letter spacing reads through its own property ("normal" is 0).
    const lengthOf = (token, css) => (/letter-spacing/.test(token) ? px('letterSpacing', css) : resolvers.length(css));

    return [ ...declared ].map(([ token, text ]) => {
        const kind = kinds[token] || null;
        const alias = /^var\((--kendo-[\w\\.-]+)\s*(,[^)]*)?\)$/.exec(text);
        const css = `var(${CSS.escape(token)})`;
        let value = null;
        if (kind === 'length') {
            value = lengthOf(token, css);
        } else if (kind) {
            value = resolvers[kind](css);
        }
        return {
            token,
            kind,
            declared: text,
            alias: alias ? alias[1].replace(/\\/g, '') : null,
            computed: /\bfrom\b|color-mix|calc\(|clamp\(|min\(|max\(/.test(text),
            value,
        };
    });
}

/** In-page: elevation shadows as Figma effects, and the translucency scale input. */
function resolveStyles() {
    const probe = document.createElement('div');
    probe.style.cssText = 'position:absolute;visibility:hidden';
    document.body.appendChild(probe);
    const split = (css) => {
        const parts = [];
        let depth = 0;
        let current = '';
        [ ...css ].forEach((ch) => {
            depth += (ch === '(') - (ch === ')');
            if (ch === ',' && depth === 0) {
                parts.push(current.trim());
                current = '';
            } else {
                current += ch;
            }
        });
        return [ ...parts, current.trim() ].filter(Boolean);
    };
    const shadow = (css) => {
        const color = /^(rgba?\([^)]*\))/.exec(css);
        const [ x, y, blur, spread ] = (css.replace(color ? color[1] : '', '').match(/-?[\d.]+px/g) || []).map(parseFloat);
        const [ r, g, b, a = 1 ] = color[1].match(/[\d.]+/g).map(Number);
        const round = (n) => Math.round(n * 10000) / 10000;
        return { type: /inset/.test(css) ? 'INNER_SHADOW' : 'DROP_SHADOW', color: { r: round(r / 255), g: round(g / 255), b: round(b / 255), a }, offset: { x: x || 0, y: y || 0 }, radius: blur || 0, spread: spread || 0 };
    };
    const elevation = {};
    for (let n = 1; getComputedStyle(document.documentElement).getPropertyValue(`--kendo-elevation-${n}`).trim(); n++) {
        probe.style.boxShadow = `var(--kendo-elevation-${n})`;
        // Figma lists effects bottom-up: the reverse of CSS order, as the kit's styles do.
        elevation[`--kendo-elevation-${n}`] = split(getComputedStyle(probe).boxShadow).map(shadow).reverse();
    }
    // D16: the translucency knob is derived from this scale input.
    const translucency = { base: getComputedStyle(document.documentElement).getPropertyValue('--kendo-translucency-base').trim() };
    return { elevation, translucency };
}


const round = (n) => Math.round(n * 1000) / 1000;

const fmt = (v) => {
    if (v && typeof v === 'object' && 'r' in v) {
        const hex = [ v.r, v.g, v.b ].map((n) => Math.round(n * 255).toString(16).padStart(2, '0')).join('');
        return `#${hex}${(v.a ?? 1) < 1 ? ` / ${Math.round(v.a * 100)}%` : ''}`;
    }
    return v === null || v === undefined ? '—' : String(v);
};

/** Resolves the theme in the browser and returns the library the plugin creates. */
export async function buildLibrary(theme, css) {
    const themeCss = resolve(REPO, `packages/${theme}/dist/all.css`);
    if (css === undefined && !existsSync(themeCss)) {
        throw new Error(`${themeCss} is missing; run \`npm run sass\` first`);
    }
    const browser = await chromium.launch();
    let tokens;
    let styles;
    try {
        const page = await browser.newPage();
        await page.setContent('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>');
        await page.addStyleTag(css === undefined ? { path: themeCss } : { content: css });
        const names = await page.evaluate(() => {
            const out = new Set();
            const walk = (rules) => [ ...rules ].forEach((r) => (r.style ? [ ...r.style ].filter((p) => p.startsWith('--kendo-')).forEach((p) => out.add(p)) : r.cssRules && walk(r.cssRules)));
            [ ...document.styleSheets ].forEach((s) => walk(s.cssRules));
            return [ ...out ];
        });
        tokens = await page.evaluate(resolveTokens, Object.fromEntries(names.map((n) => [ n, kindOf(n) ])));
        styles = await page.evaluate(resolveStyles);
    } finally {
        await browser.close();
    }

    const variables = [];
    const skipped = [];
    tokens.sort((a, b) => a.token.localeCompare(b.token)).forEach((t) => {
        const variable = t.kind && variableOf(t.token);
        if (!variable || t.value === null || Number.isNaN(t.value)) {
            skipped.push({ token: t.token, declared: t.declared, reason: SKIPPED[t.token] || (effectStyleName(t.token) && `effect style \`${effectStyleName(t.token)}\``) || (t.kind ? 'value did not resolve' : 'not a variable family (motion, z-index, shadows…)') });
            return;
        }
        variables.push({
            name: variable.name,
            token: t.token,
            type: variable.type,
            scopes: variable.scopes,
            value: typeof t.value === 'number' ? round(t.value) : t.value,
            declared: t.declared,
            computed: t.computed,
            aliasOf: t.alias,
        });
    });
    // A plain `var(--y)` stays an alias when `--y` is a variable too.
    const byToken = new Map(variables.map((v) => [ v.token, v ]));
    variables.forEach((v) => {
        v.alias = v.aliasOf && byToken.has(v.aliasOf) ? byToken.get(v.aliasOf).name : null;
        delete v.aliasOf;
    });

    // D16: one knob for every translucent surface. Figma reads a variable bound to opacity as 0–100.
    const base = parseFloat(styles.translucency.base) || 0;
    variables.push({
        name: variableOf('--kendo-translucency-opacity').name,
        token: '--kendo-translucency-opacity',
        type: 'FLOAT',
        scopes: [ 'OPACITY' ],
        value: Math.round((100 - base) * 10) / 10,
        declared: `100% − --kendo-translucency-base (${styles.translucency.base || '0%'})`,
        computed: true,
        alias: null,
        description: 'Opacity of translucent surfaces (the Tint layer of popups, cards, app bars…) = 100% − --kendo-translucency-base.',
    });

    const effectStyles = Object.entries(styles.elevation).map(([ token, effects ]) => ({ name: effectStyleName(token), token, effects }));
    return { theme, collection: COLLECTION, mode: modeName(theme), variables, effectStyles, skipped, source: themeCss.replace(`${REPO}/`, '') };
}

export function libraryReport(library) {
    const byFamily = new Map();
    library.variables.forEach((v) => {
        const family = v.name.split('/')[0];
        byFamily.set(family, (byFamily.get(family) || 0) + 1);
    });
    return [
        `# Library — ${library.theme}`,
        '',
        `Source: \`${library.source}\`. Collection \`${library.collection}\`, mode \`${library.mode}\`.`,
        '',
        `- ${library.variables.length} variables (${[ ...byFamily ].map(([ f, n ]) => `${f} ${n}`).join(', ')}), ${library.variables.filter((v) => v.alias).length} aliases, ${library.variables.filter((v) => v.computed).length} derived.`,
        `- ${library.effectStyles.length} effect styles.`,
        `- ${library.skipped.length} tokens skipped.`,
        '',
        '## Variables',
        '',
        '| Name | Token | Type | Value | Declared |',
        '|---|---|---|---|---|',
        ...library.variables.map((v) => `| ${v.name} | \`${v.token}\` | ${v.type} | ${v.alias ? `→ ${v.alias}` : fmt(v.value)} | \`${String(v.declared).replace(/\|/g, '\\|')}\` |`),
        '',
        '## Effect styles',
        '',
        '| Name | Token | Shadows |',
        '|---|---|---|',
        ...library.effectStyles.map((s) => `| ${s.name} | \`${s.token}\` | ${s.effects.map((e) => `${e.offset.x} ${e.offset.y} ${e.radius} ${e.spread} ${fmt(e.color)}`).join('<br>')} |`),
        '',
        '## Skipped tokens',
        '',
        '| Token | Reason |',
        '|---|---|',
        ...library.skipped.map((s) => `| \`${s.token}\` | ${s.reason} |`),
        '',
    ].join('\n');
}

export async function writeLibrary(output = OUT) {
    const { values } = parseArgs({ options: { theme: { type: 'string', default: 'meridian' } } });
    const library = await buildLibrary(values.theme);
    mkdirSync(output, { recursive: true });
    writeFileSync(resolve(output, `library.${values.theme}.json`), JSON.stringify(library, null, 2));
    writeFileSync(resolve(output, `library.${values.theme}.report.md`), libraryReport(library));
    console.log(`✔ ${values.theme}: ${library.variables.length} variables · ${library.effectStyles.length} effect styles · ${library.skipped.length} skipped → ${output}/library.${values.theme}.{json,report.md}`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    await writeLibrary();
}
