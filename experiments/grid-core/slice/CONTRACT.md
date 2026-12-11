# Vertical slice: navigation × selection × in-cell editing × sorting × paging

A framework-less core for five Grid features that compete for the same keys and clicks, reverse-engineered
from KendoReact and tested at two levels. The DOM suite runs **unchanged against three implementations** in real
Chromium: our core, the KendoReact Grid (from `kendo-react-private` source) and the Kendo Angular Grid (from
`kendo-angular-private` source).

```
npm install && npx playwright install chromium
npx kendo-ui-license activate    # once; reads ~/telerik-license.txt (both suites are aliased to this package's copy)
npm test                         # core (node) + react (:63315) + angular (:63316), all in Chromium
npm run test:core | test:react | test:angular
npm run typecheck                # tsc for core/React, then KA's tsc for the Angular fixture
npm run demo                     # our grid with feature toggles + intent log: http://localhost:5180
```

The Angular project needs `kendo-angular-private` installed (`npm ci --ignore-scripts` with a `GH_TOKEN` that has
`read:packages`). It is compiled with KA's own toolchain: Analog plugin, Angular compiler and runtime from KA's
`node_modules`. Nothing Angular is installed here.

| Path | What |
| --- | --- |
| `src/core/` | Pure TS: no DOM, no React. `dispatch(state, input, config) → { state, intents, preventDefault, fired }` |
| `src/core/rules.ts` | **The brain, part 1**: *what* happens. A flat list of rules (event, keys, mode, features, guard, outcome, source) |
| `src/core/outcomes.ts` | **The brain, part 2**: *how* state changes (focus, select, edit, sort, page). The only code that writes state or raises intents |
| `src/core/index.ts` | The generic engine: runs every applicable, enabled rule in list order; `fired`/`trace` for tools; `chartOf()` computes the mode × event chart |
| `src/core/view.ts`, `data.ts` | Grid geometry; data operations via `kendo-data-query` |
| `src/dom/SliceGrid.tsx` | Adapter: renders kendo-themes spec Views (Grid, Pager) from core state and maps DOM events to neutral inputs. No logic. |
| `demo/` | The reference grid for designers: feature toggles, intent log, live rules panel (`RulesPanel.tsx` renders `chartOf(rules)`) |
| `test/core.test.ts` | Transitions: input sequence → state / intents / which rules fired |
| `test/suite.ts` | **The** DOM suite, `runSuite(fixture)`. Asserts **only on DOM** (`activeElement`, `k-selected`, `k-grid-edit-cell`, input value). Real Playwright input; cells located by table structure. |
| `test/react.test.ts`, `test/angular.test.ts` | Entries: run the suite per fixture, one Vitest project per framework |
| `test/fixtures/data.ts` | `Fixture = { name, mount(host, props) → teardown, ownRules, divergences? }`: the only thing an implementation provides |
| `test/fixtures/slice.tsx` | Our core + adapter, with a consumer page that applies `itemChange` |
| `test/fixtures/kendoreact.tsx` | KR `Grid` + the example page's app code (`CustomCell`, controlled `edit`/`select`), mirroring `apps/examples/.../editing-incell-keyboard` |
| `test/fixtures/kendoangular.ts` | KA `kendo-grid` with built-in directives only (`kendoGridBinding`, `kendoGridSelectBy`, `kendoGridInCellEditing`), bootstrapped with `createApplication` |
| `scripts/angular-tsconfig.mjs` | Generates the KA-based tsconfig used both to compile and to type-check the Angular fixture |

## The core's shape

```
State   = { focus {r,c,editor} | null, tabStop {r,c}, edit {id,c} | null, selected id[], anchor, sort[], skip }
Input   = key | press | focus | blur | type | pager   (already resolved to a matrix cell; editor flag)
Intent  = selectionChange | editChange | itemChange | sortChange | pageChange   (opaque; the core never writes data)
Config  = { columns[{field, editable, sortable}], data, headerRows,
            features { navigation, selection, editing, sorting, paging } }
Rule    = { id, on: event, keys?: 'Enter Tab', mode?: browsing | editing, needs?: feature(s), unless?: feature,
            if?: guard, do: outcome, prevent?, quirk?, source, app? }
rules   = Rule[]   (authored)        chartOf(rules) = mode × event → rules   (computed)
```

**Is it a state machine?** A rule table with one mode bit. Every rule says which event (and keys) it handles,
optionally in which mode: *editing* (the input comes from the cell whose editor is open, KR `isInEditMode`) or
*browsing*. For each input, **all** applicable rules whose features are on and whose guard holds run, in list order.
Feature toggles are declared on the rule (`needs`/`unless`), not buried in guards. Quirks are flagged rules
(`withoutQuirks()` drops them). Each rule carries its KR/KA citation. `fired` lists the rule ids that ran.

