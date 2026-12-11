/**
 * Behavior definitions are plain, serializable data.
 * The builder in `define.ts` is only sugar for authoring them in TypeScript.
 */

/**
 * Modifiers, as the spec names them:
 * - `mod`: "Control/Cmd(Mac)": Cmd on macOS, Ctrl elsewhere
 * - `ctrl` / `meta`: "Control" / "Cmd" literally
 */
export type Modifiers = { alt?: boolean; shift?: boolean; mod?: boolean; ctrl?: boolean; meta?: boolean };

export type Trigger =
    | ({ kind: 'pointer'; name: 'click' } & Modifiers)
    /** DOM focus leaves the component (incl. its popups) */
    | { kind: 'focus'; name: 'out' }
    | ({ kind: 'key'; key: string } & Modifiers)
    | { kind: 'intent'; name: string };

/** Where focus goes. Resolved against the component's collection (rows × cells). */
export type FocusTarget =
    | 'target' | 'selected'
    | 'next' | 'prev' | 'first' | 'last'
    | 'nextCell' | 'prevCell' | 'rowStart' | 'rowEnd'
    | 'gridStart' | 'gridEnd'
    /** first focusable element inside the target part (parent -> child) */
    | 'inner';

export type SelectTarget = 'target' | 'focused' | 'next' | 'prev' | 'first' | 'last';

/** The closed set of things a behavior may cause. Everything else is an Intent. */
export type Outcome =
    | { type: 'focus'; to: FocusTarget }
    /** single: replace · toggle: add or remove, keep the rest · add: add, keep the rest */
    | { type: 'select'; of: SelectTarget; mode: 'single' | 'toggle' | 'add' }
    | { type: 'open' }
    | { type: 'close' }
    | { type: 'toggle' };

export type Condition = 'opened' | '!opened';

/**
 * Provenance (RFC D12). Every rule cites the spec row it was extracted from; nothing is interpreted.
 * The verbatim `{…}` key of a `@keyboard` / `@ux` row in the kendo-themes spec,
 * suffixed `#n` when the key appears more than once (`Space#1`).
 */
export type Source = { keyboard?: string; ux?: string };

export type Rule = {
    on: Trigger;
    /** CSS selector of the part the trigger must happen on (closest match from the event target). */
    at?: string;
    /** the event target itself must match `at` (not a descendant) */
    exact?: boolean;
    /** for intent triggers: CSS selector the raising child must live in */
    from?: string;
    when?: Condition[];
    then: Outcome[];
    /** opaque Intent raised to the parent layer; "what", never "how" */
    raise?: string;
    /** raise only when the rule changed `value` */
    raiseIf?: 'valueChanged';
    /** keep the browser default action (e.g. Tab) */
    native?: boolean;
    source: Source;
    /**
     * Features the rule needs (RFC D14). Copied from the spec's `@feature {name} … Gates:` row that lists this rule's
     * source row; the rule is inactive unless every feature is on (spec default from `View.features`, or a flat prop).
     */
    requires?: string[];
    /** set by compose(); defaults to the behavior's layer */
    layer?: Layer;
};

export type Layer = 'component' | 'composite' | 'demo';

/** Spec feature defaults: `Grid.features = { navigation: false }`. */
export type Features = Record<string, boolean>;

export type BehaviorConfig = {
    /** selector for the collection rows (list items, grid rows) */
    rows: string;
    /** selector for cells inside a row (2D collections only) */
    cells?: string;
    /** roving tabindex (Grid) or aria-activedescendant (DropDownList) */
    focusModel: 'roving' | 'activedescendant';
    /** selector of the element holding DOM focus for `activedescendant` */
    focusHost?: string;
    /** rows that can be selected; others are skipped */
    selectable?: string;
    /** data rows (vs header rows); used by gridStart / gridEnd */
    dataRows?: string;
    /** the named parts rules refer to in `at` / `from` (rule sheet, docs) */
    parts?: Record<string, Part>;
};

/** A kendo-themes spec component; its static `.className` is the official selector of a part. */
export type SpecRef = { name: string; className: string; folderName: string | null };

/**
 * A named element of a component that rules attach to ("cell", "row", "item").
 * Backed: `specs` officially define it and `selector` is derived from their classNames.
 * Provisional: no spec exists yet; `selector` is hand-written and `debt` says what spec is missing (RFC §13.2).
 */
export type Part = { selector: string; specs: SpecRef[]; debt?: string };

export type Behavior = {
    component: string;
    layer: Layer;
    config: BehaviorConfig;
    rules: Rule[];
};

export type Cell = { row: number; col: number };

export type State = {
    opened: boolean;
    focus: Cell | null;
    selected: string[];
    /** select sets value = selected (RFC D2) */
    value?: string;
};

export const initialState = (partial: Partial<State> = {}): State => ({
    opened: false,
    focus: null,
    selected: [],
    ...partial
});
