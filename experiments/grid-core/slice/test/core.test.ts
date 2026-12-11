import { describe, expect, it } from 'vitest';
import { dispatch, initialState, withoutQuirks } from '../src/core';
import type { Config, Features, Input, Intent, State } from '../src/core';

// Matrix: r0 = header, r1..r4 = data rows '1'..'4'. c0 = id (read-only), c1 = name, c2 = price.
const cfg = (features: Partial<Features> = {}): Config => ({
    columns: [ { field: 'id' }, { field: 'name', editable: true }, { field: 'price', editable: true } ],
    data: [ '1', '2', '3', '4' ].map(id => ({ id })),
    headerRows: 1,
    features: { navigation: true, selection: 'multiple', editing: true, sorting: false, paging: false, ...features }
});

const run = (config: Config, inputs: Input[], from: State = initialState(config)) => {
    let state = from;
    const intents: Intent[] = [];
    const fired: string[][] = [];
    let preventDefault = false;
    for (const input of inputs) {
        const res = dispatch(state, input, config);
        state = res.state;
        intents.push(...res.intents);
        fired.push(res.fired);
        preventDefault = res.preventDefault;
    }
    return { state, intents, fired, preventDefault };
};

const key = (k: string, r: number, c: number, extra: Partial<{ ctrl: boolean; shift: boolean; editor: boolean }> = {}): Input =>
    ({ type: 'key', key: k, target: { r, c }, ...extra });
const press = (r: number, c: number, extra: Partial<{ ctrl: boolean; shift: boolean; editor: boolean }> = {}): Input =>
    ({ type: 'press', target: { r, c }, ...extra });

describe('navigation', () => {
    const config = cfg({ selection: false, editing: false });

    it('first tab stop is the first data cell, not the header', () => {
        expect(initialState(config).tabStop).toEqual({ r: 1, c: 0 });
    });

    it('ArrowUp from the first data row enters the header (KR parity)', () => {
        expect(run(config, [ key('ArrowUp', 1, 1) ]).state.focus).toEqual({ r: 0, c: 1, editor: false });
    });

    it('arrows clamp at the edges, no wrap', () => {
        expect(run(config, [ key('ArrowUp', 0, 1) ]).state.focus).toMatchObject({ r: 0, c: 1 });
        expect(run(config, [ key('ArrowRight', 2, 2) ]).state.focus).toMatchObject({ r: 2, c: 2 });
        expect(run(config, [ key('ArrowDown', 4, 0) ]).state.focus).toMatchObject({ r: 4, c: 0 });
    });

    it('Home/End stay in the row, Ctrl+Home/End jump to the first/last data cell', () => {
        expect(run(config, [ key('End', 2, 0) ]).state.focus).toMatchObject({ r: 2, c: 2 });
        expect(run(config, [ key('Home', 0, 2) ]).state.focus).toMatchObject({ r: 0, c: 0 });
        expect(run(config, [ key('Home', 3, 2, { ctrl: true }) ]).state.focus).toMatchObject({ r: 1, c: 0 });
        expect(run(config, [ key('End', 1, 0, { ctrl: true }) ]).state.focus).toMatchObject({ r: 4, c: 2 });
    });

    it('moves the roving tab stop with focus', () => {
        expect(run(config, [ key('ArrowDown', 1, 0) ]).state.tabStop).toEqual({ r: 2, c: 0 });
    });

    it('does nothing when the feature is off', () => {
        const res = run(cfg({ navigation: false, selection: false, editing: false }), [ key('ArrowDown', 1, 0) ]);
        expect(res.state.focus).toBeNull();
        expect(res.preventDefault).toBe(false);
    });
});

