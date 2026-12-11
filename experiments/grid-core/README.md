# Grid core experiment: outcome so far

Can a framework-less reference Grid plus one behavioral DOM test suite stop the Kendo suites from drifting apart, and
give designers something interactive? This folder holds the experiment. The details are in
[slice/CONTRACT.md](slice/CONTRACT.md). It uses KendoReact and Kendo Angular as sources on purpose, outside RFC
principle 10, so it lives outside `playground/`.

## The problem

1. Designers work against static kendo-themes specs and miss about half the glitches, because nothing is interactive.
2. Suites implement from word of mouth. Behavior is rarely written down, and when it is, nothing enforces it. No
   amount of docs or specs fixes that alone: **suites are bound to diverge from whatever is only written down.**

## The answer being tested

- **A JS reference Grid** (kendo-themes spec Views + a framework-less core) that designers build components and demos
  with.
- **A behavioral DOM test suite** that validates the reference and ships to every suite's CI, like the snapshot tests
  already do. Each suite lists its known differences; every difference must be decided, and none drifts silently.
- The suite is the line for "where do we stop re-implementing?". The reference implements exactly what the scenarios
  cover; a glitch a designer finds becomes a scenario first. Suites never consume the reference, they only pass its
  tests. A shared runtime is a no-go, because the "common" packages are nowhere near that level of sharing.

**THE RISK: HOW REALISTIC THE REFERENCE MUST BE FOR DESIGNERS.** If it is too thin, designers miss the glitches again
and problem 1 is unsolved. If it is too rich, we re-implement the product, the scope never ends, and "what, not how"
is gone. So far, data operations come from `@progress/kendo-data-query` (shared by KR and KA), not from the core.
That is unproven, and it decides whether the effort works.

## What exists

Five features that compete for the same keys and clicks: **navigation, row selection, in-cell editing, sorting, paging.**

- **The brain:** `slice/src/core/rules.ts` (*what* happens: a flat list of rules, each with its event, keys, mode,
  features, guard and source) and `outcomes.ts` (*how* state changes). `index.ts` is the generic engine that runs the
  rules and computes the mode × event chart from them (`chartOf`). About 560 lines in total,
  no DOM, no framework.
- **The reference grid:** `slice/src/dom/SliceGrid.tsx` renders the kendo-themes spec Views from core state.
  `npm run demo` → http://localhost:5180, with feature toggles, the intent log and a live rules panel (the computed
  chart) showing which rules ran.
- **The suite:** 27 DOM scenarios (`slice/test/suite.ts`) that assert only on what the user sees (focus, `k-selected`,
  `k-grid-edit-cell`, `aria-sort`, pager). The same file runs unchanged against our core, the KendoReact Grid and the
  Kendo Angular Grid, all built from source and licensed, in Chromium. There are also 39 core transition tests.

## How to run

```sh
cd experiments/grid-core/slice
npm ci
npm run demo   # our grid only, needs nothing outside kendo-themes → http://localhost:5180
npm test       # core + the suite against our grid, KendoReact and Kendo Angular
```

`npm test` and `npm run typecheck` build KendoReact and Kendo Angular from source, so they need
`kendo-react-private` and `kendo-angular-private` checked out **next to** `kendo-themes`, with their dependencies
installed, and an activated Kendo UI license (`npx kendo-ui-license activate`).

## Evidence

| | core | KendoReact | Kendo Angular |
| --- | --- | --- | --- |
| DOM scenarios passing (of 27) | 27 | 24 | 17 |

1. **The HTML contract holds across suites.** One suite runs against three implementations, and every failure is a
   behavior difference; none is markup. This is what makes a shipped behavioral suite possible.
2. **The suites disagree, and it's undetected today.** There are 13 registered divergences, each probed to a source
   line. A divergence runs as an expected failure, so if a suite starts conforming, the entry has to go.
3. **Real glitches surfaced that no existing test catches:**
   - Typing in the sorted column: KR re-sorts and loses focus (with the example renderer, each key replaces the
     value), while KA never re-sorts.
   - KR's PageUp/PageDown are inverted against the spec's written `@keyboard` rows.
   - KA's PageDown resets focus to the first cell.
4. **"Core" logic is scattered, including into app code.** KR's Escape/Tab-to-exit in-cell editing lives in the
   example's cell renderer, not in the Grid. Keyboard in-cell editing needs three separate KR props.
5. **The rules' shape holds so far.** Paging added 2 rules and changed none; one cross-feature rule (a Shift range
   across pages) was one edit in `select()`. Feature exclusion is visible as `needs`/`unless` plus the two modes
   (browsing and editing). The chart is computed from the rules, not authored. XState was tried and dropped: it was more code, the edit-mode guard repeated 15 times,
   and the diagram was mostly self-loops.

## Open decisions (for designers)

Rows the suites split on. Whatever is decided, the suite enforces it in every suite.

| Behavior | KR | KA | Core today |
| --- | --- | --- | --- |
| Tab into the grid lands on | first data cell | first header cell | KR |
| Escape in the editor | closes, keeps the value | closes, discards the value | KR |
| Enter in the editor | commits, moves down | commits, stays | KR |
| Typing in the sorted column | re-sorts live, loses focus | never re-sorts | re-sorts live, keeps focus |
| Shift+click on another page | range within the current page | range across pages | KA |
| Page change while editing | editor is back on return | closes and cancels | KR |

## Next

Filtering (filter row), grouping, then column resize/reorder. That is the realism push against THE RISK. Scale is
proven by growing the Grid, the most complex component; everything else is simpler.
