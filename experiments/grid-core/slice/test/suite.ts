import { afterEach, describe, expect, it } from 'vitest';
import { userEvent } from '@vitest/browser/context';
import { without } from '../src/core';
import type { AnyRule, Features } from '../src/core';
import type { Fixture } from './fixtures/data';

// THE suite. One definition, run unchanged against every implementation (see *.test.ts entries, one per toolchain).
// Runs in real Chromium with real (Playwright) input.
// Assertions are DOM-only: activeElement, k-selected on rows, k-grid-edit-cell, editor value.
// Cells are located by table structure, never by implementation-specific attributes.

// Cmd on macOS (Ctrl+click is a right-click there); both implementations accept ctrlKey || metaKey.
const MOD = navigator.platform.startsWith('Mac') ? 'Meta' : 'Control';
// Put the caret at the end without a key press (End inside the editor is quirk Q3).
const caretToEnd = (input: HTMLInputElement) => input.setSelectionRange(input.value.length, input.value.length);

// State may settle a tick later (KR re-focuses the cell after the edit cell re-renders; KA opens the editor
// on Enter asynchronously). Contracts don't model timing, so focus and edit state are polled.
const expectFocus = (el: () => Element | null) => expect.poll(() => document.activeElement === el()).toBe(true);

const ALL: Features = { navigation: true, selection: 'multiple', editing: true, sorting: 'single', paging: false };

