# Experiment: Code → Figma Kit Generation

> **Temporary file.** Tracks a long-running experiment across sessions. Delete before the work goes to production.
> Agents: read this first, keep it up to date as decisions are made, and append to the log at the bottom.

## Goal

Stop updating the Figma UI kits by hand every release. Treat the kits as a **projection of source**: the `packages/html` package (specs + theme CSS) is the source of truth, and the Figma kits are generated from it.

## Status

**Phase:** Prototype — Button extraction works end-to-end; Figma plugin built but not yet run in Figma.

**Scratch Figma file:** [AutoKit](https://www.figma.com/design/kvboCPHyx1Hv0kCmXLKCir/AutoKit) (fileKey `kvboCPHyx1Hv0kCmXLKCir`).

### Prototype layout — `experiments/figma-kit/`

| Path | Role |
|---|---|
| `templates/<name>.figma.tsx` | Figma template (D2): variant matrix + `componentName`, `columns`, `annotations` (selector → `data-figma-*`) |
| `scripts/run.mjs` | Pipeline: SSR template → Playwright + theme `dist/all.css` → CDP declared styles → normalize → extract → kit JSON + report + plugin bundle |
| `scripts/declared.mjs` | Resolves the *authored* value per property from CDP matched rules (cascade, `!important`, shorthands, inheritance) → `var()` token |
| `scripts/page/fk.js` | In-page `window.__fk`: `prepare` (annotations, ids), `normalize` (D4 polyfills), `extract` (node tree with `{ value, token }`) |
| `plugin/` | Deterministic Figma dev plugin; `dist/code.js` has the kit JSON inlined at build time |
| `out/` (gitignored) | `<name>.<theme>.json`, `.png` (reference render), `.report.md` (rewrites, raw values, variables) |

### How to run

1. `npm run sass` once, if `packages/<theme>/dist/all.css` is missing.
2. `node experiments/figma-kit/scripts/run.mjs button [--theme meridian]`
3. In Figma Desktop, open the AutoKit file and go to Plugins → Development → Import plugin from manifest… → `experiments/figma-kit/plugin/manifest.json`. Then run **Kendo AutoKit (experiment)**.
4. Rerunning the plugin deletes and rebuilds the generated set. This breaks instances until P1 is solved.

## Decisions

| # | Decision | Rationale |
|---|----------|-----------|
| D1 | Kits will be **leaner** than today — less content per page. | Current kits are too polluted; do not replicate them 1:1. |
| D2 | **Dedicated Figma templates** in the html package define kit structure (texts, nested instances, which variants exist). | Developers own structure; tooling stays a dumb converter. Avoids variant explosion (e.g. Button = 12,600 raw combos). |
| D3 | The transformer only does **HTML/CSS → canvas** conversion. | Keeps the tool generic; curation lives in templates. |
| D4 | Unsupported CSS is handled by a deterministic **normalization ("polyfill") pass** in the browser before extraction. Every rewrite is logged. | Figma can't express everything CSS can; lossy is OK if predictable. |
| D5 | **Everything binds to tokens** (color, spacing, typography, radius, elevation…) as Figma variables — no raw values unless unavoidable. | Kits must stay in sync with themes; raw values drift. |
| D6 | **Circular instance dependencies** are detected at build time (topo sort / SCC) and **fail loudly**; resolved case-by-case in templates. | Figma forbids recursive instances. Not a blocker (see F4). |
| D7 | **No intermediate / component-level variables.** Bind only to the theme's own tokens. Axes like `themeColor` stay **variant properties**, not variable modes; switching the variant on an instance swaps to a component already bound to e.g. `color/primary`. | Intermediate variables (e.g. `Button/solid/fill`) would bias the implementation, and developers would start using them. Modes would *require* them, so modes are rejected. |
| D9 | Output must support the **base-component pattern** (see F7): a private `_Base <Component>` set holds shared structure, and each public variant is an instance of it with overrides. | Paying customers **duplicate the kit file and customize it**. Structural edits must be one change in the base, not an edit per variant. Hidden from library consumers (the `_` prefix isn't published). |
| D8 | Variant property names follow **spec option names** where they differ from generic terms, e.g. `themeColor`, never `Theme`. | "Theme" is reserved for the real theming (themes/swatches) later. |

## Findings

- **F1 — Figma write paths**
  - REST API: no canvas writes (only comments/metadata; Variables write API is Enterprise-only).
  - Plugin API: full write — `createComponent`, `combineAsVariants`, auto layout, variable binding, in-place updates. Runs inside Figma.
  - Figma MCP `use_figma` ("write to canvas"): runs Plugin API JS from an agent (Copilot CLI supported). Needs Full seat. Limits: 20kb response/call, no images, no custom fonts. Docs: https://developers.figma.com/docs/figma-mcp-server/write-to-canvas/
  - code.to.design `/html-component` (3rd party, paid): annotated HTML (`data-c2d-*`) → clipboard component set. Validates the approach; vendor dependency. https://divriots.com/blog/generate-figma-components-from-html/
- **F2 — Source already exposes a variant matrix.** Specs export `Component.options`, `.states`, `.variants`, `.defaultOptions`, `.className` (see `packages/html/src/button/button.spec.tsx`).
- **F3 — Existing tooling to reuse:** `scripts/capture.mjs` (Playwright rendering of all components/themes), `scripts/resolve-variables.js` (resolved token metadata → `dist/meta/variables.json`).
- **F4 — No cross-component import cycles.** `madge` on `packages/html/src`: 291 cycles, all intra-component barrel loops (`index.ts` ↔ own templates), **0 cross-component**. Real recursion risk is structural within a component (TreeView, Menu submenus, Grid hierarchy).
- **F5 — Compiled CSS already references tokens as CSS custom properties.** `packages/meridian/dist/all.css`: ~1,600 `var(--kendo-spacing…)`, ~2,300 `var(--kendo-color…)`, ~460 `var(--kendo-font…)`. Extractor can read the *declared* value (via CSSOM / CDP `CSS.getMatchedStylesForNode`, not `getComputedStyle`) and bind directly — no value→token reverse lookup. `calc()` expressions can't bind → raw fallback + report.

- **F6 — First Button run (Meridian):** 90 variants, 22 variables bound, 18 outline→ring rewrites. Unbound (raw) values:
  - `border-width: 1px`: not tokenized in the theme.
  - `box-shadow`: raw rgba. Candidate: effect styles.
  - Synthesized focus-ring radius: computed, not declared. Candidate: derive the token from the host radius.
  - `color-mix(in srgb, var(--x) N%, transparent)` hover/active/border colors: can't bind to a single var. Candidates: a variable with alpha, or bind to `--x` and set paint opacity to N%.

- **F7 — Base-component pattern in today's manual kits.** For example, the "BASE COMPONENTS" section holds `_Base Button` (size variants: medium/small/large/extra small). Public `Button` variants (fill/themeColor × state) are built from its instances with color overrides.
  - A main component is any variant inside a set. A base component is a *separate, private* set nested into the public variants. They're different things (easy to confuse when first testing).
  - Who benefits: people editing the kit file (our designers and customers who duplicate it), not library-only consumers.
  - How to generate it (compatible with D7):
    1. Group the variants by the base axes (e.g. Size).
    2. Diff the extracted trees across the other axes (fill, themeColor, state), matched by node path and property.
    3. Invariant values go into the base, bound directly to tokens.
    4. Differing values become instance overrides, still bound directly to tokens. No intermediate variables.
    5. Structural differences (e.g. the focus ring exists only in focus) either go into the base as a hidden layer that the variant toggles on, or are reported (fail loudly).
  - The template declares the base axes, e.g. `baseAxes: ['Size']`.

## Proposed architecture (draft)

```
html Figma templates (annotated TSX)
  → Playwright render with theme CSS
  → normalize pass (polyfills, D4)
  → extract DOM → JSON (layout, declared styles w/ token refs, SVG icons, annotations)
  → Figma builder (plugin / use_figma): topo-sorted build, create/update components, bind variables
```

### Template annotations (draft vocabulary)

| Attribute | Meaning |
|-----------|---------|
| `data-figma-component="Button"` | Root of a component; siblings with the same name form a component set. |
| `data-figma-variant="size=md, state=hover"` | Variant properties for this root. |
| `data-figma-text="Label"` | Text property. |
| `data-figma-bool="Show icon"` | Boolean (visibility) property. |
| `data-figma-instance="Icon"` | Emit an instance of an already-generated component, not flattened layers. Defines the build graph. |
| `data-figma-flatten` | Emit as plain layers (cycle breaker / opt-out). |
| `data-figma-slot="Content"` | Slot / instance-swap property. |

Proposed location: `packages/html/src/<component>/figma/<component>.figma.tsx` (TBD).

### Normalization rules (draft)

| CSS | Figma output |
|-----|--------------|
| `::before` / `::after` | Materialized as real child elements |
| `outline` / `outline-offset` | Stroke on wrapper frame, or drop shadow with spread |
| `box-shadow` (focus rings, elevation) | Figma drop/inner shadow effects |
| `display: grid` | Figma grid auto layout; fallback nested auto layout |
| `display: flex` | Auto layout |
| Fonts | Mapping table to available Figma fonts |

## Open questions

- Q1: Builder runtime — local dev plugin vs. `use_figma` via MCP vs. both (plugin for CI-like runs, MCP for iteration)?
- Q2: Which theme(s)/swatches map to Figma variable **modes**?
- Q3: How are Figma variables created/kept in sync from `variables.json` (plugin vs. Enterprise REST)?
- Q4: Exact template location and naming convention.
- Q5: Icons — SVG source and how they map to an Icon component set.
- Q6: Base-component details (D9/F7):
  - Which axes form the base? Size only, as today, or per component?
  - Structural differences: include them hidden in the base, or keep separate bases?
  - Interaction with P1: base and public keys must both stay stable across reruns.

## Parked

- **P1 — Update-in-place of existing Figma components.** Needed so consumer files keep instance links. Idea: store a stable id in `setSharedPluginData` on generated nodes; on rerun, match and mutate instead of recreate (component keys preserved → "library update available"). Research later.

## Next steps

1. Run the plugin in AutoKit, fix API errors, and compare the result with `out/button.meridian.png`.
2. Validate token binding (F5) on that Button: variables panel, and variables bound on fills, strokes, padding, gap, radius and font size.
3. Address the first-run raw values (F6).
4. Base-component output (D9/F7) for Button: `_Base Button` by Size, public variants as instances with overrides.
5. Icons as instances of an Icon component set, instead of flattened SVG (D2 nested instances, build order per D6).
6. Decide Q1 based on the dumb test.

## Log

- 2026-09-29 — Initial research & brainstorm. Recorded D1–D6, F1–F5, P1.
- 2026-09-29 — Button prototype in `experiments/figma-kit/` (extract pipeline + Figma dev plugin). Recorded F6.
- 2026-09-29 — First plugin run in AutoKit. Rejected themeColor as a variable mode (it would require intermediate variables), recorded D7/D8, and renamed the axis to `themeColor`. Fixed the focus ring (the browser grid stretched buttons; the ring now uses STRETCH constraints). The transparent stroke on solid-base is faithful (`border-color: transparent`), so it's kept.
- 2026-09-29 — Found the base-component pattern in the manual kits. Customers duplicate and customize the kit, so it must be supported: recorded D9, F7 and Q6.
