import { useMemo, useState } from 'react';
import type { Behavior, Part, Rule, SpecRef } from './runtime/types';
import { describeOutcome, describeTrigger } from './runtime/describe';
import { checkFeatures, parseFeatures, parseProse, themesUrl, type FeatureRow, type ProseRow } from './runtime/specProse';
import { Grid } from '@specs/grid';
import { gridWithFilterRowBehavior } from './behaviors/grid.behavior';
import { dropdownlistBehavior } from './behaviors/dropdownlist.behavior';
import gridSpec from '@specs/grid/grid.spec.tsx?raw';
import ddlSpec from '@specs/dropdownlist/dropdownlist.spec.tsx?raw';

type Sheet = { behavior: Behavior; specFile: string; prose: ProseRow[]; features: FeatureRow[]; defaults?: Record<string, boolean> };

const sheets: Sheet[] = [
    { behavior: gridWithFilterRowBehavior, specFile: 'grid/grid.spec.tsx', prose: parseProse(gridSpec), features: parseFeatures(gridSpec), defaults: Grid.features },
    { behavior: dropdownlistBehavior, specFile: 'dropdownlist/dropdownlist.spec.tsx', prose: parseProse(ddlSpec), features: parseFeatures(ddlSpec) }
];

const state = (r: Rule) => r.when?.map(c => (c === 'opened' ? 'open' : c === '!opened' ? 'closed' : c)).join(', ') ?? 'any';
const then = (r: Rule) => [ ...r.then.map(describeOutcome), ...(r.native ? [ 'native default' ] : []) ];
const requires = (r: Rule) => r.requires?.join(', ') ?? '';
const raises = (r: Rule) => (r.raise ? `${r.raise}${r.raiseIf ? ` (if ${r.raiseIf})` : ''}` : '');
const partName = (b: Behavior, selector: string) =>
    Object.entries(b.config.parts ?? {}).find(([ , p ]) => p.selector === selector)?.[0] ?? selector;
const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
/** kendo-themes convention: `<folderName>/<kebab(Name)>.spec.tsx` */
const specPath = (s: SpecRef) => `${s.folderName}/${kebab(s.name)}.spec.tsx`;
const backing = (p: Part) => (p.specs.length ? p.specs.map(s => s.name).join(' + ') : `provisional: ${p.debt}`);
const part = (b: Behavior, r: Rule) => (r.at ? partName(b, r.at) : r.from ? `from ${partName(b, r.from)}` : 'any');
const cited = (r: Rule): { tag: ProseRow['tag']; key: string }[] => [
    ...(r.source.keyboard ? [ { tag: 'keyboard' as const, key: r.source.keyboard } ] : []),
    ...(r.source.ux ? [ { tag: 'ux' as const, key: r.source.ux } ] : [])
];

const toMarkdown = ({ behavior: b, specFile, prose, features }: Sheet) => {
    const esc = (s: string) => s.replace(/\|/g, '\\|');
    const rows = b.rules.map((r, i) => {
        const spec = cited(r).map(c => prose.filter(p => p.tag === c.tag && p.ref === c.key)
            .map(p => `[@${p.tag} {${esc(p.ref)}}](${themesUrl(specFile, p.line)}) ${esc(p.text)}`).join('<br>')).join('<br>');
        return `| ${i + 1} | ${r.layer ?? b.layer} | \`${esc(describeTrigger(r.on))}\` | ${esc(part(b, r))}${r.exact ? ' (exact)' : ''} | ${state(r)} | ${requires(r)} | \`${esc(then(r).join('; ') || '∅')}\` | ${raises(r)} | ${spec || '—'} |`;
    });
    const missing = uncovered({ behavior: b, specFile, prose, features })
        .map(p => `- [@${p.tag} {${p.ref}}](${themesUrl(specFile, p.line)}) ${p.text}`);
    const legend = Object.entries(b.config.parts ?? {}).map(([ n, p ]) => `${n}: \`${esc(p.selector)}\` (${backing(p)})`).join(' · ');
    return [
        `### ${b.component}`,
        '',
        ...(legend ? [ `Parts: ${legend}`, '' ] : []),
        ...(features.length ? [ `Features: ${features.map(f => `[@feature {${f.name}}](${themesUrl(specFile, f.line)}) ${f.default ? 'on' : 'off'}`).join(' · ')}`, '' ] : []),
        '| # | Layer | Trigger | Part | State | Requires | Then | Raises | Spec |',
        '|---|---|---|---|---|---|---|---|---|',
        ...rows,
        '',
        `**Spec rows without a rule (${missing.length})**`,
        '',
        ...missing
    ].join('\n');
};

const uncovered = ({ behavior: b, prose }: Sheet) => {
    const keys = new Set(b.rules.flatMap(cited).map(c => `${c.tag}:${c.key}`));
    return prose.filter(p => !keys.has(`${p.tag}:${p.ref}`));
};

