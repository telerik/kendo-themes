import { rowIds } from './data';
import type { Cell, Config, State } from './types';

// Geometry of the grid as the user sees it: header rows, then the visible data rows. Pure.

export type View = { readonly config: Config; readonly rows: string[] };

export const lastRow = (v: View) => v.config.headerRows + v.rows.length - 1;
export const lastCol = (v: View) => v.config.columns.length - 1;
export const isHeader = (v: View, cell: Cell) => cell.r < v.config.headerRows;
export const isData = (v: View, cell: Cell) => cell.r >= v.config.headerRows && cell.r <= lastRow(v);
export const isEditable = (v: View, cell: Cell) => isData(v, cell) && !!v.config.columns[cell.c]?.editable;
export const isSortable = (v: View, cell: Cell) => isHeader(v, cell) && v.config.columns[cell.c]?.sortable !== false;
export const idAt = (v: View, r: number) => v.rows[r - v.config.headerRows];
/** 0-based current page and page count (1 page without paging). */
export const page = (v: View, s: State) => (v.config.features.paging ? Math.floor(s.skip / v.config.features.paging) : 0);
export const pageCount = (v: View) => (v.config.features.paging ? Math.max(1, Math.ceil(v.config.data.length / v.config.features.paging)) : 1);
export const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

/** The edited cell's current position: the edit is stored by data item, so it follows the item when rows re-order. */
export const editCell = (v: View, s: State): Cell | null => {
    const i = s.edit ? v.rows.indexOf(s.edit.id) : -1;
    return i === -1 ? null : { r: i + v.config.headerRows, c: s.edit!.c };
};

export const editorIn = (v: View, s: State, cell: Cell) => {
    const e = editCell(v, s);
    return !!e && e.r === cell.r && e.c === cell.c && isEditable(v, cell);
};

/** An editor is rendered in that cell (the td has `k-grid-edit-cell`). For adapters. */
export const editorAt = (config: Config, s: State, cell: Cell) => editorIn({ config, rows: rowIds(config, s) }, s, cell);

/** KR getNextEditableCell / getPrevEditableCell: row-major over the data rows, skipping read-only columns. */
export const nextEditable = (v: View, from: Cell, step: 1 | -1): Cell | null => {
    const cols = v.config.columns.length;
    const first = v.config.headerRows * cols;
    const last = (lastRow(v) + 1) * cols - 1;
    for (let i = from.r * cols + from.c + step; i >= first && i <= last; i += step) {
        const cell = { r: Math.floor(i / cols), c: i % cols };
        if (isEditable(v, cell)) { return cell; }
    }
    return null;
};
