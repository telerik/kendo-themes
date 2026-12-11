// Prebuilt @angular/* packages are partially compiled; JIT-link them (KA's own source below is AOT-compiled).
import '@angular/compiler';
import 'zone.js';
import '@angular/localize/init'; // KA messages use $localize (KA apps load it as a polyfill)
import { Component, InjectionToken, inject, provideZoneChangeDetection } from '@angular/core';
import { createApplication } from '@angular/platform-browser';
import { FormControl, FormGroup } from '@angular/forms';
import { KENDO_GRID, type CreateFormGroupArgs, type SelectableSettings } from '@progress/kendo-angular-grid';
import { initialData, type Fixture, type PageProps, type Row } from './data';

// Kendo Angular Grid from kendo-angular-private source (AOT-compiled by @analogjs/vite-plugin-angular, like KA's own tests),
// configured like KA's e2e pages apps/examples/.../grid/e2e/a11y-editing-incell.ts and a11y-selection.ts.
// Unlike KR, in-cell editing is a built-in directive (kendoGridInCellEditing): no app code.

const PROPS = new InjectionToken<PageProps>('PageProps');

// A directive can't be applied conditionally, hence two grids. Columns are identical.
@Component({
    selector: 'slice-page',
    standalone: true,
    imports: [ KENDO_GRID ],
    template: `
        <button>before</button>
        @if (features.editing) {
            <kendo-grid [kendoGridBinding]="data" [kendoGridInCellEditing]="createFormGroup"
                [navigable]="features.navigation" [sortable]="sortable" [pageable]="!!features.paging" [pageSize]="features.paging || 0" [selectable]="selectable" kendoGridSelectBy="id" [(selectedKeys)]="selectedKeys">
                <kendo-grid-column field="id" title="Id" [editable]="false"></kendo-grid-column>
                <kendo-grid-column field="name" title="Name"></kendo-grid-column>
                <kendo-grid-column field="price" title="Price"></kendo-grid-column>
            </kendo-grid>
        } @else {
            <kendo-grid [kendoGridBinding]="data"
                [navigable]="features.navigation" [sortable]="sortable" [pageable]="!!features.paging" [pageSize]="features.paging || 0" [selectable]="selectable" kendoGridSelectBy="id" [(selectedKeys)]="selectedKeys">
                <kendo-grid-column field="id" title="Id" [editable]="false"></kendo-grid-column>
                <kendo-grid-column field="name" title="Name"></kendo-grid-column>
                <kendo-grid-column field="price" title="Price"></kendo-grid-column>
            </kendo-grid>
        }
    `
})
class PageComponent {
    public features = inject(PROPS).features;
    public data: Row[] = initialData.map(r => ({ ...r })); // the editing directive writes into data items
    public selectedKeys: string[] = [];
    // Feature mapping (the KA seam). Not `false`: kendoGridSelectBy flips `selectable === false` back to true.
    public selectable: SelectableSettings = { enabled: !!this.features.selection, mode: this.features.selection || 'multiple' };

    // kendoGridBinding sorts the data itself; defaults kept (allowUnsort: true, multiSortKey: 'none').
    public sortable = this.features.sorting ? { mode: this.features.sorting } : false;

    public createFormGroup = ({ dataItem }: CreateFormGroupArgs): FormGroup => new FormGroup({
        id: new FormControl(dataItem.id),
        name: new FormControl(dataItem.name),
        price: new FormControl(dataItem.price)
    });
}

const mount: Fixture['mount'] = async (host, props) => {
    const app = await createApplication({ providers: [ provideZoneChangeDetection(), { provide: PROPS, useValue: props } ] });
    app.bootstrap(PageComponent, host.appendChild(document.createElement('slice-page')));
    return () => app.destroy();
};

export const kendoangular: Fixture = {
    name: 'Kendo Angular',
    mount,
    ownRules: false,
    // Each confirmed by a DOM probe at the failing step (CONTRACT.md, "Parity with Kendo Angular").
    divergences: {
        'Tab enters on the first data cell; arrows move real focus; ArrowUp reaches the header':
            'The single tab stop is the first header cell (th tabindex=0), not the first data cell.',
        'click opens an editor with focus; typing goes through the consumer; Escape closes and keeps the value':
            'Escape discards the edit: kendoGridInCellEditing skips assignValues when originalEvent.code is Escape.',
        'Enter opens, Enter moves down, Tab skips the read-only column and wraps':
            'Enter in the editor commits and closes; focus stays on the same cell (no move down).',
        'Tab past the last editable cell closes the editor and focuses the cell':
            'Tab in the editor closes it and focus falls to <body>; editor-to-editor Tab is demo app code (incell-tab directive).',
        'Enter on a cell edits and selects; Enter in the editor moves the editor but not the selection':
            'Same as above: Enter in the editor commits and stays on the cell.',
        'sorting while an editor is open keeps the editor on its data item':
            'The header click closes the editor (the edit is committed).',
        'DECISION: typing in the sorted column re-sorts live; the editor follows the item and keeps focus and value':
            'Never re-sorts on edit, not even after commit: kendoGridInCellEditing mutates the item in place and kendoGridBinding '
            + 'does not re-process, so the order stays stale until the next sort change.',
        'QUIRK: End in the editor moves grid focus to the last cell while the editor stays open':
            'No quirk Q3: End stays in the editor (caret to end); grid focus does not move.',
        'PageDown / PageUp on a focused data cell change the page; focus stays on the cell':
            'The page changes, but focus does not stay: any pager pageChange resets the cursor to (0, 0) (navigation.service.ts ~288).',
        'DECISION: changing page while editing: the editor stays with its item and is back on return':
            'Any page change closes and cancels the cell (grid.component.ts attachStateChangesEmitter ~4273).'
    }
};
