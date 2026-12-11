import * as React from 'react';
import { SliceGrid, type SliceColumn } from '../../src/dom/SliceGrid';
import type { Intent } from '../../src/core';
import { initialData, type Fixture, type PageProps } from './data';
import { reactMount } from './react';

const columns: SliceColumn[] = [
    { field: 'id', title: 'Id' },
    { field: 'name', title: 'Name', editable: true },
    { field: 'price', title: 'Price', editable: true }
];

/** Consumer page: owns data and applies the opaque itemChange intent. */
const Page = ({ features, rules }: PageProps) => {
    const [ data, setData ] = React.useState(initialData);
    const onIntent = (i: Intent) => {
        if (i.type === 'itemChange') { setData(d => d.map(row => (row.id === i.id ? { ...row, [i.field]: i.value } : row))); }
    };
    return (
        <>
            <button>before</button>
            <SliceGrid columns={columns} data={data} features={features} rules={rules} onIntent={onIntent} />
        </>
    );
};

export const slice: Fixture = { name: 'slice core', mount: reactMount(Page), ownRules: true };
