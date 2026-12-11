import { arrowTarget, enterEdit, exitEdit, goToPage, homeEndTarget, keyRow, moveFocus, pageTarget, raiseItemChange, select, toggleSort } from './outcomes';
import { isData, isEditable, isSortable, lastRow, nextEditable } from './view';
import type { AnyRule } from './types';

// The grid's behavior: a flat list of rules. Every rule that applies to an input and is enabled runs, in list order.
//   applies = same event (`on`), the key is in `keys`, and `mode` matches (no `mode` = both)
//     editing  = the input comes from the cell whose editor is open
//     browsing = everything else (an editor may still be open in another cell)
//   enabled = its `needs` features are on, its `unless` feature is off, and its `if` holds
// A key that has no rule in a mode does nothing there (e.g. arrows while editing move the caret natively).
// The mode × event chart is computed from this list (`chartOf`), not authored.
// `quirk` marks KR behavior kept for parity but flagged for a decision; `withoutQuirks()` drops them.
// Ids are stable: tests assert them. Sources: KR paths relative to kendo-react-private/packages, KA to kendo-angular-private/libs.

const NAV = 'datatools/src/navigation/TableKeyboardNavigation.tsx';
const SEL = 'datatools/src/selection/utils.ts';
const GCW = 'grid/src/GridClientWrapper.tsx';
const APP = 'apps/examples/src/pages/e2e/grid/editing-state/editing-incell-keyboard/renderers.tsx';
const HDR = 'grid/src/header/client/GridHeaderRowContainer.tsx';
const KAH = 'grid/src/rendering/header/header.component.ts';

const NON_EDITABLE = 'closes the open editor; no new editor renders';

