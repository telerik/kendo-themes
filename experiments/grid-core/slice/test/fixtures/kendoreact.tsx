import * as React from 'react';
import {
    Grid, GridColumn, type GridCustomCellProps, type GridEditChangeEvent, type GridItemChangeEvent, type GridSelectionChangeEvent,
    type GridSortChangeEvent, type GridPageChangeEvent
} from '@progress/kendo-react-grid';
import type { SortDescriptor } from '@progress/kendo-data-query';
import type { EditDescriptor, NavigatableMode, SelectDescriptor } from '@progress/kendo-react-data-tools';
import { initialData, type Fixture, type PageProps } from './data';
import { reactMount } from './react';

// KendoReact Grid from kendo-react-private source, configured like the e2e page
// apps/examples/src/pages/e2e/grid/editing-state/editing-incell-keyboard (app.tsx + renderers.tsx).
// The CustomCell below is that page's app code: it exits edit on Escape/Tab and focuses the editor.

const EditContext = React.createContext({ exitEdit: () => {} });

const CustomCell = (props: GridCustomCellProps) => {
    const { field: cellField, isInEdit } = props;
    const { exitEdit } = React.useContext(EditContext);
    const additionalProps = cellField && isInEdit
        ? {
            ref: (td: HTMLTableCellElement | null) => {
                const input = td && td.querySelector('input');
                const activeElement = document.activeElement;
                if (!input || !activeElement || input === activeElement || !activeElement.contains(input)) { return; }
                if (input.type === 'checkbox') { input.focus(); } else { input.select(); }
            }
        }
        : {};
    const clonedProps = {
        ...props.tdProps,
        onKeyDown: (ev: React.KeyboardEvent) => {
            if (ev.key === 'Escape' || ev.key === 'Tab') { exitEdit(); }
        },
        ...additionalProps
    };
    return <td {...clonedProps}>{props.children}</td>;
};

const Page = ({ features }: PageProps) => {
    const [ data, setData ] = React.useState(initialData);
    const [ edit, setEdit ] = React.useState<EditDescriptor>({});
    const [ select, setSelect ] = React.useState<SelectDescriptor>({});
    const [ sort, setSort ] = React.useState<SortDescriptor[]>([]);
    const [ skip, setSkip ] = React.useState(0);

    // Feature mapping (the KR seam): keyboard editing needs navigatable.mode='incell' on top of editable.mode='incell'.
    const navigatable = features.navigation && features.editing
        ? { mode: 'incell' as NavigatableMode }
        : features.navigation;
    const editing = features.editing
        ? {
            editable: { mode: 'incell' as const },
            edit,
            onEditChange: (e: GridEditChangeEvent) => setEdit(e.edit),
            onItemChange: (e: GridItemChangeEvent) => {
                if (e.field) { setData(d => d.map(r => (r.id === e.dataItem.id ? { ...r, [e.field!]: e.value } : r))); }
            },
            cells: { data: CustomCell }
        }
        : {};
    const selection = features.selection
        ? {
            selectable: { enabled: true, mode: features.selection },
            select,
            onSelectionChange: (e: GridSelectionChangeEvent) => setSelect(e.select)
        }
        : {};
    // autoProcessData: the Grid sorts the data itself (the default allowUnsort: true is kept).
    const sorting = features.sorting
        ? { sortable: { mode: features.sorting }, sort, onSortChange: (e: GridSortChangeEvent) => setSort(e.sort), autoProcessData: true }
        : {};
    const paging = features.paging
        ? { pageable: true, skip, take: features.paging, onPageChange: (e: GridPageChangeEvent) => setSkip(e.page.skip), autoProcessData: true }
        : {};

    return (
        <EditContext.Provider value={{ exitEdit: () => setEdit({}) }}>
            <button>before</button>
            <Grid data={data} dataItemKey="id" navigatable={navigatable} {...selection} {...editing} {...sorting} {...paging}>
                <GridColumn field="id" title="Id" editable={false} />
                <GridColumn field="name" title="Name" />
                <GridColumn field="price" title="Price" />
            </Grid>
        </EditContext.Provider>
    );
};

export const kendoreact: Fixture = {
    name: 'KendoReact',
    mount: reactMount(Page),
    ownRules: false,
    // Each confirmed by a DOM probe (CONTRACT.md, "Sorting").
    divergences: {
        'DECISION: typing in the sorted column re-sorts live; the editor follows the item and keeps focus and value':
            'Re-sorts on every keystroke; moving the row blurs the input and focus falls to <body>. The e2e page renderer then '
            + 'calls input.select(), which re-focuses it with the text selected, so each next key replaces the value ("Zed" → "d").',
        'PageDown / PageUp on a focused data cell change the page; focus stays on the cell':
            'Inverted vs. the spec: PageUp = next page, PageDown = previous page (datatools TableKeyboardNavigation.tsx ~536-550), '
            + 'so PageDown on page 1 does nothing.',
        'DECISION: Shift+click on another page selects the range across pages':
            'The range is computed within the current page: the anchor is a row index on the page, not across pages.'
    }
};