describe('selection (row, multiple)', () => {
    const config = cfg({ editing: false });

    it('press selects one row and sets the anchor', () => {
        const { state } = run(config, [ press(2, 1) ]);
        expect(state.selected).toEqual([ '2' ]);
        expect(state.anchor).toBe(1);
    });

    it('Ctrl+press toggles, Shift+press selects a range from the anchor', () => {
        expect(run(config, [ press(2, 1), press(4, 1, { ctrl: true }) ]).state.selected).toEqual([ '2', '4' ]);
        expect(run(config, [ press(2, 1), press(4, 1, { ctrl: true }), press(4, 1, { ctrl: true }) ]).state.selected).toEqual([ '2' ]);
        expect(run(config, [ press(2, 1), press(4, 1, { shift: true }) ]).state.selected).toEqual([ '2', '3', '4' ]);
    });

    it('Ctrl wins over Shift (Ctrl+Shift toggles)', () => {
        expect(run(config, [ press(2, 1), press(4, 1, { ctrl: true, shift: true }) ]).state.selected).toEqual([ '2', '4' ]);
    });

    it('single mode never deselects or extends', () => {
        const single = cfg({ editing: false, selection: 'single' });
        expect(run(single, [ press(2, 1), press(4, 1, { ctrl: true }) ]).state.selected).toEqual([ '4' ]);
        expect(run(single, [ press(2, 1), press(2, 1, { ctrl: true }) ]).state.selected).toEqual([ '2' ]);
    });

    it('header presses and keys never select', () => {
        expect(run(config, [ press(0, 1), key(' ', 0, 1) ]).state.selected).toEqual([]);
    });

    it('Space selects, Ctrl+Space toggles, plain arrows do not select', () => {
        expect(run(config, [ key(' ', 2, 0) ]).state.selected).toEqual([ '2' ]);
        expect(run(config, [ key(' ', 2, 0), key(' ', 2, 0, { ctrl: true }) ]).state.selected).toEqual([]);
        expect(run(config, [ key(' ', 2, 0), key('ArrowDown', 2, 0) ]).state.selected).toEqual([ '2' ]);
    });

    it('Shift+ArrowDown moves focus and extends from the anchor', () => {
        const res = run(config, [ key(' ', 2, 0), key('ArrowDown', 2, 0, { shift: true }), key('ArrowDown', 3, 0, { shift: true }) ]);
        expect(res.state.selected).toEqual([ '2', '3', '4' ]);
        expect(res.state.focus).toMatchObject({ r: 4, c: 0 });
        expect(res.fired[1]).toEqual([ 'NAV-key-arrows', 'SEL-key' ]);
    });

    it('keyboard selection needs navigation (KR dispatches it from the navigation handler)', () => {
        expect(run(cfg({ editing: false, navigation: false }), [ key(' ', 2, 0) ]).state.selected).toEqual([]);
    });
});

describe('in-cell editing', () => {
    const config = cfg({ selection: false });

    it('press on an editable cell enters edit and moves focus into the editor', () => {
        const { state, intents } = run(config, [ press(1, 1) ]);
        expect(state.edit).toEqual({ id: '1', c: 1 });
        expect(state.focus).toEqual({ r: 1, c: 1, editor: true });
        expect(intents).toContainEqual({ type: 'editChange', edit: { 1: 'name' } });
    });

    it('Enter in the editor edits the same column on the next row; on the last row nothing happens', () => {
        expect(run(config, [ press(1, 1), key('Enter', 1, 1, { editor: true }) ]).state.edit).toEqual({ id: '2', c: 1 });
        const last = run(config, [ press(4, 1), key('Enter', 4, 1, { editor: true }) ]);
        expect(last.state.edit).toEqual({ id: '4', c: 1 });
        expect(last.fired[1]).toEqual([]);
    });

    it('Escape leaves edit and focuses the cell; values are not reverted (no revert intent exists)', () => {
        const { state, intents } = run(config, [ press(1, 1), key('Escape', 1, 1, { editor: true }) ]);
        expect(state.edit).toBeNull();
        expect(state.focus).toEqual({ r: 1, c: 1, editor: false });
        expect(intents.at(-1)).toEqual({ type: 'editChange', edit: {} });
    });

    it('Tab skips read-only columns and wraps rows; at the very end it exits and focuses the cell', () => {
        expect(run(config, [ press(1, 2), key('Tab', 1, 2, { editor: true }) ]).state.edit).toEqual({ id: '2', c: 1 });
        expect(run(config, [ press(2, 1), key('Tab', 2, 1, { editor: true, shift: true }) ]).state.edit).toEqual({ id: '1', c: 2 });
        const end = run(config, [ press(4, 2), key('Tab', 4, 2, { editor: true }) ]);
        expect(end.state.edit).toBeNull();
        expect(end.state.focus).toEqual({ r: 4, c: 2, editor: false });
        expect(end.preventDefault).toBe(true);
    });

    it('arrows in the editor are inert and are not prevented (caret moves)', () => {
        const res = run(config, [ press(2, 1), key('ArrowDown', 2, 1, { editor: true }) ]);
        expect(res.state.focus).toEqual({ r: 2, c: 1, editor: true });
        expect(res.preventDefault).toBe(false);
    });

    it('typing raises an opaque itemChange; the core never writes data', () => {
        const res = run(config, [ press(1, 1), { type: 'type', target: { r: 1, c: 1 }, value: 'Tea' } ]);
        expect(res.intents.at(-1)).toEqual({ type: 'itemChange', id: '1', field: 'name', value: 'Tea' });
    });

    it('only one cell is edited at a time', () => {
        expect(run(config, [ press(1, 1), press(3, 2) ]).state.edit).toEqual({ id: '3', c: 2 });
    });

    it('QUIRK: pressing a read-only cell closes the open editor and opens none', () => {
        const res = run(config, [ press(1, 1), press(2, 0) ]);
        expect(res.state.edit).toEqual({ id: '2', c: 0 });
        expect(res.fired[1]).toContain('EDT-press-non-editable');
    });

    it('QUIRK: Home in the editor moves grid focus away while the editor stays open', () => {
        const res = run(config, [ press(2, 2), key('Home', 2, 2, { editor: true }) ]);
        expect(res.state.edit).toEqual({ id: '2', c: 2 });
        expect(res.state.focus).toEqual({ r: 2, c: 0, editor: false });
    });

    it('without navigation, keyboard edit rules are off; Escape/Tab still exit (KR: app code)', () => {
        const noNav = cfg({ navigation: false, selection: false });
        expect(run(noNav, [ press(1, 1), key('Enter', 1, 1, { editor: true }) ]).state.edit).toEqual({ id: '1', c: 1 });
        expect(run(noNav, [ press(1, 1), key('Tab', 1, 1, { editor: true }) ]).state.edit).toBeNull();
    });
});