export const rules: AnyRule[] = [
    // ---------- focus ----------
    {
        id: 'NAV-focus', on: 'focus',
        do: c => {
            c.next.focus = { ...c.input.target, editor: !!c.input.editor };
            if (c.config.features.navigation && !c.input.editor) { c.next.tabStop = c.input.target; }
        },
        source: `${NAV}:215-255 (onFocus, roving tabindex)`
    },
    { id: 'NAV-blur', on: 'blur', do: c => { c.next.focus = null; }, source: 'browser focus left the grid' },

    // ---------- press ----------
    {
        id: 'NAV-press-focus', on: 'press', needs: 'navigation', if: c => !c.input.editor, do: c => moveFocus(c, c.input.target),
        source: 'cells have tabindex=-1, so a press focuses them'
    },
    {
        id: 'SEL-press', on: 'press', needs: 'selection',
        // presses inside an editor carry data-prevent-selection
        if: c => isData(c, c.input.target) && !c.input.editor,
        do: c => select(c, c.input.target.r - c.config.headerRows, c.input),
        source: `${SEL}:176+ getSelectedState; editors carry data-prevent-selection (${SEL}:20-31)`
    },
    // the editor keeps the caret: no editing rules on press while editing
    {
        id: 'EDT-press', on: 'press', mode: 'browsing', needs: 'editing', if: c => isEditable(c, c.input.target), do: c => enterEdit(c, c.input.target),
        source: `${GCW}:726-744 cellClick`
    },
    {
        id: 'EDT-press-non-editable', on: 'press', mode: 'browsing', needs: 'editing', quirk: NON_EDITABLE,
        if: c => isData(c, c.input.target) && !isEditable(c, c.input.target),
        do: c => enterEdit(c, c.input.target),
        source: `${GCW}:726-744 cellClick does not check column.editable`
    },
    {
        id: 'SRT-press', on: 'press', mode: 'browsing', needs: 'sorting', if: c => isSortable(c, c.input.target), do: c => toggleSort(c, c.input.target.c),
        source: `${HDR}:21-38 cellClick; ${GCW}:831-850 headerCellClick; KA ${KAH}:480-500 onSortClick`
    },

    // ---------- keys, browsing ----------
    {
        id: 'NAV-key-arrows', on: 'key', keys: 'ArrowUp ArrowDown ArrowLeft ArrowRight', mode: 'browsing', needs: 'navigation', prevent: true,
        do: c => moveFocus(c, arrowTarget(c, c.input.target, c.input.key)),
        source: `${NAV}:494-517; matrix spans thead+tbody (579-639)`
    },
    {
        id: 'NAV-key-home-end', on: 'key', keys: 'Home End', mode: 'browsing', needs: 'navigation', prevent: true,
        do: c => moveFocus(c, homeEndTarget(c, c.input.target, c.input.key, c.input.ctrl)),
        source: `${NAV}:460-492`
    },
    {
        id: 'SRT-key-enter', on: 'key', keys: 'Enter', mode: 'browsing', needs: [ 'navigation', 'sorting' ], prevent: true,
        if: c => isSortable(c, c.input.target) && !c.input.editor,
        do: c => toggleSort(c, c.input.target.c),
        source: `${HDR}:49-51 (Enter on the th); KA ${KAH}:582-585`
    },
    {
        id: 'EDT-key-enter', on: 'key', keys: 'Enter', mode: 'browsing', needs: [ 'navigation', 'editing' ],
        if: c => isEditable(c, c.input.target), do: c => enterEdit(c, c.input.target),
        source: `${NAV}:368-369 synthetic click -> ${GCW}:726 cellClick`
    },
    {
        id: 'EDT-key-enter-non-editable', on: 'key', keys: 'Enter', mode: 'browsing', needs: [ 'navigation', 'editing' ], quirk: NON_EDITABLE,
        if: c => isData(c, c.input.target) && !isEditable(c, c.input.target),
        do: c => enterEdit(c, c.input.target),
        source: `${NAV}:368-369 + ${GCW}:726-744`
    },
    {
        // Enter both edits and selects (KR has no `return` between them); arrows select only with Shift
        id: 'SEL-key', on: 'key', keys: 'ArrowUp ArrowDown ArrowLeft ArrowRight Enter Space', mode: 'browsing', needs: [ 'navigation', 'selection' ], prevent: true,
        if: c => isData(c, c.input.target) && (!!c.input.shift || !c.input.key.startsWith('Arrow')),
        do: c => select(c, keyRow(c, c.input.target, c.input.key), c.input),
        source: `${NAV}:552-566 -> ${GCW}:963-1010 -> ${SEL}:101-175`
    },
    {
        id: 'PGR-key-page', on: 'key', keys: 'PageDown PageUp', mode: 'browsing', needs: [ 'navigation', 'paging' ], prevent: true,
        do: c => goToPage(c, pageTarget(c, c.input.key === 'PageDown' ? 'next' : 'prev')),
        source: 'kendo-themes grid.spec.tsx @keyboard PageDown / PageUp; KA grid/src/navigation/navigation.service.ts:899-927 (KR: not implemented)'
    },

    // ---------- editing ----------
    {
        id: 'EDT-type', on: 'type', mode: 'editing', needs: 'editing', do: c => raiseItemChange(c, c.input.target, c.input.value),
        source: 'GridProps.onItemChange (opaque; the app writes the value)'
    },
    {
        id: 'EDT-key-escape', on: 'key', keys: 'Escape', mode: 'editing', needs: 'navigation',
        do: c => { moveFocus(c, c.input.target); exitEdit(c); },
        source: `${NAV}:348-360 (Grid focuses the cell) + ${APP}:29-33 (app exits edit)`, app: true
    },
    {
        id: 'EDT-key-enter-next-row', on: 'key', keys: 'Enter', mode: 'editing', needs: 'navigation',
        // last row: nothing happens, the editor stays open
        if: c => c.input.target.r < lastRow(c),
        do: c => enterEdit(c, { r: c.input.target.r + 1, c: c.input.target.c }),
        source: `${NAV}:361-373; grid/e2e/editing/incell.kb.test.ts`
    },
    {
        id: 'EDT-key-tab', on: 'key', keys: 'Tab', mode: 'editing', needs: 'navigation', prevent: true,
        do: c => {
            const next = nextEditable(c, c.input.target, c.input.shift ? -1 : 1);
            if (next) { enterEdit(c, next); } else { moveFocus(c, c.input.target); exitEdit(c); }
        },
        source: `${NAV}:381-428; grid/e2e/editing/incell.kb.test.ts (Tab / Shift+Tab)`
    },
    {
        id: 'EDT-key-exit-without-navigation', on: 'key', keys: 'Escape Tab', mode: 'editing', unless: 'navigation',
        do: c => { c.next.focus = null; exitEdit(c); },
        source: `${APP}:29-33`, app: true
    },
    {
        id: 'EDT-key-home-end-leaves-editor', on: 'key', keys: 'Home End', mode: 'editing', needs: 'navigation', prevent: true,
        quirk: 'grid focus jumps to another cell while the editor stays open (code-read, not run)',
        do: c => moveFocus(c, homeEndTarget(c, c.input.target, c.input.key, c.input.ctrl)),
        source: `${NAV}:460-492 (Home/End are not guarded by isInEditMode)`
    },

    // ---------- pager ----------
    {
        id: 'PGR-press', on: 'pager', needs: 'paging', do: c => goToPage(c, pageTarget(c, c.input.to)),
        source: 'kendo-themes pager.spec.tsx @ux Page buttons, Next / Previous, First / Last; KR/KA pageChange'
    }
];