The chart (mode → event → rules) is not authored: `chartOf(rules)` groups the list, and keys that behave the same
are merged. It also makes gaps explicit: a key that does something in one mode and nothing in the other shows up as
`(nothing)` (e.g. arrows, Space and PageDown while editing). An earlier version authored the chart by hand; that
duplicated rules across modes and keys (`SEL-key` 3×, `NAV-press-focus` 2×).

## How the features exclude each other

Five mechanisms, all visible in the computed chart:

| Mechanism | Example | Where |
| --- | --- | --- |
| **Mode guard** | While editing, arrows / Space / Shift+Arrow neither navigate nor select | `NAV-key-*`/`SEL-key` are `mode: 'browsing'`; the chart shows `editing · ArrowUp … → (nothing)` |
| **Mode routing** | Escape / Enter / Tab in the editor never reach selection | no `SEL-*` rule has `mode: 'editing'` |
| **Target kind** | A press inside the editor doesn't select (KR `data-prevent-selection`) | `SEL-press` |
| **Input channel** | Enter in the editor moves the editor down but *not* the selection: KR uses a synthetic `.click()`, which skips the press/release gesture that selection listens to | `EDT-key-enter-next-row` calls `enterEdit` only |
| **Feature dependency** | Keyboard selection only exists with navigation (it is dispatched from the nav handler). Keyboard editing needs a *second* toggle: `navigatable={{mode:'incell'}}` on top of `editable={{mode:'incell'}}` | `needs: ['navigation', …]` on `SEL-key`, `EDT-key-*` |

And two places where they **compose**, meaning one input drives two features:

| Input | Effect | Rules fired |
| --- | --- | --- |
| click a data cell | focus + select row + open editor | `NAV-press-focus`, `SEL-press`, `EDT-press` |
| Enter on a data cell | open editor **and** select row (KR has no `return` after the synthetic click) | `EDT-key-enter`, `SEL-key` |
| Shift+ArrowDown | move focus **and** extend selection | `NAV-key-arrows`, `SEL-key` |

## Findings for the team

1. **"Core" logic really is scattered, and some of it isn't in the Grid at all.** Exiting in-cell edit on
   Escape/Tab and focusing the editor live in the KR **example app's custom cell renderer**
   (`apps/examples/.../editing-incell-keyboard/renderers.tsx`). The Grid only focuses the cell. A KR user who doesn't
   copy that renderer gets a grid where Escape doesn't close the editor. Here these are rules marked `app`.
2. **Three toggles, not one, for "in-cell editing with keyboard"**: `editable.mode='incell'` + `dataItemKey` +
   `navigatable.mode='incell'`. `navigatable={true}` gives click-to-edit with no keyboard editing.