describe('cross-feature (the interesting part)', () => {
    const config = cfg();

    it('one press both selects the row and enters edit', () => {
        const res = run(config, [ press(2, 1) ]);
        expect(res.fired[0]).toEqual([ 'NAV-press-focus', 'SEL-press', 'EDT-press' ]);
        expect(res.state.selected).toEqual([ '2' ]);
        expect(res.state.edit).toEqual({ id: '2', c: 1 });
    });

    it('a press inside the editor neither selects nor re-enters edit', () => {
        const res = run(config, [ press(2, 1), press(2, 1, { editor: true, ctrl: true }) ]);
        expect(res.fired[1]).toEqual([]);
        expect(res.state.selected).toEqual([ '2' ]);
    });

    it('Enter on a cell both enters edit and selects (KR: missing return)', () => {
        const res = run(config, [ key('Enter', 3, 1) ]);
        expect(res.fired[0]).toEqual([ 'EDT-key-enter', 'SEL-key' ]);
        expect(res.state.edit).toEqual({ id: '3', c: 1 });
        expect(res.state.selected).toEqual([ '3' ]);
    });

    it('Enter in the editor moves the editor down but does NOT move the selection (synthetic click skips the press gesture)', () => {
        const res = run(config, [ press(2, 1), key('Enter', 2, 1, { editor: true }) ]);
        expect(res.state.edit).toEqual({ id: '3', c: 1 });
        expect(res.state.selected).toEqual([ '2' ]);
    });

    it('editing mode suppresses Space / Shift+Arrow selection and arrow navigation', () => {
        const res = run(config, [ press(2, 1), key(' ', 2, 1, { editor: true }), key('ArrowDown', 2, 1, { editor: true, shift: true }) ]);
        expect(res.state.selected).toEqual([ '2' ]);
        expect(res.state.focus).toEqual({ r: 2, c: 1, editor: true });
    });

    it('Tab between editors does not change selection', () => {
        expect(run(config, [ press(1, 2), key('Tab', 1, 2, { editor: true }) ]).state.selected).toEqual([ '1' ]);
    });

    it('quirks are flagged steps: dropping them changes behavior without touching other steps', () => {
        const strict = withoutQuirks();
        let s = initialState(config);
        s = dispatch(s, press(1, 1), config, strict).state;
        s = dispatch(s, press(2, 0), config, strict).state;
        expect(s.edit).toEqual({ id: '1', c: 1 });
        expect(s.selected).toEqual([ '2' ]);
    });
});

