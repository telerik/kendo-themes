# RFC-0001: Interactive Specs

- **Status:** Draft (brainstorm, round 2)
- **Owners:** Kendo Themes / Front-end team
- **Stakeholders:** Design, KendoReact, (later) Kendo Angular / Vue / jQuery / Blazor
- **Repos:** `telerik/kendo-themes` (source), `telerik/kendo-react-private` (first consumer)

---

## 1. Summary

Add a **framework-agnostic behavioral layer** to the existing rendering specs (`*.spec.tsx` in
`kendo-themes/packages/html`). A behavior definition says *what* happens when a user interacts with a
component, never *how* a suite implements it. The spec module exports the **composed** component
(render + behavior), so every consumer of a spec gets the full, interactive reference.

From one definition we get:

1. **Interactive demos** in the kendo-themes devkit (the spec markup comes alive).
2. **Reference self-tests** proving the definition + spec are consistent.
3. **Neutral test scenarios** that suites (KendoReact first) run against their own hand-built pages.
4. **Docs** (the keyboard/UX tables we generate today from `@keyboard`/`@ux` prose).

## 2. Motivation

- We keep getting asked "how should X behave?". The answer lives in prose (`@keyboard`, `@ux` JSDoc:
  759 + 541 rows across 142 spec files), in each suite's code, and in hand-written e2e tests (347 in
  KendoReact alone). These drift.
- Design and front-end cannot *show* behavior without a real framework implementation.
- A11y behavior (APG patterns) is the most contract-like part of a component, yet it is verified per suite, by hand.

## 3. Goals / Non-goals

**Goals**
- A small, closed vocabulary to describe triggers, targets, outcomes, and intents.
- Usable by front-end *and* design.
- Three scopes: **component**, **composite**, **demo**.
- A11y-aware: rules trace to WAI-ARIA APG patterns; deviations are explicit.
- Serializable and shippable (`@progress/kendo-themes-html/meta/*`).

**Non-goals**
- Re-implementing components: no data binding, formatting, parsing, filtering, autocorrect, validation,
  virtualization.