export const runSuite = (fixture: Fixture) => {
    const titles = new Set<string>();
    const test = (title: string, fn: () => Promise<void>) => {
        titles.add(title);
        (fixture.divergences?.[title] ? it.fails : it)(title, fn);
    };
    let teardown: (() => void) | undefined;
    let container: HTMLElement | undefined;
    afterEach(() => {
        teardown?.();
        container?.remove();
        teardown = container = undefined;
    });

    const setup = async (features: Partial<Features> = {}, rules?: AnyRule[]) => {
        const user = userEvent;
        const host = container = document.body.appendChild(document.createElement('div'));
        teardown = await fixture.mount(host, { features: { ...ALL, ...features }, rules });
        const rows = () => Array.from(host.querySelectorAll<HTMLTableRowElement>('tbody > tr'));
        const cell = (r: number, c: number): HTMLElement => r === 0
            ? host.querySelectorAll<HTMLElement>('thead > tr > th')[c]
            : rows()[r - 1].querySelectorAll<HTMLElement>(':scope > td')[c];
        const selectedRows = () => rows().flatMap((tr, i) => (tr.classList.contains('k-selected') ? [ i + 1 ] : []));
        const editCells = () => Array.from(host.querySelectorAll('.k-grid-edit-cell'));
        const editor = () => host.querySelector<HTMLInputElement>('.k-grid-edit-cell input');
        // Sorting is observed through the rendered order and the header: aria-sort (KA omits it when unsorted) and .k-sort-order.
        const colText = (c: number) => rows().map((_, i) => {
            const td = cell(i + 1, c);
            return td.querySelector('input')?.value ?? td.textContent;
        });
        const ariaSort = (c: number) => cell(0, c).getAttribute('aria-sort') ?? 'none';
        const sortOrder = (c: number) => cell(0, c).querySelector('.k-sort-order')?.textContent ?? null;
        const clickHeader = (c: number) => user.click(cell(0, c).querySelector('.k-column-title') ?? cell(0, c));
        // Paging is observed through the rows and the pager: page buttons by their number, nav buttons in spec order
        // (first, previous, next, last), the current page by aria-current (pager spec @aria).
        const pageButton = (n: number) => Array.from(host.querySelectorAll<HTMLElement>('.k-pager-numbers button')).find(b => b.textContent?.trim() === String(n))!;
        const pagerNav = (which: 'first' | 'previous' | 'next' | 'last') =>
            host.querySelectorAll<HTMLElement>('.k-pager-nav')[[ 'first', 'previous', 'next', 'last' ].indexOf(which)];
        const currentPage = () => host.querySelector('.k-pager-numbers [aria-current="page"]')?.textContent?.trim() ?? null;
        return { user, cell, selectedRows, editCells, editor, colText, ariaSort, sortOrder, clickHeader, pageButton, pagerNav, currentPage };
    };

    describe('navigation', () => {
        test('Tab enters on the first data cell; arrows move real focus; ArrowUp reaches the header', async () => {
            const { user, cell } = await setup({ selection: false, editing: false });
            await user.tab();
            await user.tab();
            await expectFocus(() => cell(1, 0));
            await user.keyboard('{ArrowRight}{ArrowUp}');
            await expectFocus(() => cell(0, 1));
            expect(cell(0, 1).tagName).toBe('TH');
            await user.keyboard('{Control>}{End}{/Control}');
            await expectFocus(() => cell(4, 2));
            expect(cell(4, 2).tabIndex).toBe(0);
            expect(cell(1, 0).tabIndex).toBe(-1);
        });

        test('without navigation cells are not focusable', async () => {
            const { cell } = await setup({ navigation: false, selection: false, editing: false });
            expect(cell(1, 0).hasAttribute('tabindex')).toBe(false);
        });
    });

    describe('selection', () => {
        test('click / Ctrl+click / Shift+click', async () => {
            const { user, cell, selectedRows } = await setup({ editing: false });
            await user.click(cell(2, 0));
            expect(selectedRows()).toEqual([ 2 ]);
            await user.keyboard(`{${MOD}>}`);
            await user.click(cell(4, 0));
            await user.keyboard(`{/${MOD}}`);
            expect(selectedRows()).toEqual([ 2, 4 ]);
            await user.keyboard('{Shift>}');
            await user.click(cell(1, 0));
            await user.keyboard('{/Shift}');
            expect(selectedRows()).toEqual([ 1, 2, 3, 4 ]);
        });

        test('Space and Shift+ArrowDown on the focused cell', async () => {
            const { user, cell, selectedRows } = await setup({ editing: false });
            cell(2, 0).focus();
            await user.keyboard(' ');
            await user.keyboard('{Shift>}{ArrowDown}{/Shift}');
            expect(selectedRows()).toEqual([ 2, 3 ]);
            await expectFocus(() => cell(3, 0));
        });
    });

    describe('in-cell editing', () => {
        test('click opens an editor with focus; typing goes through the consumer; Escape closes and keeps the value', async () => {
            const { user, cell, editCells, editor } = await setup({ selection: false });
            await user.click(cell(1, 1));
            await expect.poll(editCells).toEqual([ cell(1, 1) ]);
            await expectFocus(() => editor());
            caretToEnd(editor()!);
            await user.keyboard('!');
            expect(editor()!.value).toBe('Chai!');
            await user.keyboard('{Escape}');
            await expect.poll(editCells).toEqual([]);
            await expectFocus(() => cell(1, 1));
            expect(cell(1, 1).textContent).toBe('Chai!');
        });

        test('Enter opens, Enter moves down, Tab skips the read-only column and wraps', async () => {
            const { user, cell, editCells } = await setup({ selection: false });
            cell(1, 2).focus();
            await user.keyboard('{Enter}');
            await expect.poll(editCells).toEqual([ cell(1, 2) ]);
            await user.keyboard('{Enter}');
            await expect.poll(editCells).toEqual([ cell(2, 2) ]);
            await user.keyboard('{Tab}');
            await expect.poll(editCells).toEqual([ cell(3, 1) ]);
            await user.keyboard('{Shift>}{Tab}{/Shift}');
            await expect.poll(editCells).toEqual([ cell(2, 2) ]);
        });

        test('Tab past the last editable cell closes the editor and focuses the cell', async () => {
            const { user, cell, editCells } = await setup({ selection: false });
            await user.click(cell(4, 2));
            await user.keyboard('{Tab}');
            await expect.poll(editCells).toEqual([]);
            await expectFocus(() => cell(4, 2));
        });
    });

    describe('sorting', () => {
        const NAME = 1, PRICE = 2;

        test('clicking a header cycles ascending, descending, unsorted', async () => {
            const { colText, ariaSort, clickHeader } = await setup({ selection: false, editing: false });
            expect(ariaSort(NAME)).toBe('none');
            await clickHeader(NAME);
            await expect.poll(() => colText(NAME)).toEqual([ 'Aniseed', 'Chai', 'Chang', 'Ikura' ]);
            expect(ariaSort(NAME)).toBe('ascending');
            await clickHeader(NAME);
            await expect.poll(() => colText(NAME)).toEqual([ 'Ikura', 'Chang', 'Chai', 'Aniseed' ]);
            expect(ariaSort(NAME)).toBe('descending');
            await clickHeader(NAME);
            await expect.poll(() => colText(NAME)).toEqual([ 'Chai', 'Chang', 'Aniseed', 'Ikura' ]);
            expect(ariaSort(NAME)).toBe('none');
        });

        test('single mode: sorting another column replaces the sort', async () => {
            const { colText, ariaSort, clickHeader } = await setup({ selection: false, editing: false });
            await clickHeader(NAME);
            await clickHeader(PRICE);
            await expect.poll(() => colText(NAME)).toEqual([ 'Aniseed', 'Chai', 'Ikura', 'Chang' ]);
            expect([ ariaSort(NAME), ariaSort(PRICE) ]).toEqual([ 'none', 'ascending' ]);
        });

        test('multiple mode: plain clicks add columns with order numbers; unsorting one removes it', async () => {
            const { colText, ariaSort, sortOrder, clickHeader } = await setup({ selection: false, editing: false, sorting: 'multiple' });
            await clickHeader(PRICE);
            expect(sortOrder(PRICE)).toBeNull();
            await clickHeader(NAME);
            await clickHeader(NAME);
            await expect.poll(() => colText(NAME)).toEqual([ 'Aniseed', 'Ikura', 'Chai', 'Chang' ]);
            expect([ sortOrder(PRICE), sortOrder(NAME) ]).toEqual([ '1', '2' ]);
            await clickHeader(PRICE);
            await clickHeader(PRICE);
            await expect.poll(() => colText(NAME)).toEqual([ 'Ikura', 'Chang', 'Chai', 'Aniseed' ]);
            expect([ ariaSort(PRICE), ariaSort(NAME), sortOrder(NAME) ]).toEqual([ 'none', 'descending', null ]);
        });

        test('Enter on a focused header cell sorts; focus stays on it', async () => {
            const { user, cell, colText, ariaSort } = await setup({ selection: false, editing: false });
            cell(0, NAME).focus();
            await user.keyboard('{Enter}');
            await expect.poll(() => colText(NAME)).toEqual([ 'Aniseed', 'Chai', 'Chang', 'Ikura' ]);
            expect(ariaSort(NAME)).toBe('ascending');
            await expectFocus(() => cell(0, NAME));
        });

        test('without sorting, a header click changes nothing', async () => {
            const { colText, cell, clickHeader } = await setup({ selection: false, editing: false, sorting: false });
            await clickHeader(NAME);
            expect(colText(NAME)).toEqual([ 'Chai', 'Chang', 'Aniseed', 'Ikura' ]);
            expect(cell(0, NAME).classList.contains('k-sorted')).toBe(false);
        });
    });

    describe('cross-feature', () => {
        test('a click selects the row AND opens the editor', async () => {
            const { user, cell, selectedRows, editCells } = await setup();
            await user.click(cell(3, 1));
            expect(selectedRows()).toEqual([ 3 ]);
            await expect.poll(editCells).toEqual([ cell(3, 1) ]);
        });

        test('Ctrl+click inside the editor does not toggle selection', async () => {
            const { user, cell, selectedRows, editor } = await setup();
            await user.click(cell(3, 1));
            await user.keyboard(`{${MOD}>}`);
            await user.click(editor()!);
            await user.keyboard(`{/${MOD}}`);
            expect(selectedRows()).toEqual([ 3 ]);
        });

        test('Space and Shift+ArrowDown in the editor type / move the caret instead of selecting', async () => {
            const { user, cell, selectedRows, editor } = await setup();
            await user.click(cell(2, 1));
            caretToEnd(editor()!);
            await user.keyboard(' {Shift>}{ArrowDown}{/Shift}');
            expect(selectedRows()).toEqual([ 2 ]);
            expect(editor()!.value).toBe('Chang ');
            await expectFocus(() => editor());
        });

        test('Enter on a cell edits and selects; Enter in the editor moves the editor but not the selection', async () => {
            const { user, cell, selectedRows, editCells } = await setup();
            cell(1, 1).focus();
            await user.keyboard('{Enter}');
            expect(selectedRows()).toEqual([ 1 ]);
            await user.keyboard('{Enter}');
            await expect.poll(editCells).toEqual([ cell(2, 1) ]);
            expect(selectedRows()).toEqual([ 1 ]);
        });

        test('QUIRK: clicking a read-only cell closes the editor', async () => {
            const { user, cell, editCells } = await setup();
            await user.click(cell(1, 1));
            await user.click(cell(2, 0));
            await expect.poll(editCells).toEqual([]);
        });

        test('QUIRK: End in the editor moves grid focus to the last cell while the editor stays open', async () => {
            const { user, cell, editCells } = await setup();
            await user.click(cell(2, 1));
            await user.keyboard('{End}');
            await expectFocus(() => cell(2, 2));
            await expect.poll(editCells).toEqual([ cell(2, 1) ]);
        });

        it.runIf(fixture.ownRules)('…and dropping the quirk rule keeps it open', async () => {
            const { user, cell, editCells, selectedRows } = await setup({}, without([ 'EDT-press-non-editable' ]));
            await user.click(cell(1, 1));
            await user.click(cell(2, 0));
            await expect.poll(editCells).toEqual([ cell(1, 1) ]);
            expect(selectedRows()).toEqual([ 2 ]);
        });
    });

    describe('cross-feature: sorting', () => {
        test('selection follows the data item across a sort', async () => {
            const { user, cell, selectedRows, clickHeader } = await setup({ editing: false });
            await user.click(cell(2, 0)); // Chang
            await clickHeader(1);
            await expect.poll(selectedRows).toEqual([ 3 ]);
        });

        test('sorting while an editor is open keeps the editor on its data item', async () => {
            const { user, cell, editCells, editor, colText, clickHeader } = await setup({ selection: false });
            await user.click(cell(1, 1)); // Chai
            await expect.poll(editCells).toEqual([ cell(1, 1) ]);
            await clickHeader(1);
            await expect.poll(() => colText(1)).toEqual([ 'Aniseed', 'Chai', 'Chang', 'Ikura' ]);
            await expect.poll(editCells).toEqual([ cell(2, 1) ]);
            expect(editor()!.value).toBe('Chai');
        });

        // DECISION (open): KR re-sorts live but loses focus, KA never re-sorts until the next sort. This is our core's answer.
        test('DECISION: typing in the sorted column re-sorts live; the editor follows the item and keeps focus and value', async () => {
            const { user, cell, editor, colText, clickHeader } = await setup({ selection: false });
            await clickHeader(1);
            await user.click(cell(1, 1)); // Aniseed
            editor()!.select();
            await user.keyboard('Zed');
            await expect.poll(() => colText(1)).toEqual([ 'Chai', 'Chang', 'Ikura', 'Zed' ]);
            await expectFocus(() => editor());
        });
    });

    describe('paging', () => {
        const NAME = 1;

        test('the pager shows the first page; page, Next, Previous, Last and First buttons change it', async () => {
            const { user, colText, pageButton, pagerNav, currentPage } = await setup({ paging: 2, selection: false, editing: false });
            expect(colText(NAME)).toEqual([ 'Chai', 'Chang' ]);
            expect(currentPage()).toBe('1');
            await user.click(pageButton(2));
            await expect.poll(() => colText(NAME)).toEqual([ 'Aniseed', 'Ikura' ]);
            expect(currentPage()).toBe('2');
            await user.click(pagerNav('previous'));
            await expect.poll(() => colText(NAME)).toEqual([ 'Chai', 'Chang' ]);
            await user.click(pagerNav('next'));
            await expect.poll(currentPage).toBe('2');
            await user.click(pagerNav('first'));
            await expect.poll(currentPage).toBe('1');
            await user.click(pagerNav('last'));
            await expect.poll(currentPage).toBe('2');
        });

        test('PageDown / PageUp on a focused data cell change the page; focus stays on the cell', async () => {
            const { user, cell, colText } = await setup({ paging: 2, selection: false, editing: false });
            cell(1, 0).focus();
            await user.keyboard('{PageDown}');
            await expect.poll(() => colText(NAME)).toEqual([ 'Aniseed', 'Ikura' ]);
            await expectFocus(() => cell(1, 0));
            await user.keyboard('{PageUp}');
            await expect.poll(() => colText(NAME)).toEqual([ 'Chai', 'Chang' ]);
        });

        test('sorting keeps the current page', async () => {
            const { user, colText, clickHeader, pageButton, currentPage } = await setup({ paging: 2, selection: false, editing: false });
            await user.click(pageButton(2));
            await clickHeader(NAME);
            await expect.poll(() => colText(NAME)).toEqual([ 'Chang', 'Ikura' ]);
            expect(currentPage()).toBe('2');
        });
    });

    describe('cross-feature: paging', () => {
        test('selection follows the data item across pages', async () => {
            const { user, cell, selectedRows, pageButton } = await setup({ paging: 2, editing: false });
            await user.click(cell(1, 0)); // Chai
            await user.click(pageButton(2));
            await expect.poll(selectedRows).toEqual([]);
            await user.click(pageButton(1));
            await expect.poll(selectedRows).toEqual([ 1 ]);
        });

        test('DECISION: Shift+click on another page selects the range across pages', async () => {
            const { user, cell, selectedRows, pageButton } = await setup({ paging: 2, editing: false });
            await user.click(cell(2, 0)); // Chang
            await user.click(pageButton(2));
            await user.keyboard('{Shift>}');
            await user.click(cell(1, 0)); // Aniseed
            await user.keyboard('{/Shift}');
            await expect.poll(selectedRows).toEqual([ 1 ]);
            await user.click(pageButton(1));
            await expect.poll(selectedRows).toEqual([ 2 ]);
        });

        test('DECISION: changing page while editing: the editor stays with its item and is back on return', async () => {
            const { user, cell, editCells, editor, pageButton } = await setup({ paging: 2, selection: false });
            await user.click(cell(1, 1)); // Chai
            await expect.poll(editCells).toEqual([ cell(1, 1) ]);
            await user.click(pageButton(2));
            await expect.poll(editCells).toEqual([]);
            await user.click(pageButton(1));
            await expect.poll(editCells).toEqual([ cell(1, 1) ]);
            expect(editor()!.value).toBe('Chai');
        });
    });

    it.runIf(fixture.divergences)('every listed divergence names a test of this suite', () => {
        expect(Object.keys(fixture.divergences!).filter(t => !titles.has(t))).toEqual([]);
    });
};