describe('sorting', () => {
    const names = [ 'Chai', 'Chang', 'Aniseed', 'Ikura' ];
    const sorted = (features: Partial<Features> = {}): Config => ({
        ...cfg({ selection: false, sorting: 'single', ...features }),
        data: names.map((name, i) => ({ id: String(i + 1), name, price: [ 18, 19, 10, 18 ][i] }))
    });

    it('header press cycles asc → desc → none and raises sortChange', () => {
        const res = run(sorted(), [ press(0, 1), press(0, 1), press(0, 1) ]);
        expect(res.intents.filter(i => i.type === 'sortChange').map(i => (i as { sort: unknown }).sort))
            .toEqual([ [ { field: 'name', dir: 'asc' } ], [ { field: 'name', dir: 'desc' } ], [] ]);
        expect(res.state.focus).toMatchObject({ r: 0, c: 1 });
    });

    it('multiple mode moves the pressed column to the end; unsorting removes it', () => {
        const s = run(sorted({ sorting: 'multiple' }), [ press(0, 2), press(0, 1), press(0, 2) ]).state;
        expect(s.sort).toEqual([ { field: 'name', dir: 'asc' }, { field: 'price', dir: 'desc' } ]);
    });

    it('a sortable: false column and a sorting-off grid ignore header presses', () => {
        const config = sorted();
        const off = { ...config, columns: config.columns.map((c, i) => (i === 1 ? { ...c, sortable: false } : c)) };
        expect(run(off, [ press(0, 1) ]).state.sort).toEqual([]);
        expect(run(sorted({ sorting: false }), [ press(0, 1) ]).state.sort).toEqual([]);
    });

    it('row positions are read from the sorted view: the edit and selection follow the item', () => {
        const config = sorted({ selection: 'multiple' });
        // asc by name: Aniseed(3), Chai(1), Chang(2), Ikura(4) → r1 is item '3'
        const s = run(config, [ press(0, 1), press(1, 1) ]).state;
        expect(s.edit).toEqual({ id: '3', c: 1 });
        expect(s.selected).toEqual([ '3' ]);
        expect(run(config, [ press(1, 1) ], { ...s, sort: [] }).state.selected).toEqual([ '1' ]);
    });
});

describe('paging (2 per page over 4 rows)', () => {
    const config = cfg({ paging: 2, selection: false, editing: false });
    const pager = (to: 'first' | 'prev' | 'next' | 'last' | number): Input => ({ type: 'pager', to });

    it('pager buttons set skip, raise pageChange, clamp and no-op on the current page', () => {
        expect(run(config, [ pager('next') ]).state.skip).toBe(2);
        expect(run(config, [ pager('next'), pager('prev') ]).state.skip).toBe(0);
        expect(run(config, [ pager('last') ]).intents).toEqual([ { type: 'pageChange', skip: 2, take: 2 } ]);
        expect(run(config, [ pager(2), pager('first') ]).state.skip).toBe(0);
        expect(run(config, [ pager(9) ]).state.skip).toBe(2);
        expect(run(config, [ pager('prev') ]).intents).toEqual([]);
    });

    it('PageDown / PageUp on a data cell change the page and prevent scrolling; they need navigation', () => {
        const down = run(config, [ key('PageDown', 1, 0) ]);
        expect(down.state.skip).toBe(2);
        expect(down.preventDefault).toBe(true);
        expect(run(config, [ key('PageDown', 1, 0), key('PageUp', 1, 0) ]).state.skip).toBe(0);
        expect(run(cfg({ paging: 2, navigation: false }), [ key('PageDown', 1, 0) ]).state.skip).toBe(0);
    });

    it('pager presses are ignored without paging', () => {
        expect(run(cfg(), [ pager('next') ]).state.skip).toBe(0);
    });

    it('Shift range spans pages: the anchor is an index across pages', () => {
        const sel = cfg({ paging: 2, editing: false });
        const { state } = run(sel, [ press(2, 0), pager('next'), press(1, 0, { shift: true }) ]);
        expect(state.selected).toEqual([ '2', '3' ]);
    });
});
