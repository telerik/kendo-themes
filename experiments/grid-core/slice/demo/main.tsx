import '../../../../kendo-react-private/node_modules/@progress/kendo-theme-default/dist/all.css';
import * as React from 'react';
import { createRoot } from 'react-dom/client';
import { SliceGrid, type SliceColumn, type SliceRow } from '../src/dom/SliceGrid';
import type { Features, Input, Intent, Result } from '../src/core';
import { RulesPanel } from './RulesPanel';

const columns: SliceColumn[] = [
    { field: 'id', title: 'Id', editable: false },
    { field: 'name', title: 'Product', editable: true },
    { field: 'category', title: 'Category', editable: true },
    { field: 'price', title: 'Price', editable: true }
];

const initial: SliceRow[] = [
    [ 'Chai', 'Beverages', 18 ], [ 'Chang', 'Beverages', 19 ], [ 'Aniseed Syrup', 'Condiments', 10 ],
    [ 'Ikura', 'Seafood', 31 ], [ 'Tofu', 'Produce', 23.25 ], [ 'Konbu', 'Seafood', 6 ],
    [ 'Pavlova', 'Confections', 17.45 ], [ 'Gorgonzola', 'Dairy', 12.5 ], [ 'Gnocchi', 'Grains', 38 ],
    [ 'Tunnbröd', 'Grains', 9 ]
].map(([ name, category, price ], i) => ({ id: String(i + 1), name, category, price }));

const App = () => {
    const [ features, setFeatures ] = React.useState<Features>({ navigation: true, selection: 'multiple', editing: true, sorting: 'single', paging: 5 });
    const [ data, setData ] = React.useState(initial);
    const [ log, setLog ] = React.useState<string[]>([]);
    const [ last, setLast ] = React.useState<{ input: Input; result: Result } | null>(null);

    // The consumer's job: apply the opaque itemChange intent to its own data. Everything else is the core.
    const onIntent = (i: Intent) => {
        if (i.type === 'itemChange') {
            setData(d => d.map(r => (r.id === i.id ? { ...r, [i.field]: r[i.field] === undefined || typeof r[i.field] === 'number' ? Number(i.value) || i.value : i.value } : r)));
        }
        setLog(l => [ JSON.stringify(i), ...l ].slice(0, 200));
    };
    const set = (patch: Partial<Features>) => setFeatures(f => ({ ...f, ...patch }));
    const select = <K extends keyof Features>(k: K, opts: string[]) => (
        <label>{k}
            <select value={String(features[k])} onChange={e => set({ [k]: e.target.value === 'false' ? false : /^\d+$/.test(e.target.value) ? Number(e.target.value) : e.target.value } as Partial<Features>)}>
                {opts.map(o => <option key={o}>{o}</option>)}
            </select>
        </label>
    );

    return (
        <>
            <div className="bar">
                <label><input type="checkbox" checked={features.navigation} onChange={e => set({ navigation: e.target.checked })} />navigation</label>
                {select('selection', [ 'false', 'single', 'multiple' ])}
                <label><input type="checkbox" checked={features.editing} onChange={e => set({ editing: e.target.checked })} />in-cell editing</label>
                {select('sorting', [ 'false', 'single', 'multiple' ])}
                {select('paging', [ 'false', '3', '5' ])}
                <button onClick={() => { setData(initial); setLog([]); }}>reset data</button>
            </div>
            <div className="cols">
                <div>
                    <button>focus before</button>
                    {/* Remount on feature change: features are configuration, not runtime state. */}
                    <SliceGrid key={JSON.stringify(features)} columns={columns} data={data} features={features} onIntent={onIntent}
                        onDispatch={(input, result) => { if (input.type !== 'blur' && input.type !== 'focus') { setLast({ input, result }); } }} />
                    <button>focus after</button>
                </div>
                <div><h3>Intents raised (newest first)</h3><pre>{log.join('\n')}</pre></div>
            </div>
            <RulesPanel last={last} features={features} />
        </>
    );
};

createRoot(document.getElementById('root')!).render(<App />);