3. **Quirks.** KR does these, probably by accident; each is one flagged rule, and a test proves that dropping it works:
   - Q1 `EDT-key-enter` + `SEL-key`: Enter both opens the editor and changes selection.
   - Q2 `EDT-press-non-editable` / `EDT-key-enter-non-editable`: clicking a read-only cell writes an edit descriptor
     for it. The open editor closes and nothing opens (`cellClick` doesn't check `column.editable`).
   - Q3 `EDT-key-home-end-leaves-editor`: Home/End inside an editor move grid focus to another cell while the editor
     stays open. **Confirmed in KR in the browser; KA doesn't do it.** You can't press End to reach the end of the text.
   - Q4 Ctrl+Shift+click toggles (Ctrl wins), with no range-toggle.
   - Parity, not a bug: ArrowUp from the first data row enters the header (one matrix for thead+tbody).
4. **Simplifications** to verify or fix: pointer selection is modeled on `click`, while KR uses press/release with a
   5px drag threshold. Shift+ArrowUp from the first data row: KR passes index −1 to `slice()` (looks like it clears
   the selection), and we clamp.

## Spec gaps (kendo-themes)

- There is no edit state on `TableTd` / `GridDataRow`. The adapter adds `k-grid-edit-cell` / `k-grid-edit-row` by
  class name, taken from the grid templates and KR.
- The `Textbox` spec doesn't forward handlers to its `<input>`. The adapter catches `input` events by bubbling.
- `GridHeaderCell.sortable` adds `k-sortable` **and** always renders a sort icon, so a sortable-but-unsorted
  column can't be drawn. The adapter sets `sortable`/`sorted` only on sorted columns. The spec has no `aria-sort`;
  the adapter adds it (`none`/`ascending`/`descending`, as KR does).
- `TableTd.focus` (`k-focus`) is unused. KR relies on real DOM focus + roving `tabindex` and never sets `k-focus`.

## Parity with KendoReact

KR passes 24 of the 27 shared DOM scenarios. Its 3 divergences are under Sorting and Paging. One more scenario
(dropping a quirk rule) is core-only. The KR run discriminates: giving KR `navigatable={true}` instead of `{mode:'incell'}` fails 4 scenarios.

Harness notes (none of these is a behavior difference):
- **Focus timing.** After Escape, KR focuses the cell, the edit `<td>` re-renders, focus drops to `<body>`, and KR
  re-focuses the cell a tick later. Focus assertions poll (`expect.poll`); contracts don't model timing.
- **Ctrl+click** is a right-click in macOS Chromium, so the suite uses Cmd there. Both accept `ctrlKey || metaKey`.
- **The caret** is placed with `setSelectionRange`, not End (Q3). KR's app code selects the whole value on edit;
  our adapter doesn't. That difference is unasserted.
- **License.** Unlicensed KR/KA source shows a watermark/banner that intercepts clicks. `@progress/kendo-licensing`
  is aliased to this package's activated copy for both projects; with the alias off, both show the banner again.
- These are hand-built fixtures, not the examples app; the KR fixture copies its app code. Running
  against the served page (`npx nx serve examples --port <n>`) would need the suite in kendo-e2e.

## Parity with Kendo Angular

The same suite runs against KA: **17 of 27 conform.** The 6 navigation/selection/editing divergences are below;
sorting and paging add 4 more (see those sections). Each divergence was probed at the exact
step and is registered in the fixture (`divergences: { testTitle: reason }`). The suite runs those as `it.fails`, so
they stay checked: if KA starts conforming, the test fails and the entry has to go. A guard test fails on stale titles.

| # | Scenario step | KR (= contract today) | KA | Where KA's behavior lives |
| --- | --- | --- | --- | --- |
| 1 | Tab into the grid | first data cell | first **header** cell (`th tabindex=0`) | Grid navigation |
| 2 | Escape in the editor | closes, value kept | closes, **value discarded** | `kendoGridInCellEditing` (`cellCloseHandler` returns early on Escape) |
| 3 | Enter in the editor | commits, editor moves down | commits, **stays** on the cell | Grid / directive |
| 4 | Tab in the editor | next editable cell's editor | closes, focus falls to `<body>` | editor-to-editor Tab is **demo app code** (`incell-tab` directive) |
| 5 | Enter in editor (cross-feature) | as 3 | as 3 | |
| 6 | End in the editor (Q3) | grid focus jumps to the last cell | caret to end, editor stays | KR-only quirk |

Conforming: the no-navigation tabindex, click / Ctrl / Shift selection, Space and Shift+ArrowDown, click selects
**and** edits, Ctrl+click in the editor doesn't toggle, Space/Shift+Arrow inert in the editor, Q2 (clicking a read-only
cell closes the editor), and Enter on a cell opening the editor.

What this tells us:
- **The HTML contract holds across suites.** `k-selected`, `k-grid-edit-cell`, roving `tabindex` and real focus mean
  the same thing in both, so one DOM suite runs unchanged. Every failure is a behavior difference, none is markup.
- **The behaviors don't agree.** Tab entry, Escape, Enter and Tab-in-editor differ, so "the reference behavior" is a
  team decision per row, not something we can extract from one suite. The open ones are listed in `../README.md`.
- **The logic lives in different places.** KA ships in-cell editing as a built-in directive, while KR leaves
  Escape/Tab exit to app code. Both leave editor-to-editor Tab to app code.
- **Seams.** `kendoGridSelectBy` flips `selectable=false` to `true` in `ngOnInit`, so the fixture disables selection
  with `{enabled:false}`. KA opens the editor asynchronously, so the suite polls edit state as well as focus.
- **Mutation checks discriminate:** `[navigable]=false` fails 7 (baseline 6), and `selectable.enabled=false` fails 11.

KA harness notes (not behavior): the fixture imports `@angular/compiler` (prebuilt packages are partial and get
JIT-linked), `zone.js` and `@angular/localize/init`. The dep scan needs `experimentalDecorators`. Imports from
outside KA resolve from KA (`resolveFromKa`), so there is one Angular runtime. Type-checking uses KA's `tsc` on the
generated tsconfig; Angular **template** bindings are not type-checked.

## Sorting (realism step 1)

