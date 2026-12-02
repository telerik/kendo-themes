/**
 * Binds extracted values to the code-first library (D19): a value's declared token names its
 * variable through `naming.mjs`, and nothing is matched by value or looked up in an existing kit.
 *
 * - Colors bind their token's variable. A mixed color (`color-mix(var(--x) N%, transparent)`) binds
 *   a generated, hidden `color/_x-N` variable with the alpha baked in (D20); it's added to the library.
 * - Numbers bind by token (spacing, radius, border width, font size…).
 * - Text binds font family, weight and letter spacing directly (`fontVars`); there are no text styles.
 * - A `box-shadow` declared as `var(--kendo-elevation-N)` uses the `elevation/N` effect style.
 *
 * Values keep their raw value either way; `variable` holds the Figma variable name. A token with no
 * variable in the library is reported, and the value stays raw.
 */
import { variableName, effectStyleName } from './naming.mjs';

const isTokenValue = (v) => v && typeof v === 'object' && 'value' in v && 'token' in v;
const isColor = (v) => v && typeof v === 'object' && 'r' in v && 'g' in v && 'b' in v;
const close = (a, b, tolerance) => Math.abs(a - b) <= tolerance;
const sameColor = (a, b) => [ 'r', 'g', 'b' ].every((k) => close(a[k], b[k], 1.5 / 255)) && close(a.a ?? 1, b.a ?? 1, 0.011);

function createBinder(library) {
    const variables = new Map(library.variables.map((v) => [ v.name, v ]));
    const resolved = (v, depth = 0) => (v && v.alias && depth < 10 ? resolved(variables.get(v.alias), depth + 1) : v);
    const effectStyles = new Map(library.effectStyles.map((s) => [ s.name, s ]));
    const stats = { bound: new Map(), unmapped: new Map(), mismatch: new Map(), localOverrides: new Map(), effectStyles: new Map(), rawEffects: new Map(), mixes: new Map() };
    const count = (map, key, detail) => {
        const entry = map.get(key) || { count: 0, detail };
        entry.count++;
        map.set(key, entry);
    };

    /** The variable a token names, or null (reported). */
    function lookup(token) {
        const name = variableName(token);
        const variable = name && variables.get(name);
        if (!variable) {
            count(stats.unmapped, token, name || '(no variable family)');
            return null;
        }
        return variable;
    }

    function bindColor(tv) {
        if (!tv.token) {
            return;
        }
        const variable = lookup(tv.token);
        if (!variable) {
            return;
        }
        const opacity = tv.opacity ?? 1;
        const value = resolved(variable).value;
        // The extraction and the library are both read from the same CSS, so a difference means a bug in one of them.
        if (isColor(value) && !sameColor(value, { ...tv.value, a: opacity === 1 ? (tv.value.a ?? 1) : (value.a ?? 1) })) {
            count(stats.mismatch, `${tv.token} → ${variable.name}`, { extracted: tv.value, library: value });
        }
        tv.variable = opacity === 1 ? variable.name : mixVariable(variable, value, tv.token, opacity).name;
        tv.opacity = 1;
        count(stats.bound, tv.variable);
    }

    /**
     * `color-mix(in srgb, var(--x) N%, transparent)` → a hidden `color/_x-N` variable holding the base
     * color with alpha N% (D20). Figma takes a bound paint's opacity from the variable's alpha, so
     * "base variable + paint opacity" can't be expressed.
     */
    function mixVariable(base, value, token, opacity) {
        const percent = Math.round(opacity * 100);
        const name = base.name.replace(/\/([^/]+)$/, `/_$1-${percent}`);
        let mix = variables.get(name);
        if (!mix) {
            const css = `color-mix(in srgb, var(${token}) ${percent}%, transparent)`;
            mix = {
                name,
                token: css,
                codeSyntax: css,
                type: 'COLOR',
                scopes: base.scopes,
                value: { r: value.r, g: value.g, b: value.b, a: (value.a ?? 1) * opacity },
                description: `${css}\nGenerated from ${base.name} at ${percent}%: Figma can't alias a variable and add alpha, so this is regenerated from code on every run.`,
                alias: null,
                hidden: true,
                mix: { base: base.name, percent },
            };
            variables.set(name, mix);
            library.variables.push(mix);
            stats.mixes.set(name, { count: 0, detail: mix });
        }
        stats.mixes.get(name).count++;
        return mix;
    }

    function bindNumber(tv, field) {
        if (!tv.token) {
            return;
        }
        const variable = lookup(tv.token);
        if (!variable) {
            return;
        }
        // Figma reads a variable bound to opacity as a percentage, while the layer's own opacity is 0–1.
        const extracted = /(^|\.)(layerOpacity|opacity)$/.test(field) ? tv.value * 100 : tv.value;
        const value = resolved(variable).value;
        if ([ '--kendo-disabled-opacity', '--kendo-icon-stroke-width' ].includes(tv.token)
            && typeof value === 'number' && !close(value, extracted, 0.01)) {
            delete tv.variable;
            tv.localOverride = true;
            count(stats.localOverrides, tv.token, { extracted, library: value });
            return;
        }
        delete tv.localOverride;
        tv.variable = variable.name;
        count(stats.bound, variable.name);
        if (typeof value === 'number' && typeof extracted === 'number' && !close(value, extracted, 0.01)) {
            count(stats.mismatch, `${tv.token} → ${variable.name}`, { extracted, library: value });
        }
    }

    function bindString(tv) {
        if (!tv.token) {
            return;
        }
        const variable = lookup(tv.token);
        if (variable) {
            tv.variable = variable.name;
            count(stats.bound, variable.name);
            if (resolved(variable).value !== tv.value) {
                count(stats.mismatch, `${tv.token} → ${variable.name}`, { extracted: tv.value, library: resolved(variable).value });
            }
        }
    }

    function bindValue(tv, field) {
        if (isColor(tv.value)) {
            bindColor(tv);
        } else if (typeof tv.value === 'number') {
            bindNumber(tv, field);
        } else if (typeof tv.value === 'string') {
            bindString(tv);
        }
    }

    function walkValues(value, field) {
        if (isTokenValue(value)) {
            bindValue(value, field);
            return;
        }
        if (Array.isArray(value)) {
            value.forEach((v) => walkValues(v, field));
        } else if (value && typeof value === 'object') {
            Object.entries(value).forEach(([ k, v ]) => walkValues(v, k === 'value' ? field : `${field}.${k}`.replace(/^\./, '')));
        }
    }

    function bindEffects(node, where) {
        if (!node.effects || !node.effects.length) {
            return;
        }
        node.effects.filter((e) => e.color && e.token).forEach((e) => {
            const tv = { value: e.color, token: e.token };
            bindColor(tv);
            e.variable = tv.variable || null;
        });
        const name = node.effectToken && effectStyleName(node.effectToken);
        const style = name && effectStyles.get(name);
        // A layer takes one effect style and nothing next to it: extra effects (e.g. a focus ring) keep them raw.
        const shadows = node.effects.filter((e) => e.type === 'DROP_SHADOW' || e.type === 'INNER_SHADOW');
        if (style && shadows.length === node.effects.length && shadows.length === style.effects.length) {
            node.effectStyle = style.name;
            count(stats.effectStyles, style.name);
        } else if (!node.effects.every((e) => e.type === 'BACKGROUND_BLUR')) {
            // A lone blur is the Translucency layer's (D16): the theme has no token for it.
            count(stats.rawEffects, node.effectToken || '(no token)', where);
        }
    }

    function bindNode(node, where) {
        Object.entries(node).forEach(([ key, value ]) => {
            if (key !== 'children' && key !== 'effects') {
                walkValues(value, key);
            }
        });
        if (node.type === 'FRAME') {
            bindEffects(node, where);
        }
        (node.children || []).forEach((child) => bindNode(child, where));
    }

    return { bindNode, stats };
}

