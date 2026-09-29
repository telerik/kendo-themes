# Experiment: Code → Figma Kit Generation

> **Temporary file.** Tracks a long-running experiment across sessions. Delete before the work goes to production.
> Agents: read this first, keep it up to date as decisions are made, and append to the log at the bottom.

## Goal

Stop updating the Figma UI kits by hand every release. Treat the kits as a **projection of source**: the `packages/html` package (specs + theme CSS) is the source of truth, and the Figma kits are generated from it.

## Status

**Phase:** Research / brainstorm — feasibility confirmed on paper, no prototype yet.

## Decisions

| # | Decision | Rationale |
|---|----------|-----------|
| D1 | Kits will be **leaner** than today — less content per page. | Current kits are too polluted; do not replicate them 1:1. |
| D2 | **Dedicated Figma templates** in the html package define kit structure (texts, nested instances, which variants exist). | Developers own structure; tooling stays a dumb converter. Avoids variant explosion (e.g. Button = 12,600 raw combos). |
| D3 | The transformer only does **HTML/CSS → canvas** conversion. | Keeps the tool generic; curation lives in templates. |
| D4 | Unsupported CSS is handled by a deterministic **normalization ("polyfill") pass** in the browser before extraction. Every rewrite is logged. | Figma can't express everything CSS can; lossy is OK if predictable. |
| D5 | **Everything binds to tokens** (color, spacing, typography, radius, elevation…) as Figma variables — no raw values unless unavoidable. | Kits must stay in sync with themes; raw values drift. |
| D6 | **Circular instance dependencies** are detected at build time (topo sort / SCC) and **fail loudly**; resolved case-by-case in templates. | Figma forbids recursive instances. Not a blocker (see F4). |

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

## Parked

- **P1 — Update-in-place of existing Figma components.** Needed so consumer files keep instance links. Idea: store a stable id in `setSharedPluginData` on generated nodes; on rerun, match and mutate instead of recreate (component keys preserved → "library update available"). Research later.

## Next steps

1. Dumb test: Button only — one Figma template, Playwright extract → JSON, builder creates a component set in a scratch Figma file.
2. Validate token binding (F5) on that Button.
3. Decide Q1 based on the dumb test.

## Log

- 2026-09-29 — Initial research & brainstorm. Recorded D1–D6, F1–F5, P1.
