import { clamp, idAt, isEditable, lastCol, lastRow, page, pageCount } from './view';
import { allRowIds } from './data';
import type { Cell, Ctx, Input, Mods, SortDescriptor } from './types';

// Outcomes: the only code that writes state or raises intents. Each reads `prev`, writes `next`.

export const moveFocus = (c: Ctx, cell: Cell) => {
    c.next.focus = { ...cell, editor: false };
    c.next.tabStop = cell;
};

/**
 * KR getSelectedState, row mode (datatools selection/utils.ts ~176-305). The anchor is an index into all rows in
 * view order (across pages), so a Shift range can span pages (as KA; KR ranges within the current page).
 */
export const select = (c: Ctx, row: number, { ctrl, shift }: Mods) => {
    const id = c.rows[row];
    if (id === undefined) { return; }
    const multi = c.config.features.selection === 'multiple';
    const at = c.prev.skip + row;
    let selected: string[];
    if (!multi || (!ctrl && !shift)) {
        selected = [ id ];
        c.next.anchor = at;
    } else if (ctrl) {
        // Ctrl wins over Shift: Ctrl+Shift toggles.
        selected = c.prev.selected.includes(id) ? c.prev.selected.filter(x => x !== id) : [ ...c.prev.selected, id ];
        c.next.anchor = at;
    } else {
        const all = allRowIds(c.config, c.prev);
        let anchor = c.prev.anchor;
        if (anchor === null) {
            anchor = Math.max(0, all.findIndex(x => c.prev.selected.includes(x)));
            c.next.anchor = anchor;
        }
        selected = all.slice(Math.min(anchor, at), Math.max(anchor, at) + 1);
    }
    c.next.selected = selected;
    c.intents.push({ type: 'selectionChange', selected });
};

/** KR ENTER_FIELD_EDIT replaces the whole descriptor, so any other edited cell closes. */
export const enterEdit = (c: Ctx, cell: Cell) => {
    const id = idAt(c, cell.r);
    c.next.edit = { id, c: cell.c };
    c.intents.push({ type: 'editChange', edit: { [id]: c.config.columns[cell.c].field } });
    if (isEditable(c, cell)) { c.next.focus = { ...cell, editor: true }; }
};

export const exitEdit = (c: Ctx) => {
    c.next.edit = null;
    c.intents.push({ type: 'editChange', edit: {} });
};

/** '' → asc → desc → '' (allowUnsort). Single mode replaces the sort; multiple moves the column to the end. */
export const toggleSort = (c: Ctx, col: number) => {
    const field = c.config.columns[col].field;
    const dir = ({ '': 'asc', asc: 'desc', desc: '' } as const)[c.prev.sort.find(d => d.field === field)?.dir ?? ''];
    const sort: SortDescriptor[] = c.config.features.sorting === 'multiple' ? c.prev.sort.filter(d => d.field !== field) : [];
    if (dir) { sort.push({ field, dir }); }
    c.next.sort = sort;
    c.intents.push({ type: 'sortChange', sort });
};

/** Show page `to` (0-based, clamped). Nothing happens on the current page. */
export const goToPage = (c: Ctx, to: number) => {
    const take = c.config.features.paging || 0;
    const target = clamp(to, 0, pageCount(c) - 1);
    if (target === page(c, c.prev)) { return; }
    c.next.skip = target * take;
    c.intents.push({ type: 'pageChange', skip: c.next.skip, take });
};

/** The page a pager button or a PageUp/PageDown key leads to (0-based). */
export const pageTarget = (c: Ctx, to: Extract<Input, { type: 'pager' }>['to']): number => {
    const current = page(c, c.prev);
    return to === 'first' ? 0 : to === 'last' ? pageCount(c) - 1 : to === 'prev' ? current - 1 : to === 'next' ? current + 1 : to - 1;
};

export const raiseItemChange = (c: Ctx, cell: Cell, value: string) =>
    c.intents.push({ type: 'itemChange', id: idAt(c, cell.r), field: c.config.columns[cell.c].field, value });

// ---------- targets ----------

/** The matrix spans thead + tbody: ArrowUp from the first data row enters the header (KR). */
export const arrowTarget = (c: Ctx, from: Cell, key: string): Cell => ({
    r: clamp(from.r + (key === 'ArrowDown' ? 1 : key === 'ArrowUp' ? -1 : 0), 0, lastRow(c)),
    c: clamp(from.c + (key === 'ArrowRight' ? 1 : key === 'ArrowLeft' ? -1 : 0), 0, lastCol(c))
});

export const homeEndTarget = (c: Ctx, from: Cell, key: string, ctrl?: boolean): Cell =>
    ctrl
        ? key === 'Home' ? { r: c.config.headerRows, c: 0 } : { r: lastRow(c), c: lastCol(c) }
        : { r: from.r, c: key === 'Home' ? 0 : lastCol(c) };

/** Shift+ArrowUp/Down select the row the arrow lands on; Space/Enter select the target row.
 * KR passes -1 / n through to slice(); clamping is a simplification (unverified edge, CONTRACT.md). */
export const keyRow = (c: Ctx, from: Cell, key: string) =>
    clamp(from.r - c.config.headerRows + (key === 'ArrowDown' ? 1 : key === 'ArrowUp' ? -1 : 0), 0, c.rows.length - 1);
