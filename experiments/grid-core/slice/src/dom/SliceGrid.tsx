import * as React from 'react';
import { Grid, GridHeader, GridHeaderTable, GridHeaderCell, GridContainer, GridContent, GridTable, GridDataRow } from '@specs/grid';
import { TableThead, TableTbody, TableRow, TableTd } from '@specs/table';
import { Textbox } from '@specs/textbox';
import { Pager } from '@specs/pager';
import { rules as defaultRules, dispatch, editorAt, initialState, visibleRows } from '../core';
import type { AnyRule, Cell, Config, Column, Features, Input, Intent, Result, State } from '../core';

// DOM adapter: renders the kendo-themes spec Views from core state and turns DOM events into neutral inputs.
// It holds no behavior of its own; every decision is made by the core.

export type SliceColumn = Column & { title: string };
export type SliceRow = { id: string; [field: string]: unknown };

export type SliceGridProps = {
    columns: SliceColumn[];
    data: SliceRow[];
    features: Features;
    rules?: AnyRule[];
    onIntent?: (intent: Intent) => void;
    /** every dispatch, for tools (the demo's rules panel) */
    onDispatch?: (input: Input, result: Result) => void;
};

const HEADER_ROWS = 1;

const cellOf = (el: EventTarget | null): (Cell & { editor: boolean }) | null => {
    const node = el instanceof Element ? el.closest<HTMLElement>('[data-r]') : null;
    if (!node) { return null; }
    return { r: Number(node.dataset.r), c: Number(node.dataset.c), editor: !!(el as Element).closest('.k-textbox') };
};

/** The pager button the user pressed. Spec Pager buttons carry no handlers or ids, only classes and labels. */
const pagerTo = (el: EventTarget | null): Extract<Input, { type: 'pager' }>['to'] | null => {
    const button = el instanceof Element ? el.closest('.k-pager button') : null;
    if (!button || button.getAttribute('aria-disabled') === 'true') { return null; }
    if (button.closest('.k-pager-numbers')) { return Number(button.textContent); }
    if (button.classList.contains('k-pager-first')) { return 'first'; }
    if (button.classList.contains('k-pager-last')) { return 'last'; }
    // spec gap: previous/next have no class of their own, only the label
    const label = button.getAttribute('aria-label') ?? '';
    return label.includes('previous') ? 'prev' : label.includes('next') ? 'next' : null;
};

const mods = (e: React.KeyboardEvent | React.MouseEvent) => ({ ctrl: e.ctrlKey || e.metaKey, shift: e.shiftKey });