Data operations go through `@progress/kendo-data-query` (`process`), the same package and version (1.7.4) KR and KA
use. This is a shared framework-agnostic package, not a shared runtime. `Config.data` replaces `rowIds`. Row positions
are read from the **sorted view** (`Ctx.rows`), while selection and the edit are stored **by id** (`edit: {id, c}`),
so they follow the data item. Two steps: `SRT-press` (header press) and `SRT-key-enter` (Enter on a header cell).
`'' → asc → desc → ''`; single mode replaces the sort; multiple mode moves the pressed column to the end.

Fixtures: KR `sortable={{mode}}` + `autoProcessData`; KA `[sortable]="{mode}"` + `kendoGridBinding`. Sorting
is on (`single`) in every scenario, so the older scenarios now also run with a sortable header.

| Scenario | core | KR | KA |
| --- | --- | --- | --- |
| click cycles asc / desc / none (`aria-sort`, order) | ✓ | ✓ | ✓ |
| single mode replaces the sort | ✓ | ✓ | ✓ |
| multiple mode: order numbers, unsorting removes | ✓ | ✓ | ✓ |
| Enter on a header sorts, focus stays | ✓ | ✓ | ✓ |
| sorting off: header click is inert | ✓ | ✓ | ✓ |
| selection follows the item across a sort | ✓ | ✓ | ✓ |
| sort while an editor is open: the editor stays on its item | ✓ | ✓ | closes the editor |
| **DECISION** typing in the sorted column | re-sorts live, editor keeps focus and value | re-sorts live, **focus lost**; with the page's renderer each key **replaces the value** ("Zed" → "d") | **never re-sorts**, not even after commit (stale order until the next sort) |

The last row is the first glitch this effort was meant to surface: three implementations, three behaviors, and two
of them are visibly broken. Neither KR nor KA has a test for it. Probed step by step:
- KR: each keystroke → `onItemChange` → `autoProcessData` re-sorts → the row moves → the focused input is blurred
  (`<body>`). The KR e2e page renderer (app code) runs `input.select()` on re-render, which re-focuses the input with
  the text selected. Stubbing `select()` leaves focus on `<body>`, so the Grid loses focus on its own.
- KA: `kendoGridInCellEditing` writes into the data item in place, and `kendoGridBinding` doesn't re-process.

The contract row is provisional (our core's answer). The alternative is "re-sort when the edit closes". The team has to
pick one; both are cheap in the core.

Mutation check: disabling `isSortable` fails the 7 sorting scenarios on the core.

## Paging (realism step 2): the falsifiability test

The question: does a new feature *add* rules, or does it force edits to existing ones? If every feature rewrites the
others, the rules are the same spaghetti as the suites, just in one file.

What paging took:
- **2 new rules, 0 existing rules changed.** `PGR-press` (a new mode-less `pager` event) and `PGR-key-page`
  (`PageDown PageUp` in browsing, `needs: ['navigation','paging']`).
- Plumbing: `State.skip`, the `pager` input, the `pageChange` intent, `data.ts` applies `skip/take` through
  `process`, and the engine knows the new mode-less event.
- **1 edit to an existing outcome:** `select()` now keeps the Shift anchor as an index across pages (over the sorted,
  unpaged rows). Before, the range was computed on the current page. That is a cross-feature rule, and it lives in
  the outcome, not in a rule.
- Harness: the browser viewport is now 1280×800. KR's pager is responsive by `window.innerWidth <= 768` and swapped
  its page buttons for an input in the 414 px default iframe.

Sorting keeps the current page in all three (neither KR nor KA resets `skip` on sort).

| Scenario | core | KR | KA |
| --- | --- | --- | --- |
| pager: page number, Next, Previous, Last, First | ✓ | ✓ | ✓ |
| PageDown / PageUp on a data cell; focus stays on the cell | ✓ | **inverted** (PageUp = next) | page changes, **focus resets to (0,0)** |
| sorting keeps the current page | ✓ | ✓ | ✓ |
| selection follows the data item across pages | ✓ | ✓ | ✓ |
| **DECISION** Shift+click on another page: the range spans pages | ✓ | range within the current page | ✓ |
| **DECISION** page change while editing: the editor is back on return | ✓ | ✓ | **closes and cancels** the edit |

KR's PageUp/PageDown inversion goes against the spec's `@keyboard` rows. It is the clearest "suites diverge from the
written spec" case so far: the row is written down, and nothing enforces it. The two DECISION rows split KR and KA
both ways, so the team has to pick; our core currently follows KA for the range and KR for the editor.

## Not done yet

- Realism steps queued: filtering (filter row), grouping, column resize/reorder.
- Out of the slice: inline/dialog edit, cell selection, drag selection, checkbox column, page sizes, virtual scrolling.

