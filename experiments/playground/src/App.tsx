import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DevtoolsContext, type Devtools, type TraceEntry } from './runtime/withBehavior';
import type { Behavior, State } from './runtime/types';
import { describeRule, describeSource, scenarios } from './runtime/describe';
import { gridWithFilterRowBehavior } from './behaviors/grid.behavior';
import { dropdownlistBehavior } from './behaviors/dropdownlist.behavior';
import { GridSelectionFilterDemo } from './demo/GridSelectionFilterDemo';
import { RuleSheet } from './RuleSheet';

const useHash = () => {
    const [ hash, setHash ] = useState(location.hash);
    useEffect(() => {
        const onChange = () => setHash(location.hash);
        addEventListener('hashchange', onChange);
        return () => removeEventListener('hashchange', onChange);
    }, []);
    return hash;
};

const behaviors: Behavior[] = [ gridWithFilterRowBehavior, dropdownlistBehavior ];

type Tab = 'trace' | 'state' | 'rules' | 'scenarios' | 'data';

export const App = () => {
    const [ trace, setTrace ] = useState<TraceEntry[]>([]);
    const [ states, setStates ] = useState<Record<string, { label: string; state: State }>>({});
    const [ tab, setTab ] = useState<Tab>('trace');
    const nextId = useRef(0);
    const route = useHash() === '#/rules' ? 'rules' : 'demo';

    const devtools = useMemo<Devtools>(() => ({
        trace: (e) => setTrace(t => [ { ...e, id: nextId.current++ }, ...t ].slice(0, 80)),
        report: (id, label, state) => setStates(s => {
            const { [id]: _, ...rest } = s;
            return state ? { ...rest, [id]: { label, state } } : rest;
        })
    }), []);

    const clear = useCallback(() => setTrace([]), []);

    return (
        <DevtoolsContext.Provider value={devtools}>
            <div className="ip-shell">
                <header className="ip-header">
                    <strong>Interactive Specs</strong>
                    <span className="ip-muted">playground · Grid: selection + filter row (DropDownList)</span>
                    <nav className="ip-routes">
                        <a href="#/" className={route === 'demo' ? 'is-active' : ''}>Demo</a>
                        <a href="#/rules" className={route === 'rules' ? 'is-active' : ''}>Rule sheet</a>
                    </nav>
                </header>

                {route === 'rules' ? <RuleSheet /> : <main className="ip-stage">
                    <section className="ip-demo">
                        <GridSelectionFilterDemo />
                        <details className="ip-help" open>
                            <summary>Try it</summary>
                            <ul>
                                <li><kbd>Tab</kbd> into the grid, then <kbd>←</kbd><kbd>↑</kbd><kbd>→</kbd><kbd>↓</kbd>, <kbd>Home</kbd>/<kbd>End</kbd>, <kbd>Ctrl/⌘</kbd>+<kbd>Home</kbd>/<kbd>End</kbd></li>
                                <li>Click a row or press <kbd>Space</kbd> to select; <kbd>Ctrl</kbd>+click adds; <kbd>Ctrl</kbd>+<kbd>Space</kbd> / <kbd>⌘</kbd>+<kbd>Enter</kbd> toggles</li>
                                <li>Focus a filter cell, <kbd>Enter</kbd> moves into the DropDownList (composite: parent → child)</li>
                                <li>In the DropDownList: <kbd>↑</kbd><kbd>↓</kbd>/<kbd>Home</kbd>/<kbd>End</kbd> select; <kbd>Enter</kbd>/<kbd>Space</kbd>/<kbd>Alt</kbd>+<kbd>↓</kbd> open; <kbd>Alt</kbd>+<kbd>↑</kbd>/<kbd>Esc</kbd> close; a changed value filters the grid (composite: child → parent)</li>
                                <li>Every rule cites one spec row; see the <a href="#/rules">Rule sheet</a></li>
                            </ul>
                        </details>
                    </section>

                    <aside className="ip-panel">
                        <nav className="ip-tabs">
                            {(['trace', 'state', 'rules', 'scenarios', 'data'] as Tab[]).map(t => (
                                <button key={t} className={t === tab ? 'is-active' : ''} onClick={() => setTab(t)}>{t}</button>
                            ))}
                            {tab === 'trace' && <button className="ip-clear" onClick={clear}>clear</button>}
                        </nav>

                        <div className="ip-panel-body">
                            {tab === 'trace' && (
                                trace.length ? (
                                    <ol className="ip-trace">
                                        {trace.map(e => (
                                            <li key={e.id} className={`is-${e.kind}`}>
                                                <span className={`ip-layer is-${e.layer}`}>{e.layer}</span>
                                                <span className="ip-source">{e.source}</span>
                                                <span className="ip-text">{e.kind === 'intent' ? `↑ ${e.text}` : e.text}</span>
                                                {e.payload && <code className="ip-payload">{JSON.stringify(e.payload)}</code>}
                                            </li>
                                        ))}
                                    </ol>
                                ) : <p className="ip-muted">Interact with the grid. Matched rules, raised intents and demo-layer reactions show up here.</p>
                            )}

                            {tab === 'state' && Object.entries(states).map(([ id, { label, state } ]) => (
                                <div key={id} className="ip-state">
                                    <div className="ip-source">{label}</div>
                                    <pre>{JSON.stringify(state, null, 1)}</pre>
                                </div>
                            ))}

                            {tab === 'rules' && behaviors.map(b => (
                                <div key={b.component} className="ip-block">
                                    <h4>{b.component}</h4>
                                    <ol className="ip-rules">
                                        {b.rules.map((r, i) => (
                                            <li key={i}>
                                                <span className={`ip-layer is-${r.layer ?? b.layer}`}>{r.layer ?? b.layer}</span>
                                                <code>{describeRule(r)}</code>
                                                {describeSource(r).map(src => <span key={src} className="ip-docs">{src}</span>)}
                                            </li>
                                        ))}
                                    </ol>
                                </div>
                            ))}

                            {tab === 'scenarios' && behaviors.map(b => (
                                <div key={b.component} className="ip-block">
                                    <h4>{b.component}</h4>
                                    {scenarios(b).map(s => (
                                        <div key={s.id} className="ip-scenario">
                                            <div><b>{s.id}</b> {s.source.map(src => <span key={src} className="ip-docs">{src}</span>)}</div>
                                            <div><i>Given</i> {s.given}</div>
                                            <div><i>When</i> {s.when}</div>
                                            {s.then.map((t, i) => <div key={i}><i>{i ? 'And' : 'Then'}</i> {t}</div>)}
                                        </div>
                                    ))}
                                </div>
                            ))}

                            {tab === 'data' && <pre className="ip-json">{JSON.stringify(behaviors, null, 2)}</pre>}
                        </div>
                    </aside>
                </main>}
            </div>
        </DevtoolsContext.Provider>
    );
};
