/**
 * `@keyboard {key} text` / `@ux {key} text` rows parsed from a kendo-themes spec file (verbatim).
 * `ref` is what a rule's `.source()` cites: the key, suffixed `#n` when the key occurs more than once
 * (same scheme as tools/behavior-coverage.mjs).
 */
export type ProseRow = { tag: 'keyboard' | 'ux'; key: string; ref: string; text: string; line: number };

export const parseProse = (source: string): ProseRow[] => {
    const rows = source.split('\n').flatMap((l, i) => {
        const m = /@(keyboard|ux)\s+\{([^}]+)\}\s*(.*)$/.exec(l);
        return m ? [ { tag: m[1] as ProseRow['tag'], key: m[2].trim(), text: m[3].trim(), line: i + 1 } ] : [];
    });
    const id = (r: { tag: string; key: string }) => `${r.tag}:${r.key}`;
    const totals = new Map<string, number>();
    rows.forEach(r => totals.set(id(r), (totals.get(id(r)) ?? 0) + 1));
    const seen = new Map<string, number>();
    return rows.map(r => {
        seen.set(id(r), (seen.get(id(r)) ?? 0) + 1);
        return { ...r, ref: totals.get(id(r))! > 1 ? `${r.key}#${seen.get(id(r))}` : r.key };
    });
};

declare const __REVS__: { themes: string };

export const themesUrl = (file: string, line?: number) =>
    `https://github.com/telerik/kendo-themes/blob/${__REVS__.themes}/packages/html/src/${file}${line ? `#L${line}` : ''}`;

/**
 * `@feature {name} on|off description. Gates: @ux A; @keyboard B, C#2` (RFC D14).
 * The row is the single source of which rules a feature gates; `*` gates every row of that tag.
 */
export type FeatureRow = {
    name: string;
    default: boolean;
    text: string;
    gates: Record<ProseRow['tag'], string[] | '*'>;
    line: number;
};

export const parseFeatures = (source: string): FeatureRow[] => source.split('\n').flatMap((l, i) => {
    const m = /@feature\s+\{([^}]+)\}\s+(on|off)\s+(.*)$/.exec(l);
    if (!m) { return []; }
    const [ text, gateText = '' ] = m[3].split(/\s*Gates:\s*/);
    const gates: FeatureRow['gates'] = { keyboard: [], ux: [] };
    for (const group of gateText.split(';')) {
        const g = /@(keyboard|ux)\s+(.+)/.exec(group.trim());
        if (!g) { continue; }
        const list = g[2].split(',').map(s => s.trim()).filter(Boolean);
        gates[g[1] as ProseRow['tag']] = list.includes('*') ? '*' : list;
    }
    return [ { name: m[1].trim(), default: m[2] === 'on', text: text.trim(), gates, line: i + 1 } ];
});

const gates = (f: FeatureRow, tag: ProseRow['tag'], ref: string) =>
    f.gates[tag] === '*' || (f.gates[tag] as string[]).includes(ref);

/** Features whose `@feature` row gates the cited source rows: what `rule.requires` must say. */
export const requiredFeatures = (features: FeatureRow[], source: { keyboard?: string; ux?: string }) =>
    features.filter(f => (source.keyboard && gates(f, 'keyboard', source.keyboard)) || (source.ux && gates(f, 'ux', source.ux)))
        .map(f => f.name).sort();

/**
 * Feature lint: `@feature` rows ↔ the spec's `features` static ↔ `rule.requires`. Returns problems (empty = consistent).
 * Rules must be gated exactly as the rows say: gating is extracted, never decided per rule (RFC D12/D14).
 */
export const checkFeatures = (
    rules: { source: { keyboard?: string; ux?: string }; requires?: string[] }[],
    prose: ProseRow[],
    features: FeatureRow[],
    defaults: Record<string, boolean> = {}
): string[] => {
    const problems: string[] = [];
    for (const f of features) {
        if (!(f.name in defaults)) { problems.push(`@feature {${f.name}} has no entry in the spec's static features`); }
        else if (defaults[f.name] !== f.default) { problems.push(`@feature {${f.name}} says ${f.default ? 'on' : 'off'}, static features say ${defaults[f.name] ? 'on' : 'off'}`); }
        for (const tag of [ 'keyboard', 'ux' ] as const) {
            if (f.gates[tag] === '*') { continue; }
            for (const ref of f.gates[tag] as string[]) {
                if (!prose.some(p => p.tag === tag && p.ref === ref)) { problems.push(`@feature {${f.name}} gates @${tag} {${ref}}, which is not a row of the spec`); }
            }
        }
    }
    Object.keys(defaults).filter(n => !features.some(f => f.name === n))
        .forEach(n => problems.push(`static feature "${n}" has no @feature row`));
    for (const r of rules) {
        const expected = requiredFeatures(features, r.source).join(', ');
        const actual = [ ...(r.requires ?? []) ].sort().join(', ');
        if (expected !== actual) {
            problems.push(`rule @${r.source.keyboard ? `keyboard {${r.source.keyboard}}` : `ux {${r.source.ux}}`} requires [${actual}], @feature rows gate it by [${expected}]`);
        }
    }
    return problems;
};
