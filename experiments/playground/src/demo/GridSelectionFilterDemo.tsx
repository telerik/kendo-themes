import { useContext, useMemo, useState } from 'react';
import { DemoLayer, DevtoolsContext, type Payload } from '../runtime/withBehavior';
import { InteractiveGrid, type Column } from '../interactive/InteractiveGrid';
import { Grid } from '@specs/grid';
import { products } from './products';

/** spec defaults (`Grid.features`); this demo turns them on, the toggles show the default */
const DEFAULTS: Record<string, boolean> = Grid.features;
const FEATURES = Object.keys(DEFAULTS);

const ALL = '(All)';

const columns: Column[] = [
    { field: 'id', title: 'ID', width: 70 },
    { field: 'name', title: 'Product Name' },
    { field: 'category', title: 'Category', width: 200 },
    { field: 'price', title: 'Unit Price', width: 120 },
    { field: 'discontinued', title: 'Discontinued', width: 160 }
];

const filterOptions = {
    category: [ ALL, ...Array.from(new Set(products.map(p => p.category))) ],
    discontinued: [ ALL, 'true', 'false' ]
};

/**
 * Demo layer: app glue scoped to this demo only.
 * The Grid raises `filter` / `selectionchange` (what); the demo decides how data is filtered (how).
 */
export const GridSelectionFilterDemo = () => {
    const devtools = useContext(DevtoolsContext);
    const [ filters, setFilters ] = useState<Record<string, string>>({});
    const [ selected, setSelected ] = useState<string[]>([]);
    const [ features, setFeatures ] = useState<Record<string, boolean>>(() => Object.fromEntries(FEATURES.map(f => [ f, true ])));

    const data = useMemo(() => products.filter(p =>
        Object.entries(filters).every(([ field, value ]) => value === ALL || String(p[field]) === value)
    ), [ filters ]);

    const onIntent = (name: string, payload: Payload) => {
        if (name === 'filter') {
            const field = String(payload.field);
            const value = String(payload.value);
            setFilters(f => ({ ...f, [field]: value }));
            devtools?.trace({ layer: 'demo', source: 'demo', kind: 'demo', text: value === ALL ? `clear filter on "${field}"` : `filter data: ${field} = ${value}` });
        } else if (name === 'selectionchange') {
            setSelected(payload.selected as string[]);
            devtools?.trace({ layer: 'demo', source: 'demo', kind: 'demo', text: `selection: [${(payload.selected as string[]).join(', ')}]` });
        }
    };

    const active = Object.entries(filters).filter(([ , v ]) => v !== ALL);

    return (
        <DemoLayer onIntent={onIntent}>
            <div className="ip-features">
                {FEATURES.map(f => (
                    <label key={f}>
                        <input type="checkbox" checked={features[f]} onChange={e => setFeatures(x => ({ ...x, [f]: e.target.checked }))} />
                        {' '}<code>{f}</code> <span className="ip-muted">(spec default: {DEFAULTS[f] ? 'on' : 'off'})</span>
                    </label>
                ))}
            </div>
            <InteractiveGrid aria-label="Products" columns={columns} data={data} filterOptions={filterOptions} filterDefault={ALL}
                navigation={features.navigation} selection={features.selection} />
            <div className="ip-status">
                <span>{data.length} of {products.length} rows</span>
                <span>{selected.length} selected</span>
                <span>{active.length ? active.map(([ f, v ]) => `${f} = ${v}`).join(' · ') : 'no filters'}</span>
            </div>
        </DemoLayer>
    );
};
