import * as React from 'react';
import { chartOf } from '../src/core';
import type { Features, Input, Result } from '../src/core';

// The mode × event chart computed from rules.ts; the last event's path lights up (ran = green, skipped = grey + reason).

const rows = chartOf();

const guard = (fn?: Function) => (fn ? String(fn).replace(/^\(?c\)?\s*=>\s*/, '').replace(/c\.input\./g, '').replace(/\(c, /g, '(').replace(/c\.config\.features\./g, '').replace(/\(c\)/g, '()') : '');

const describe = (input: Input) => {
    if (input.type === 'blur') { return 'blur'; }
    if (input.type === 'pager') { return `pager ${input.to}`; }
    const t = `r${input.target.r} c${input.target.c}`;
    if (input.type === 'key') { return `key ${[ input.ctrl && 'Ctrl', input.shift && 'Shift', input.key === ' ' ? 'Space' : input.key ].filter(Boolean).join('+')} on ${t}${input.editor ? ' (editor)' : ''}`; }
    if (input.type === 'press') { return `press ${t}${input.editor ? ' (editor)' : ''}`; }
    if (input.type === 'type') { return `type "${input.value}" in ${t}`; }
    return `focus ${t}${input.editor ? ' (editor)' : ''}`;
};

export const RulesPanel = ({ last, features }: { last: { input: Input; result: Result } | null; features: Features }) => {
    const t = last?.result.trace;
    let i = 0;
    const inPath = (r: typeof rows[number]) =>
        !!t && r.on === t.on && (r.mode === '*' || r.mode === t.mode) && (r.on !== 'key' || r.keys!.split(' ').includes(t.key!));
    return (
        <div className="chart">
            <h3>Rules <small>(chart computed from rules.ts)</small> {last && <small>last: <b>{describe(last.input)}</b> → mode <b>{t!.mode ?? '—'}</b></small>}</h3>
            <table>
                <thead><tr><th>Mode</th><th>On</th><th>Keys</th><th>Rule</th><th>Needs</th><th>Unless</th><th>If</th><th>Result</th></tr></thead>
                <tbody>
                    {rows.map((r, n) => {
                        const hit = inPath(r);
                        const s = hit && r.rule ? t!.rules[i++] : undefined;
                        const off = [ r.rule?.needs ?? [] ].flat().some(f => !features[f]) || (!!r.rule?.unless && !!features[r.rule.unless]);
                        const cls = !hit ? (off ? 'off' : '') : !r.rule ? 'hit empty' : s?.skip ? 'hit skip' : 'hit ran';
                        return (
                            <tr key={n} className={cls} title={r.rule?.source ?? ''}>
                                <td>{r.mode}</td><td>{r.on}</td><td>{r.keys ?? ''}</td>
                                <td><code>{r.rule?.id ?? '(nothing)'}</code>{r.rule?.quirk && <span className="quirk" title={r.rule.quirk}>quirk</span>}{r.rule?.app && <span className="app">app</span>}</td>
                                <td>{[ r.rule?.needs ?? [] ].flat().join(' + ')}</td>
                                <td>{r.rule?.unless ?? ''}</td>
                                <td><code className="if">{guard(r.rule?.if)}</code></td>
                                <td>{hit ? (!r.rule ? 'does nothing' : s?.skip ? `skipped: ${s.skip}` : '✓ ran') : ''}</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
            <p className="legend"><span className="ran">ran</span> <span className="skip">routed, skipped</span> <span className="off">disabled by current features</span> · hover a row for its KR/KA source</p>
        </div>
    );
};
