import { GridHeaderCell, GridDataRow, GridFilterRow } from '@specs/grid';
import { TableTd } from '@specs/table';
import { behavior, compose, on, key, pointer, intent, focus, select, part } from '../runtime/define';

/*
 * Parts are official kendo-themes specs; selectors come from their `.className`, never hand-written.
 * `.requires()` is copied from the spec's `@feature` rows (Gates); `checkFeatures` fails on any mismatch (RFC D14).
 */
const CELL = part({ TableTd, GridHeaderCell });
const ROW = part({ GridDataRow });
const FILTER_CELL = part.within({ GridFilterRow }, { TableTd });

/**
 * Grid, component layer: navigation + row selection.
 * Extracted literally from kendo-themes/packages/html/src/grid/grid.spec.tsx (@keyboard / @ux), RFC D12.
 * Duplicate keys are cited by occurrence: `Space#1` (row selection) vs `Space#2` (cell selection).
 *
 * Not extracted (outside the slice): PageUp/PageDown, Ctrl/Cmd+ArrowUp/Down, F2, Delete, Shift range selection,
 * cell selection, sorting, column menu, grouping, reorder, resize; Enter in InCell edit / hierarchy / grouping cells.
 */
export const gridBehavior = behavior('grid', 'component', {
    rows: 'tr[role="row"]',
    cells: CELL.selector,
    focusModel: 'roving',
    selectable: ROW.selector,
    dataRows: ROW.selector,
    parts: { 'cell': CELL, 'row': ROW, 'filter cell': FILTER_CELL }
}, [
    // navigation
    on(key('ArrowRight')).at(CELL).then(focus('nextCell')).requires('navigation').source({ keyboard: 'ArrowRight' }),
    on(key('ArrowLeft')).at(CELL).then(focus('prevCell')).requires('navigation').source({ keyboard: 'ArrowLeft' }),
    on(key('ArrowDown')).at(CELL).then(focus('next')).requires('navigation').source({ keyboard: 'ArrowDown#1' }),
    on(key('ArrowUp')).at(CELL).then(focus('prev')).requires('navigation').source({ keyboard: 'ArrowUp#1' }),
    on(key('Home')).at(CELL).then(focus('rowStart')).requires('navigation').source({ keyboard: 'Home' }),
    on(key('End')).at(CELL).then(focus('rowEnd')).requires('navigation').source({ keyboard: 'End' }),
    on(key('Mod+Home')).at(CELL).then(focus('gridStart')).requires('navigation').source({ keyboard: 'Control/Cmd(Mac) + Home' }),
    on(key('Mod+End')).at(CELL).then(focus('gridEnd')).requires('navigation').source({ keyboard: 'Control/Cmd(Mac) + End' }),

    // "If the cell contains a focusable elements - focus moves to the first focusable element inside."
    on(key('Enter')).at(CELL).then(focus('inner')).requires('navigation').source({ keyboard: 'Enter#1' }),
    // "If focus is on an element inside a cell, returns the focus back to the cell."
    on(key('Escape')).at(CELL).then(focus('target')).requires('navigation').source({ keyboard: 'Escape#1' }),

    // row selection
    on(key('Space')).at(CELL).then(select('focused')).raise('selectionchange')
        .requires('navigation', 'selection').source({ keyboard: 'Space#1' }),
    on(key('Ctrl+Space')).at(CELL).then(select('focused', 'toggle')).raise('selectionchange')
        .requires('navigation', 'selection').source({ keyboard: 'Control + Space or Cmd + Enter(MacOS)#1' }),
    on(key('Meta+Enter')).at(CELL).then(select('focused', 'toggle')).raise('selectionchange')
        .requires('navigation', 'selection').source({ keyboard: 'Control + Space or Cmd + Enter(MacOS)#1' }),
    // "Rows can be selected by clicking; multi-select with Ctrl/Shift." (Shift: range, not extracted)
    on(pointer.click).at(ROW).then(select('target')).raise('selectionchange')
        .requires('selection').source({ ux: 'Row selection' }),
    on(pointer.ctrlClick).at(ROW).then(select('target', 'add')).raise('selectionchange')
        .requires('selection').source({ ux: 'Row selection' })
]);

/**
 * Grid ⇄ filter row, composite layer (spec filter-row @keyboard rows + @ux Filtering).
 * Parent -> child: Enter / Escape move focus between the filter cell and its component.
 * Child -> parent: the component's `change` becomes the Grid's `filter` intent; the demo narrows the rows.
 *
 * Not extracted from Enter#8: "All filter row components gain `tabindex=0`. Focus remains trapped inside the filter row."
 */
export const gridFilterRowBehavior = behavior('grid-filter-row', 'composite', gridBehavior.config, [
    on(key('Enter')).at(FILTER_CELL).then(focus('inner')).requires('navigation').source({ keyboard: 'Enter#8' }),
    on(key('Escape')).at(FILTER_CELL).then(focus('target')).requires('navigation').source({ keyboard: 'Escape#8' }),
    on(intent('change')).from(FILTER_CELL).raise('filter').source({ ux: 'Filtering' })
]);

export const gridWithFilterRowBehavior = compose(gridBehavior, gridFilterRowBehavior);