- Replacing suite unit tests or visual tests.
- Building a general-purpose UI state-machine library (see Zag.js in §10, which is exactly what we don't build).
- Native/mobile platforms. We ship web components only; they render on mobile browsers like anywhere else.

## 4. Terminology

"Effect" is avoided because of React's `useEffect`. Working name: **Outcome**.
(Alternatives considered: *Reaction* (also React-ish), *Transition* (clashes with CSS transitions),
*Change*.)

| Concept | Meaning | Examples |
| --- | --- | --- |
| **Part** | Named anatomy element, mapped once to a selector/role by the spec | `item`, `popup`, `root`, `input`, `toggle` |
| **Input** | Normalized user input, direction-aware | `key('ArrowDown')`, `key('Shift+Tab')`, `key.next` (RTL-aware), `pointer.click`, `pointer.hover`, `type.char` |
| **Guard** | Predicate on structure/UI state | `where('root')`, `where('hasChildren')`, `when('opened')`, `not('disabled')` |
| **Outcome** | *Closed* set of generic UI-state changes the runtime performs and tests can observe | `focus(target)`, `activate(target)` (aria-activedescendant), `open/close(popup)`, `expand/collapse(item)`, `select(target)`, `scrollIntoView` |
| **Intent** | *Open* set of named domain events. **Opaque**: declared, raised, asserted, never implemented | `change`, `commit`, `autocorrect`, `navigate(url)` |

Rule of thumb: **if a test can observe it in the DOM/ARIA without knowing business data, it's an Outcome;
otherwise it's an Intent.** "Closing the calendar popup autocorrects the input" becomes
`on(close('popup')).raise('autocorrect')`. The demo shows "autocorrect raised" in an intent log, and the
suite's test asserts its own mapped event fired.

New Outcomes require RFC-level review (the anti-scope-creep valve). Intents are free.

### 4.1 Value and selection (decided)

`select(target)` marks the target selected **and sets `value = selected`** (the item's raw value/text). Components
show it raw, e.g. DropDownList renders `{value}`. Everything that transforms a value is out of scope and
modeled as an Intent at most: formatting, parsing, masking, culture, validation, autocorrect.

## 5. Composition: the spec exports the full component (decided)

Every spec is already a pure render function whose *states are props*: `MenuListItem({ focus, expanded, disabled })`,
`DropdownList({ opened, focus, activeDescendant })`, `ListItem({ selected })`. The behavior layer only needs to:

```
(UI state, input)  ──rule──►  (UI state', raised intents)
UI state' ──spec render──► DOM/ARIA  ──observe──► assertions
```

The `.spec` module exports the composed component, so consumers (templates, demos, docs, other suites
reading the reference) get render + behavior together:

```tsx
// menu.spec.tsx
const MenuView: KendoComponent<KendoMenuProps> = (props) => { /* today's render, unchanged */ };

export const Menu = withBehavior(MenuView, menuBehavior);  // statics (states, options, className…) hoisted
Menu.View = MenuView;                                       // escape hatch: pure render, no behavior
export default Menu;
```

`withBehavior` semantics:

- **Controlled when state props are passed.** `<Menu focus expanded>` renders exactly that state, so visual
  tests and `templates/` keep working unchanged.
- **Runtime-driven when they're not.** The behavior runtime owns the state and re-renders the view.
- **Parts receive state through context**, not prop drilling. `MenuListItem` is also wrapped and registers as
  part `item` of the nearest `Menu`, so hand-composed JSX children (`<MenuListItem text="File" />`) become
  interactive without the template passing state down.
- **Only spec-exposed state is touched.** If a behavior needs new state, the spec gets it first. This is the main
  guard against "replicating KendoReact".
- The *definition* is framework-agnostic data. The *reference runtime* is React only because specs are React.

### 5.1 Spec readiness: we may need to extract parts

Today's specs are flexible in ways that fight a behavior runtime. Expect a "spec readiness" pass per component
before its behavior lands:

- **Inline sub-parts.** `DropdownList` renders `Picker`, toggle `Button` and `Popup` inline. `Menu` renders scroll
  buttons inline. Parts a rule targets must be addressable, ideally as their own spec or at least a named slot.
- **Coupled props passed separately.** `MenuListItem` takes `expanded` *and* a `popup` element. The runtime must
  be able to show/hide the popup from `expanded` alone.
- **JSX-only structure.** Content is passed as elements (`popup={<Popup>…</Popup>}`). Rules like
  `focus.first('item', { among: 'children' })` need the runtime to know the part tree, through context
  registration (above) or a data-driven `items` variant of the spec.
- **State naming.** Not every interactive state is a spec prop yet (e.g. which item is `focus` inside a list
  vs `activeDescendant` on the root). Align names before writing rules.

Output of the readiness pass: a short checklist per component, plus rendering-only PRs to kendo-themes that
change no markup.

**Findings from the Grid vertical slice (`playground/`):**

- `DropdownList` renders its popup inline, as a fragment sibling. Inside a grid header that gets clipped, and it
  can't be portalled. The playground re-renders the popup with `Popup`/`List`/`ListItem` inside a floating
  container, so it duplicates `k-list-container k-dropdownlist-popup`. **Extract the popup part.**
- `Popup` sets no width, so its `.k-animation-container` shrinks to its content. Matching the anchor width is
  the consumer's job; the spec should say so, or expose a prop for it.
- Filter cells hold their own tab stop (the DDL picker has `tabIndex=0`). A real grid removes inner focusables
  from the tab order until the cell is entered with Enter. That rule belongs to the composite layer, but the spec
  needs a way to mark inner focusables.
- DDL `@keyboard` `ArrowDown` ("Selects the next available item") doesn't say whether the popup is open or closed.
  As rules these are two separate rows (`[!opened]` selects, `[opened]` moves focus).
- Specs compile against `react` without their own `node_modules`. A consumer needs `paths`/`dedupe` for `react`
  types and runtime (see `playground/tsconfig.json`, `vite.config.ts`).

### 5.2 Parts are official specs (decided direction)

A rule says *where* it applies: "Enter on a **filter cell**". That name must mean exactly one thing to designers,
devs and suites. So every part a rule targets is an **official kendo-themes spec**, and its selector is that spec's
`.className`, never hand-written:

```ts
const CELL        = part({ TableTd, GridHeaderCell });            // .k-table-td, .k-header
const ROW         = part({ GridDataRow });                      // .k-master-row
const FILTER_CELL = part.within({ GridFilterRow }, { TableTd });  // .k-filter-row > .k-table-td
on(key('Enter')).at(FILTER_CELL).then(focus('inner'))
```

- **Demand-driven.** A part gets a spec when the first rule needs it, not before. Until then it may be declared
  `provisional(selector, debt)`, which the rule sheet flags and §13.2 lists.
- **Prose stays on the component root.** Rules may reference parts inside it; the part spec only fixes identity.
- **No markup changes.** A part spec wraps the existing primitive (`GridDataRow` = `TableRow` + `k-master-row`),
  like `GridHeaderCell` wraps `TableTh`. Templates adopt it where touched; the rendered DOM is unchanged.
- **Free docs.** Part specs with `states` get a section in the generated a11y docs (`docs/grid.md`, `docs/table.md`),
  which documents the selector.

- **Which elements get a spec.** Rule targets, plus any element with its own styles in the themes (e.g.
  `k-filtercell`). Unstyled structural wrappers (`k-filtercell-operator`) stay plain markup.

The Grid slice added these specs (in the `kendo-themes` working tree, uncommitted):
`grid/grid-data-row.spec.tsx` (`k-master-row`), `grid/grid-filter-row.spec.tsx` (`k-filter-row`),
`grid/grid-filter-cell.spec.tsx` (`k-filtercell` + `k-filtercell-wrapper`, the styled content of a filter `td`), and
`table/table-td.tsx` promoted to `table-td.spec.tsx` (adds `moduleName`/`folderName`). `GridHeaderCell`, `Picker` and
`ListItem` already existed.

A spec name need not match its class: `GridDataRow` renders `k-master-row`. Rules target the class, docs show both.
The "filter cell" *part* is the focusable `td` (`.k-filter-row > .k-table-td`); `GridFilterCell` is its content.
A part is matched by class, not ARIA role, so the empty-state `td` is a "cell" too; whether it is reachable is
decided by the collection (its row has no `role="row"`), not by part identity.

## 6. Three layers

### 6.1 Component layer: `menu.behavior.ts` next to `menu.spec.tsx`

Sketch only. TypeScript is the authoring format; JSON/YAML/tables are generated from it (decided).

```ts
export default behavior('menu', {
  pattern: 'apg:menubar',                       // a11y baseline; deviations must be listed
  parts:   { root: MenuView, item: MenuListItemView, popup: 'menu-popup' },
  state:   { item: ['focus', 'expanded', 'disabled'] },   // spec props the runtime may drive

  rules: [
    rule('menu.kb.next-root', { source: { keyboard: 'ArrowRight#1' } },
      on(key.next).at('item', where('root'))
        .then(focus.next('item', { among: 'siblings', wrap: true, skip: 'disabled' }))),

    rule('menu.kb.down-root', { source: { keyboard: 'ArrowDown#1' } },
      on(key('ArrowDown')).at('item', where('root', 'hasChildren'))
        .then(expand(), focus.first('item', { among: 'children' }))),

    rule('menu.kb.escape-child', { source: { keyboard: 'Escape' } },
      on(key('Escape')).at('item', where('child'))
        .then(collapse('parent'), focus('parent'))),

    rule('menu.select-leaf', { source: { keyboard: ['Enter', 'Space'] } },
      on(pointer.click, key('Enter'), key(' ')).at('item', where('leaf'))
        .then(select(), collapse('all'))),
  ],
});
```

`docs` links a rule to the prose row it replaces (used by the migration lint, §9).

### 6.2 Composite layer: parent ⇄ child via intents and delegation

```ts
export default composite('dropdownlist', {
  pattern: 'apg:combobox(select-only)',
  children: { list: listBehavior.in('popup') },     // reuse List's component-level rules

  rules: [
    on(key('Alt+ArrowDown'), pointer.click).at('root', when('closed')).then(open('popup')),

    // parent → child: focus stays on root, child moves aria-activedescendant
    on(key('ArrowDown')).at('root', when('opened')).delegate('list', 'activate.next'),

    // child → parent: unhandled intents bubble up
    on(intent('escape').from('list')).then(close('popup'), focus('root')),
    on(outcome('select').from('list')).then(close('popup'), focus('root')),  // value = selected (§4.1)
  ],
});
```

Semantics borrowed from statecharts/actors: children **emit**, parents **handle or re-raise**, and parents
**delegate** commands down. A child never references its parent.

### 6.3 Demo layer: app glue, scoped to one demo

```ts
export default demo('grid-row-context-menu', {
  instances: { grid: Grid, menu: ContextMenu },
  rules: [
    on(pointer.contextmenu).at(grid.part('row')).then(open(menu, { anchor: 'pointer' })),
    on(outcome('select').from(menu)).raise('demo:row-action'),   // shown in intent log only
  ],
});
```

Demo rules may produce demo tests but are never shipped as component contracts.

## 7. Relationship to `@ux` / `@keyboard` (decided direction)

The a11y content of `@progress/wct-a11y-spec` is being moved into `@ux`/`@keyboard` JSDoc. Those rows are
**prose rules**: `{trigger} → behavior`, the same shape as a behavior rule. So the migration path is:

```
wct-a11y-spec ──► @keyboard / @ux prose ──► behavior rules (TS) ──► generated docs tables
                     (happening now)          (this RFC)            (prose removed)
```

Caveat from measuring the current prose (see `tools/behavior-coverage.mjs`):

- **@keyboard:** 725 / 759 triggers parse mechanically to key combos. The 34 that don't are mostly
  charts/grid/spreadsheet rows with qualifiers (`ArrowDown (legend)`, `Arrow Keys`, `Control + select a cell`).
  Those need either cleaner prose or a hand-written link.
- **@ux:** only ~255 / 541 rows describe interaction ("Clicking the header toggles…"). The rest describe
  capabilities ("Can include an icon", "The number of chunks is configurable"). Those are **not** rules and stay
  as descriptive docs. Possibly split into a separate tag later.
- **Provenance (D12).** Rules are extracted only from the spec prose, literally, and cite the row:
  `.source({ keyboard: 'ArrowDown' })`. Prose is sometimes ambiguous (DropDownList `ArrowDown` "Selects the next
  available item" doesn't say whether the popup state matters); the rule then carries no condition, and the
  ambiguity is a gap to fix **in the spec**. KendoReact is not a source: its implementation encodes the intended
  behavior through its own workarounds (e.g. Grid listens for clicks on cells to select rows), so it is a test
  target whose divergences are reported (§7.1).
- The same trigger can appear twice in one spec with different meaning (Menu documents `ArrowUp` for the menu bar
  and again for popup items). Rules therefore link to a specific row (`ArrowUp#2`), not to a key.

### 7.1 Spec ⇄ KendoReact divergences (examples from the Grid slice)

Found while extracting rules. Listed as-is; not resolved here.

| # | Component | Trigger | Spec (`@keyboard`) | KendoReact |
|---|---|---|---|---|
| 1 | Grid | `Enter` on a data cell | "…If the cell contains a focusable elements - focus moves to the first focusable element inside." No selection. | Also selects the row (`datatools/src/navigation/TableKeyboardNavigation.tsx#L556-L571`, `datatools/src/selection/utils.ts#L220-L240`). |
| 2 | Grid | Toggle selection | "Control + Space or Cmd + Enter(MacOS)" | Ctrl **or** Cmd with Space **or** Enter, so `Cmd+Space` and `Ctrl+Enter` also toggle (`datatools/src/selection/utils.ts#L242-L260`). |
| 3 | DropDownList | `Enter` while open | "Opens popup" | Selects the focused item and closes (`dropdowns/src/DropDownList/DropDownList.tsx#L422-L431`). |
| 4 | DropDownList | `Alt+ArrowDown` while open / `Alt+ArrowUp` while closed | "Opens popup" / "Closes popup" | Falls through to navigation and selects the next or previous item (`DropDownList.tsx#L390-L394`). |
| 5 | DropDownList | `Tab` | "Closes the actionsheet and focuses the next focusable element." | Closes the popup (not an actionsheet) and lets focus move natively (`DropDownList.tsx#L432-L439`). |
| 6 | Grid | Any `@keyboard` row | Unconditional. | Keyboard navigation is opt-in (`navigatable`, default `false`: "By default, navigation is disabled"). The getting-started demo doesn't set it, so all 10 keyboard scenarios fail on the demo as-is (§8.1). **Resolved by D14:** the spec now gates every `@keyboard` row behind the `navigation` feature, default off (§7.2). |

Found by the rendering test (`grid/test/getting-started-rendering.test.tsx`, pinned there as known divergences):

| # | Part | Spec (`GridGettingStarted` / `GridWithFilterRow`) | KendoReact |
|---|---|---|---|
| 7 | Filter-cell operator DropDownList | `aria-label="<Column> filter operator"` | No `aria-label`; `title="Choose Operator"`. |
| 8 | Filter-cell clear button | `aria-label="Clear <Column> filter"` | No `aria-label`; `title="Clear"`. |
| 9 | Header and content `table` | `role="none"` | `role="presentation"` (ARIA synonyms; cosmetic). |

### 7.2 Features: spec-dictated defaults (decided, prototype)

Spec rows are unconditional, but suites gate behavior behind options. The spec therefore **dictates which features
exist, what each one gates and whether it is on by default**. Suites map each feature to their own props, and their
defaults are compared with the spec.

- **`@feature` rows** in the spec JSDoc are the single source of gating. Each row lists the rows it gates, using the
  same `#n` occurrence refs as `.source()`:

  ```
  @feature {navigation} off Keyboard navigation between the Grid cells. Gates: @keyboard *
  @feature {selection} off Row selection. Gates: @ux Row selection; @keyboard Space#1, Shift + ArrowUp#1, …
  ```

- **`<Spec>.features`** (e.g. `Grid.features = { navigation: false, selection: false }`) is the machine-readable
  copy of the defaults. It is a static, with no markup change.
- **Rules declare `.requires(...features)`.** The runtime skips a rule whose features aren't all on.
  `withBehavior` reads **flat props** named after the features (`<Grid navigation selection />`). Omitted props
  fall back to the spec default, and the props are stripped before the View renders.
- **Feature lint** (`checkFeatures`, runs during `npm run scenarios` and on the Rule sheet) fails when:
  - a row and the static disagree;
  - a `Gates:` ref isn't a spec row;
  - a rule's `requires` differs from what the rows' `Gates:` say.
- **Scenarios** carry `requires`; the file carries `features` (name, default, text). Precedence in the generator
  only considers rules whose features are on in that scenario.
- **Consumers** map each feature to props, plus their own default (KendoReact `_features.ts`:
  `navigation → navigatable`, `selection → selectable + dataItemKey`).
  - The page turns on a scenario's `requires` via `?features=…`.
  - The runner skips features with no mapping and asserts that the suite's defaults equal the spec's. A known
    difference is pinned as a divergence.

Grid navigation default, cross-checked across suites (official docs). Four of five are off, so the spec default is
**off**:

| Suite | Option | Default |
|---|---|---|
| Kendo UI for jQuery | `navigatable` | off |
| KendoReact | `navigatable` | off |
| Kendo UI for Vue | `navigatable` | off |
| Telerik UI for Blazor | `Navigable` | off |
| Kendo UI for Angular | `navigable` | **on** (divergence) |

Prototype choices to review:
- `navigation` gates all `@keyboard` rows, because no suite focuses cells without it.
- `selection` gates only row selection (the `#1` rows and `@ux Row selection`); cell selection and selection mode
  come later (§13.1 #6–7).
- The `@feature` descriptions were written by us; they are not extracted from prose.
- The selection defaults weren't web-verified.

## 8. Pipeline and testing

```mermaid
flowchart LR
  S[spec.tsx<br/>View + parts] --> C[withBehavior<br/>composed spec export]
  B[behavior.ts<br/>component/composite/demo] --> C
  C --> DK[devkit<br/>interactive demos + intent log]
  B --> G[Scenario generator]
  P[APG pattern invariants] --> G
  G --> SC[(scenarios.json<br/>neutral)]
  SC --> T1[Self-tests<br/>against composed specs]
  SC --> T2[KendoReact<br/>hand-built pages]
  SC --> T3[other suites later]
  B --> D[Docs tables]
  B --> M[meta/*.behavior.json]
```

**Neutral scenario** (one per rule × guard combination, plus pattern invariants):

```json
{
  "id": "menu.kb.escape-child#1",
  "reference": "menu/templates/menu-normal",
  "given": { "expanded": ["File"], "focus": "File/New" },
  "steps": [{ "key": "Escape" }],
  "then": [
    { "focused": "File" },
    { "attr": ["File", "aria-expanded", "false"] },
    { "hidden": "popup(File)" }
  ],
  "invariants": ["apg:menubar", "axe"]
}
```

- **Suites hand-build their pages (decided).** We provide the reference implementation (composed specs +
  templates) and the scenarios. A suite builds a page that mirrors the `reference` template in its own idiom and
  maps intents to its own events. No fixture/intent adapter layer from our side.
- **Invariants** are checked in every state a scenario reaches: a single tabbable item for roving tabindex,
  `aria-expanded` ⇔ popup visible, `aria-activedescendant` points to an existing option, axe clean. This gives
  a11y coverage of states that are never axe-checked today.
- **Runner (decided, optimistic).** Vite-based: Vitest browser mode for the self-tests, and the same for
  consumers where possible (KendoReact already runs Vitest 4, jsdom for unit tests). Full real-browser e2e
  (`@progress/kendo-e2e`) is the fallback for whatever browser mode can't cover (real focus/hover edge cases,
  popups appended to `body`, scrolling).
- **Consumer deviations** live in the consumer repo: explicit, reviewed, skip-with-reason. Never silent.
- **Timing** isn't modeled in the contract. Hover/transition delays come from the CSS, and typeahead is decided
  when we reach the first component that needs it.

### 8.1 First end-to-end integration: Grid "Getting Started" (prototype)

We test **behavior on the component and composite layers**. The demo is only the fixture/page they run on, and
rendering is already covered by KendoReact's `specToHtml`/`compareHtml` tests. Themes therefore ships just a
fixture and the scenarios.

```mermaid
flowchart LR
  F[GridGettingStarted<br/>grid/templates] --> E[emit-scenarios<br/>playground]
  R[grid.behavior.ts<br/>rules from grid.spec.tsx] --> E
  E --> J[(grid.getting-started<br/>.scenarios.json)]
  J -->|meta/*.json| KR1[KendoReact e2e runner<br/>kendo-e2e]
  F -->|specToHtml| KR2[KendoReact rendering test<br/>compareHtml]
```

1. **Fixture** (kendo-themes): `grid/templates/grid-getting-started.tsx`, the KendoReact getting-started demo
   (4 columns, 8 employees, filter row) in spec markup.
2. **Scenarios** (`cd experiments/playground && npm run scenarios`):
   - The generator renders the fixture and resolves rule precedence exactly like the runtime. It takes expected
     outcomes from the reducer.
   - For every rule it emits a scenario: `given` focus, `when` a key, click or intent, `then` focus, selected
     or raised. Each scenario cites its `source` spec row.
   - Rules the fixture can't exercise are listed under `uncovered` with a reason (e.g. Enter#1/Escape#1: "part
     has no focusable content").
   - Locations are row/column indexes plus `locate` selectors (root, rows, cells, focusable), derived from part
     specs.
   - Current output: 16 scenarios and 2 uncovered.
3. **Shipping**: `tools/link-local-themes.mjs` stands in for a release. It builds local kendo-themes-html into
   KendoReact's `node_modules` and copies the JSON to `dist/meta/`, which is the existing `./meta/*.json` export.
4. **KendoReact**:
   - `grid/test/getting-started-rendering.test.tsx` renders the demo and compares it with
     `specToHtml(GridGettingStarted)`. Its only allowances are KendoReact's known wrappers; divergences are
     pinned (§7.1 #7–9).
   - `grid/e2e/interactive-specs/getting-started.test.ts` is a generic runner.
     - Per scenario, it opens the page with the scenario's `requires` features (§7.2).
     - It focuses `given` and sends `when`: keys, or clicks with modifiers (`mod` → Cmd/Ctrl per platform).
     - It asserts `then.focus` and `then.selected` (rows with the `selected` state class, nothing else).
     - It skips with a reason what the page can't do: intents (no mapping yet) and features with no mapping.
     - A first test asserts that KendoReact's feature defaults equal the spec's.
   - Page `apps/examples/.../e2e/grid/interactive-specs/getting-started.tsx` is the docs demo as-is, plus
     `?features=…` → props from `_features.ts`. It publishes that map on `window` for the runner, because
     packages can't import from apps under the Nx module boundaries.

**Result:** rendering passes with 9 pinned a11y divergences. Behavior: 15 pass, including the defaults check,
10 keyboard and 4 selection scenarios. 2 are skipped with reasons:
- the `filter` intent (no mapping yet);
- Ctrl+click on macOS, which is a context-menu click with no `click` event; the row states no Mac modifier
  (§13.1 #5).

## 9. Migration lint (temporary)

`tools/behavior-coverage.mjs` (prototype, root of this workspace):

- Reports, per spec, which `@keyboard` rows and interactive `@ux` rows are linked by a rule's `docs` field;
  rules with no link (`?`); and links to rows that no longer exist (`!` stale).
- **Fails only for specs that have opted in** (have a behavior file). Others are reported, not enforced.

**How far it can be trusted:** it is reliable for **coverage** (every prose row has a rule, every link points to
a real row) and catches drift when prose is edited. It **cannot** verify **semantics**, i.e. whether the rule does
what the prose says. That is the job of scenario tests and review. Its `@ux` interactive/descriptive split is a
keyword heuristic, so a human confirms it per component.

It's removed once docs tables are generated from rules (phase 7) and the prose is gone.

## 10. Prior art (to steal from, and to avoid)

- **WAI-ARIA APG**: normative keyboard/ARIA patterns; our `pattern:` baseline.
- **ARIA-AT** (w3c/aria-at): a *setup + commands + assertions* test format per pattern, very close to our scenarios.
- **Statecharts / SCXML / XState**: semantics for hierarchy, parallel states, actor messaging (composite layer).
- **Zag.js**: framework-agnostic component state machines. ⚠️ This is the "full re-implementation" end of the
  spectrum. Useful as a reference for rule tables; our closed-Outcome / opaque-Intent rule keeps us out of it.
- **Testing Library** role queries, **Storybook play functions**, **Gherkin**: authoring ergonomics.
- **Open UI** anatomy naming: for `parts`.

## 11. Phased plan

| Phase | Deliverable | Exit criteria |
| --- | --- | --- |
| **0. RFC** | This doc | Remaining open questions answered or explicitly deferred |
| **1. Vocabulary & schema** | TS builder + emitted JSON schema for parts/inputs/guards/outcomes/intents/rules | Menu `@keyboard` table (14 rows) expressible with zero prose-only rules; lint green for Menu |
| **2. Spec readiness + runtime** | Readiness pass for Menu; `withBehavior`; devkit intent log | Menu fully interactive in devkit, LTR + RTL; visual tests unchanged |
| **3. Scenarios + self-test** | Generator; Vitest browser-mode runner against composed specs | All Menu scenarios green; invariants + axe per state |
| **4. KendoReact** | Hand-built Menu page; scenario runner in KendoReact | Parity with `layout/e2e/menu-keyboard-navigation.test.ts`; failures are real bugs or listed deviations |
| **5. Composite** | DropDownList readiness + behavior (List child, popup, activedescendant, value) | Same as 2–4 for DDL |
| **6. Demo layer + design authoring** | Demo defs; generated tables/editor for design | A designer changes a rule and sees it in devkit |
| **7. Docs** | Generate `docs/<component>.md` keyboard/UX tables from rules | Prose removed for piloted components; lint deleted |

Pilots: **Menu** (component, nesting, roving tabindex, RTL) and **DropDownList** (composite, popup,
aria-activedescendant, value). One demo TBD.

**First vertical slice (D11):** Grid with row selection and a filter row containing DropDownLists. It covers all
three layers in a single page:

- component: grid navigation and selection, and the DDL;
- composite: Grid ⇄ DDL (Enter in, Esc out, `change` → `filter`);
- demo: filtering the data.

It lives in `playground/` (Vite). The runtime, DSL and reducer there are the prototype for phases 1–2.

## 12. Decisions log

| # | Question | Decision |
| --- | --- | --- |
| D1 | Authoring format | **TypeScript.** Other formats (JSON, YAML, tables) are generated from it. |
| D2 | Where does selection/value stop? | `select` outcome sets `value = selected`; components display `{value}` raw. Formatting, parsing, etc. are out of scope. |
| D3 | Who builds consumer pages? | **Suites hand-build.** We ship the reference implementation + scenarios. |
| D4 | Test runner | **Vite-based (Vitest browser mode)** first; real-browser e2e when unavoidable. |
| D5 | Link rule IDs to `SP-*` feature-spec IDs? | **Deferred.** Not needed now; stable rule IDs keep the door open at no cost. |
| D6 | Relation to `wct-a11y-spec` | Content moves into `@ux`/`@keyboard`; interactive rows become behavior rules; descriptive `@ux` stays. |
| D7 | Timing/async | Not modeled. Delays come from CSS; typeahead is decided per component. |
| D8 | Input modalities | Not a question. Web components only; mobile is just another browser. |
| D9 | Migration lint | Prototype built; trusted for coverage, not semantics; removed after phase 7. |
| D10 | Spec export | The `.spec` module exports `withBehavior(View, behavior)`; `View` stays available. |
| D11 | First vertical slice | **Grid + selection + filter-row DropDownList**, in `playground/`, before the Menu pilot. |
| D12 | Rule provenance | **Extract, never interpret; spec only.** Rules come only from spec `@keyboard`/`@ux` prose, translated literally, and cite the row (`.source()`); unsourced rules are rejected. KendoReact is a consumer, not a source; its divergences are reported (§7.1). Missing behavior is a spec gap (§13.1). |
| D13 | Part identity | **Parts are official specs** (§5.2): selectors derive from spec `.className`s; parts without a spec are `provisional` and listed as debt (§13.2). Specs are added on demand, without markup changes. |
| D14 | Feature defaults | **The spec dictates features and defaults** (§7.2): `@feature` rows (gating) + a `features` static (defaults), flat props in `withBehavior`, `rule.requires`, a feature lint, scenario `requires`, consumer feature maps and a default comparison. Grid: `navigation` and `selection`, both off. |

## 13. Open questions

1. **Name for "Outcome".** Keep *Outcome*, or prefer something else?
2. **`withBehavior` and visual tests.** Is "controlled when state props are passed" enough, or should visual test
   pages import `.View` explicitly to stay 100% static?
3. **Part registration.** Context-based registration (works with today's JSX templates) vs adding a data-driven
   `items` variant to specs (simpler runtime, more spec changes). Possibly both.
4. **Descriptive `@ux`.** Keep it under `@ux`, or split into a new tag so `@ux` = rules only? (`@feature` is now
   taken by feature gating, D14.)
5. **Where do scenarios ship?** Inside `@progress/kendo-themes-html` (`meta/*.scenarios.json`) or a separate package?
   The prototype uses `meta/*.scenarios.json` (§8.1); it works with the existing export, with no package changes.
6. ~~**Configuration preconditions.**~~ Closed by D14 (§7.2). Selection *mode* is still open (§13.1 #7).

### 13.1 Spec gaps found by the Grid slice

Literal extraction leaves these behaviors undefined. Each needs a spec prose change, not a rule invented here.

| # | Component | Gap |
|---|---|---|
| 1 | DropDownList | Rows carry no popup state: `Enter`/`Space` "Opens popup" even when open, so nothing selects the focused item and closes. |
| 2 | DropDownList | No row closes the popup on `Tab`, blur or click outside (the `Tab` row describes an actionsheet). |
| 3 | DropDownList ⇄ Grid | `Escape` always closes the popup, so the filter row `Escape` ("Focus goes to the `td`…") is never reached from the DropDownList. |
| 4 | DropDownList ⇄ Grid | `ArrowLeft`/`ArrowRight` aren't defined for the DropDownList, so they bubble to Grid cell navigation. |
| 5 | Grid | `@ux {Row selection}` "multi-select with Ctrl": on macOS Ctrl+click opens the context menu; no Cmd variant (confirmed by the KendoReact e2e: no `click` fires; Cmd+click selects). Doesn't say whether Ctrl+click on a selected row deselects. |
| 6 | Grid | `Space` and `Control + Space or Cmd + Enter(MacOS)` are each documented for row **and** cell selection with no condition that tells them apart. |
| 7 | Grid | Selection mode ("multiple") is a precondition in prose but not a spec option. |

### 13.2 Part-spec debt

Parts that rules (or the next slices) will need and that have no spec yet. None are provisional in the Grid slice.

| Part | Today | Note |
|---|---|---|
| Table row | `table/table-row.tsx` (no `moduleName`/`folderName`) | Base of `GridDataRow`/`GridFilterRow`; not a part yet. |
| Grid detail, group, no-records rows | class strings in templates (`k-detail-row`, `k-grouping-row`, `k-grid-norecords`) | Needed by hierarchy, grouping and empty-state rules. |
| DropDownList popup | inline fragment (§5.1) | Needed for close-on-outside-click once §13.1 #2 is specified. |

## 14. Risks

- **Scope creep into business logic** → closed Outcome vocabulary, opaque Intents, review gate.
- **Spec churn** from readiness passes → rendering-only PRs, no markup change, visual tests as the safety net.
- **Hand-built consumer pages drift from the reference** → scenarios name the `reference` template;
  mismatches show up as failing scenarios, not silent passes.
- **Suites legitimately differ** → explicit deviations file, surfaced in reports.
- **Browser-mode limits** (focus, hover, body-appended popups) → fall back to kendo-e2e for those scenarios only.
- **Designer adoption** → generated readable tables first, editor later.