export const RuleSheet = () => {
    const [ index, setIndex ] = useState(0);
    const [ copied, setCopied ] = useState(false);
    const sheet = sheets[index];
    const { behavior: b, specFile, prose } = sheet;
    const missing = useMemo(() => uncovered(sheet), [ sheet ]);
    const problems = useMemo(() => checkFeatures(b.rules, prose, sheet.features, sheet.defaults), [ sheet ]);

    const copy = async () => {
        await navigator.clipboard.writeText(toMarkdown(sheet));
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="ip-sheet">
            <div className="ip-sheet-bar">
                <nav className="ip-tabs">
                    {sheets.map((s, i) => (
                        <button key={s.behavior.component} className={i === index ? 'is-active' : ''} onClick={() => setIndex(i)}>
                            {s.behavior.component}
                        </button>
                    ))}
                </nav>
                <span className="ip-muted">
                    {b.rules.length} rules · {missing.length} spec rows not extracted ·{' '}
                    <a href={themesUrl(specFile)} target="_blank" rel="noreferrer">{specFile}</a>
                </span>
                <button className="ip-copy" onClick={copy}>{copied ? 'Copied' : 'Copy as Markdown'}</button>
            </div>

            <p className="ip-muted">Rules are listed in match order: the first matching rule wins, outer layers first.</p>
            <div className="ip-legend ip-muted">
                {Object.entries(b.config.parts ?? {}).map(([ n, p ]) => (
                    <span key={n} className="ip-part">
                        <b>{n}</b> <code>{p.selector}</code>
                        {p.specs.map(s => (
                            <a key={s.name} className="ip-badge" href={themesUrl(specPath(s))} target="_blank" rel="noreferrer"
                                title={`Official spec: ${specPath(s)}`}>{s.name}</a>
                        ))}
                        {!p.specs.length && <span className="ip-badge is-warn" title={p.debt}>provisional</span>}
                    </span>
                ))}
            </div>

            {sheet.features.length > 0 && (
                <div className="ip-legend ip-muted">
                    {sheet.features.map(f => (
                        <span key={f.name} className="ip-part" title={f.text}>
                            <a href={themesUrl(specFile, f.line)} target="_blank" rel="noreferrer">@feature {`{${f.name}}`}</a>
                            {' '}<span className="ip-badge">default {f.default ? 'on' : 'off'}</span>
                        </span>
                    ))}
                </div>
            )}
            {problems.map(p => <div key={p} className="ip-warn">feature lint: {p}</div>)}

            <div className="ip-scroll">
            <table className="ip-table">
                <thead>
                    <tr>
                        <th>#</th><th>Layer</th><th>Trigger</th><th>Part</th><th>State</th><th>Requires</th><th>Then</th><th>Raises</th>
                        <th>Spec (verbatim)</th>
                    </tr>
                </thead>
                <tbody>
                    {b.rules.map((r, i) => {
                        const spec = cited(r).flatMap(c => {
                            const rows = prose.filter(p => p.tag === c.tag && p.ref === c.key);
                            return rows.length ? rows : [ { tag: c.tag, key: c.key, ref: c.key, text: '', line: 0 } ];
                        });
                        return (
                            <tr key={i}>
                                <td className="ip-muted">{i + 1}</td>
                                <td><span className={`ip-layer is-${r.layer ?? b.layer}`}>{r.layer ?? b.layer}</span></td>
                                <td className="ip-nowrap"><kbd>{describeTrigger(r.on)}</kbd></td>
                                <td className="ip-nowrap" title={r.at ?? r.from}>{part(b, r)}{r.exact && <span className="ip-badge" title="the event target itself, not its content">exact</span>}</td>
                                <td>{state(r)}</td>
                                <td className="ip-nowrap">{r.requires?.map(f => <span key={f} className="ip-badge">{f}</span>)}</td>
                                <td className="ip-nowrap">{then(r).length ? then(r).map(o => <div key={o}><code>{o}</code></div>) : '∅'}</td>
                                <td className="ip-nowrap">{raises(r) && <code>↑ {raises(r)}</code>}</td>
                                <td className="ip-prose">
                                    {spec.map(p => (
                                        <div key={`${p.tag}${p.line}`}>
                                            {p.line
                                                ? <a href={themesUrl(specFile, p.line)} target="_blank" rel="noreferrer">@{p.tag} {`{${p.ref}}`}</a>
                                                : <span className="ip-warn">@{p.tag} {`{${p.ref}}`} not found in spec</span>}
                                            {' '}{p.text}
                                            {p.ref !== p.key && <span className="ip-badge is-warn" title="this key appears more than once in the spec; #n is the occurrence">duplicate key</span>}
                                        </div>
                                    ))}
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            </div>

            <h4>Spec rows without a rule ({missing.length})</h4>
            <table className="ip-table">
                <tbody>
                    {missing.map(p => (
                        <tr key={p.line}>
                            <td><a href={themesUrl(specFile, p.line)} target="_blank" rel="noreferrer">@{p.tag} {`{${p.ref}}`}</a></td>
                            <td className="ip-prose">{p.text}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};
