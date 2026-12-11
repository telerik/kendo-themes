import type { SortDescriptor } from '@progress/kendo-data-query';

// Framework-less grid core: navigation, row selection, in-cell editing, sorting, paging.
// Positions are matrix coordinates: rows [0, headerRows) are header rows, the rest are the *visible* data rows,
// i.e. the data after the data operations (kendo-data-query, the same package both suites use).

export type { SortDescriptor };

export type Column = { field: string; editable?: boolean; sortable?: boolean };

export type Row = { id: string; [field: string]: unknown };

export type Features = {
    /** KR `navigatable={{ mode: 'incell' }}` (keyboard in-cell rules need the mode, see CONTRACT.md §Seams) */
    navigation: boolean;
    /** KR `selectable={{ enabled, mode }}`, row mode only */
    selection: false | 'single' | 'multiple';
    /** KR `editable={{ mode: 'incell' }}` + `dataItemKey` */
    editing: boolean;
    /** KR `sortable={{ mode }}` (allowUnsort defaults to true in both suites) */
    sorting: false | 'single' | 'multiple';
    /** page size; KR `pageable` + `take`, KA `pageSize` */
    paging: false | number;
};

export type Config = {
    columns: Column[];
    /** source data, in the consumer's order; the core derives the visible rows from it */
    data: Row[];
    headerRows: number;
    features: Features;
};

export type Cell = { r: number; c: number };

/** Where DOM focus is. `editor` = inside the in-cell editor of that cell, otherwise on the cell itself. */
export type Focus = Cell & { editor: boolean };

export type State = {
    focus: Focus | null;
    /** roving tab stop: the one cell with tabindex=0 */
    tabStop: Cell;
    /** the edited cell by data item (KR `edit` descriptor `{ [id]: field }`): it follows the item when rows re-order.
     * May point at a non-editable column (quirk). */
    edit: { id: string; c: number } | null;
    selected: string[];
    /** index into all rows in view order (across pages) the next Shift range starts from (KR LAST_SELECTION_STATE) */
    anchor: number | null;
    sort: SortDescriptor[];
    /** first visible data item (KR/KA `skip`) */
    skip: number;
};

export type Mods = { ctrl?: boolean; shift?: boolean };

/** Neutral inputs: what the user did, already resolved to a cell. `editor` = the event came from inside the editor. */
export type Input =
    | ({ type: 'key'; key: string; target: Cell; editor?: boolean } & Mods)
    | ({ type: 'press'; target: Cell; editor?: boolean } & Mods)
    | { type: 'focus'; target: Cell; editor?: boolean }
    | { type: 'blur' }
    /** a pager button, as the user sees it */
    | { type: 'pager'; to: 'first' | 'prev' | 'next' | 'last' | number }
    | { type: 'type'; target: Cell; value: string };

/** Opaque intents raised to the consumer (KR events). The core never applies them to data. */
export type Intent =
    | { type: 'selectionChange'; selected: string[] }
    | { type: 'editChange'; edit: Record<string, string> }
    | { type: 'itemChange'; id: string; field: string; value: string }
    | { type: 'sortChange'; sort: SortDescriptor[] }
    | { type: 'pageChange'; skip: number; take: number };

/** Why each applicable rule ran or not (`skip` is null when it ran). For tools and demos. */
export type Trace = { mode: Mode | null; on: Input['type']; key?: string; rules: { id: string; skip: string | null }[] };

/** `fired` lists the rule ids that ran, in order (traceability for tests and docs). */
export type Result = { state: State; intents: Intent[]; preventDefault: boolean; fired: string[]; trace: Trace };

export type FeatureName = keyof Features;

/** What a rule sees: the input, the state before it (`prev`) and the state it writes (`next`). */
export type Ctx<I extends Input = Input> = {
    /** visible row ids before the input (data operations applied to `prev`) */
    readonly rows: string[];
    readonly prev: State;
    next: State;
    readonly input: I;
    readonly config: Config;
    intents: Intent[];
    preventDefault: boolean;
};

export type InputOf<T extends Input['type']> = Extract<Input, { type: T }>;

export type Mode = 'browsing' | 'editing';

/**
 * One behavior. It applies to an input when `on` matches its type, `keys` (space-separated, `' '` is `Space`) contain
 * the key, and `mode` (if set) matches: `editing` = the input comes from the cell whose editor is open (KR
 * `isInEditMode`), `browsing` = everything else. An applicable rule runs when every `needs` feature is on, its `unless`
 * feature is off, and `if` holds. All rules that run, run in list order.
 */
export type Rule<T extends Input['type'] = Input['type']> = {
    id: string;
    on: T;
    keys?: T extends 'key' ? string : never;
    mode?: Mode;
    needs?: FeatureName | FeatureName[];
    unless?: FeatureName;
    if?: (c: Ctx<InputOf<T>>) => boolean;
    do: (c: Ctx<InputOf<T>>) => void;
    /** prevent the browser default (page scroll, native Tab) */
    prevent?: boolean;
    /** KR does this, probably by accident: kept for parity, flagged for a decision */
    quirk?: string;
    /** where it comes from (KR/KA code, spec row) */
    source: string;
    /** KR leaves it to app code (example renderers); the core owns it so a framework-less grid works */
    app?: true;
};

export type AnyRule = { [T in Input['type']]: Rule<T> }[Input['type']];