/** Annotates extracted sets in place with `variable` names and `effectStyle`. */
export function bindLibrary(results, library, presentations = []) {
    const { bindNode, stats } = createBinder(library);
    results.forEach(({ result }) => result.componentSets.forEach((set) => set.variants.forEach((v) => {
        bindNode(v.node, `${set.name} [${v.variant.map((p) => p.join('=')).join(', ')}]`);
    })));
    presentations.forEach(({ page, node }) => bindNode(node, `${page} presentation`));
    return stats;
}

export function bindingReport(stats) {
    const lines = [ '## Bindings (D19)', '' ];
    const table = (title, map, header, row) => {
        lines.push(`### ${title}`, '');
        if (!map.size) {
            lines.push('_None_', '');
            return;
        }
        lines.push(header);
        [ ...map.entries() ].sort((a, b) => b[1].count - a[1].count).forEach((entry) => lines.push(row(entry)));
        lines.push('');
    };
    const show = (c) => (isColor(c) ? `rgba(${[ c.r, c.g, c.b ].map((n) => Math.round(n * 255)).join(',')},${Math.round((c.a ?? 1) * 100) / 100})` : String(c));
    table('Unmapped tokens (no global variable: component-level or missing from `:root`)', stats.unmapped, '| Count | Token | Variable name |\n|---|---|---|', ([ k, v ]) => `| ${v.count} | \`${k}\` | \`${v.detail}\` |`);
    table('Value mismatches (extraction ≠ library: a pipeline bug)', stats.mismatch, '| Count | Binding | Extracted | Library |\n|---|---|---|---|', ([ k, v ]) => `| ${v.count} | ${k} | ${show(v.detail.extracted)} | ${show(v.detail.library)} |`);
    table('Local source overrides retained as raw values', stats.localOverrides, '| Count | Token | Local | Root |\n|---|---|---|---|', ([ k, v ]) => `| ${v.count} | ${k} | ${show(v.detail.extracted)} | ${show(v.detail.library)} |`);
    table('Raw effects (no elevation style)', stats.rawEffects, '| Count | `box-shadow` token | Example |\n|---|---|---|', ([ k, v ]) => `| ${v.count} | \`${k}\` | ${v.detail} |`);
    table('Mix variables (D20: `color-mix(…, transparent)`, hidden from publishing)', stats.mixes, '| Count | Variable | CSS |\n|---|---|---|', ([ k, v ]) => `| ${v.count} | ${k} | \`${v.detail.codeSyntax}\` |`);
    table('Effect styles used', stats.effectStyles, '| Count | Style |\n|---|---|', ([ k, v ]) => `| ${v.count} | ${k} |`);
    table('Variable bindings', stats.bound, '| Count | Variable |\n|---|---|', ([ k, v ]) => `| ${v.count} | ${k} |`);
    return lines;
}