export const SliceGrid = ({ columns, data, features, rules = defaultRules, onIntent, onDispatch }: SliceGridProps) => {
    const config: Config = React.useMemo(
        () => ({ columns, data, headerRows: HEADER_ROWS, features }),
        [ columns, data, features ]
    );
    const [ state, setState ] = React.useState<State>(() => initialState(config));
    const stateRef = React.useRef(state);
    const rootRef = React.useRef<HTMLDivElement>(null);

    const send = (input: Input, event?: React.SyntheticEvent) => {
        const result = dispatch(stateRef.current, input, config, rules);
        if (result.preventDefault) { event?.preventDefault(); }
        if (JSON.stringify(result.state) !== JSON.stringify(stateRef.current)) {
            stateRef.current = result.state;
            setState(result.state);
        }
        result.intents.forEach(i => onIntent?.(i));
        onDispatch?.(input, result);
    };

    // Apply core focus to the DOM (the only imperative side effect).
    React.useLayoutEffect(() => {
        const f = state.focus;
        if (!f || !rootRef.current) { return; }
        const cell = rootRef.current.querySelector<HTMLElement>(`[data-r="${f.r}"][data-c="${f.c}"]`);
        const el = f.editor ? cell?.querySelector<HTMLElement>('input') : cell;
        if (el && document.activeElement !== el) { el.focus(); }
    });

    const handlers = {
        onKeyDown: (e: React.KeyboardEvent) => {
            const t = cellOf(e.target);
            if (t) { send({ type: 'key', key: e.key, target: t, editor: t.editor, ...mods(e) }, e); }
        },
        onClick: (e: React.MouseEvent) => {
            const to = pagerTo(e.target);
            if (to !== null) { return send({ type: 'pager', to }, e); }
            const t = cellOf(e.target);
            if (t) { send({ type: 'press', target: t, editor: t.editor, ...mods(e) }, e); }
        },
        onFocus: (e: React.FocusEvent) => {
            const t = cellOf(e.target);
            if (t) { send({ type: 'focus', target: t, editor: t.editor }); }
        },
        onBlur: (e: React.FocusEvent) => {
            // focus left the cells (out of the grid, or to the pager)
            if (!cellOf(e.relatedTarget)) { send({ type: 'blur' }); }
        },
        onInput: (e: React.FormEvent) => {
            const t = cellOf(e.target);
            if (t?.editor) { send({ type: 'type', target: t, value: (e.target as HTMLInputElement).value }); }
        }
    };

    const tabIndex = (r: number, c: number) =>
        features.navigation ? (state.tabStop.r === r && state.tabStop.c === c ? 0 : -1) : undefined;

    const rows = visibleRows(config, state) as SliceRow[];
    const page = features.paging ? Math.floor(state.skip / features.paging) : 0;
    const pages = features.paging ? Math.max(1, Math.ceil(data.length / features.paging)) : 1;
    const sortOf = (field: string) => {
        const i = state.sort.findIndex(d => d.field === field);
        return i === -1 ? null : { dir: state.sort[i].dir, order: state.sort.length > 1 ? i + 1 : undefined };
    };

    const cols = <colgroup>{columns.map(c => <col key={c.field} />)}</colgroup>;

    return (
        <div ref={rootRef}>
            <Grid {...handlers} _renderAriaRoot ariaColCount={columns.length} ariaRowCount={data.length + HEADER_ROWS} children={(
                <>
                    <GridHeader>
                        <div className="k-grid-header-wrap">
                            <GridHeaderTable role="none">
                                {cols}
                                <TableThead role="rowgroup">
                                    <TableRow role="row">
                                        {columns.map((col, c) => {
                                            const sort = sortOf(col.field);
                                            // spec gap: `sortable` also renders the sort icon, so `k-sortable` can only be set on sorted columns.
                                            // spec gap: no aria-sort on the header cell; value taken from KR/KA.
                                            return (
                                                <GridHeaderCell key={col.field} columnTitle={col.title} role="columnheader"
                                                    sortable={!!sort} sorted={!!sort} sortIcon={sort?.dir === 'desc' ? 'sort-desc-small' : 'sort-asc-small'}
                                                    sortOrder={sort?.order}
                                                    aria-sort={features.sorting ? (sort ? (sort.dir === 'desc' ? 'descending' : 'ascending') : 'none') : undefined}
                                                    data-r={0} data-c={c} tabIndex={tabIndex(0, c)} />
                                            );
                                        })}
                                    </TableRow>
                                </TableThead>
                            </GridHeaderTable>
                        </div>
                    </GridHeader>
                    <GridContainer>
                        <GridContent>
                            <GridTable role="none">
                                {cols}
                                <TableTbody role="rowgroup">
                                    {rows.map((row, i) => {
                                        const r = i + HEADER_ROWS;
                                        const selected = state.selected.includes(row.id);
                                        const rowInEdit = columns.some((_, c) => editorAt(config, state, { r, c }));
                                        return (
                                            <GridDataRow key={row.id} role="row" alt={i % 2 === 1} selected={selected} aria-selected={selected}
                                                // spec gap: no edit state on rows/cells; class names taken from the grid templates / KR
                                                className={rowInEdit ? 'k-grid-edit-row' : undefined}>
                                                {columns.map((col, c) => {
                                                    const editing = editorAt(config, state, { r, c });
                                                    return (
                                                        <TableTd key={col.field} role="gridcell" data-r={r} data-c={c}
                                                            tabIndex={tabIndex(r, c)} className={editing ? 'k-grid-edit-cell' : undefined}>
                                                            {editing
                                                                ? <Textbox value={String(row[col.field] ?? '')} aria-label={col.title} />
                                                                : String(row[col.field] ?? '')}
                                                        </TableTd>
                                                    );
                                                })}
                                            </GridDataRow>
                                        );
                                    })}
                                </TableTbody>
                            </GridTable>
                        </GridContent>
                    </GridContainer>
                </>
            )} pager={features.paging ? (
                <Pager pageSizes={false} refresh={false} responsive={false}
                    currentPage={page + 1} maxPages={pages}
                    info={`${state.skip + 1} - ${state.skip + rows.length} of ${data.length} items`} />
            ) : undefined} />
        </div>
    );
};
