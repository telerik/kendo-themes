# Kendo Themes HTML Components

A collection of HTML helpers used for developing Kendo UI themes.

## Figma kit pages

Run `npm start` from the repository root and open `/figma` for the kit index.
For example, `/figma/scheduler/scheduler` reuses the devkit's theme selector and
supports Fit and 100% viewing.

Figma compositions live in `figma/{family}/{component}/*.figma.tsx`, outside the
static `src/` specs and published component exports. Shared authoring blocks and
their styles live in `figma/shared/`; component-specific styles stay with their
composition, and the viewer belongs to `devkit/`. Compositions consume the
canonical specs directly. Browser positioning stays in local React layout
effects. Pages with positioning expose `[data-figma-ready="true"]` when captures
can proceed; CSS-only pages do not need a positioning runtime or readiness marker.
The viewer passes the selected theme as an optional `theme` prop. Theme-specific
reference pages show a recoverable notice when another theme is selected, rather
than importing devkit state or failing permanently.

The catalog preserves the manual kit's family/component names. A page appears
automatically when its matching `{family}/{component}/{component}.figma.tsx`
exists; pending migrations do not appear in the index. See `figma/AGENTS.md` for
the authoring contract. Scheduler is the approved reference; other pages are
now available here alongside Styles and Icons. The retained experiment originals
are not runtime dependencies of these pages. Automatic Figma export remains
separate.

## Basic Usage

## Authoring Tests

### Reference Rendering

Create tests for the reference rendering for components and their features in `/src/[component]/tests` by using the HTML components to remove repetition:

* Create the TSX test and use the respective HTML component `src/[component]/tests/[component]-[scenario]-[platform].tsx` (see [reference](https://github.com/telerik/kendo-themes/blob/307e03bf8d0f86769d3a294d33102d407151c640/packages/html/src/button/tests/button-solid.tsx))
* Create the HTML template `src/[component]/tests/[component]-[scenario]-[platform].html` (see [reference](https://github.com/telerik/kendo-themes/blob/307e03bf8d0f86769d3a294d33102d407151c640/packages/html/src/button/tests/button-solid.html))
* Make sure the compiled script is referenced in the HTML page ( see [reference](https://github.com/telerik/kendo-themes/blob/307e03bf8d0f86769d3a294d33102d407151c640/packages/html/src/button/tests/button-solid.html#L11))

The output (`.html`) is updated as part of the CI build and committed automatically. Review the output in PRs for correctness.

### Per-Suite Rendering

Follow the process established by your team to create and update reference tests.
The test pages are typically created from live examples with some formatting and filtering applied.

The workflow can look like this:

1. Create a runnable example, either for a new scenario or an existing reference demo.
1. Wrap the actual example in a `<div id="test-area" class="grid">` (see [reference](https://github.com/telerik/kendo-themes/blob/b777e466fa0275f165be5646e51f5be577d55c36/tests/visual/src/reference/buttons/buttons-blazor.html#L24)).
1. Copy and reference the [styles.css](https://github.com/telerik/kendo-themes/blob/develop/packages/html/assets/styles.css) stylesheet in your example.
1. Run the demo and copy the source code of the page.
    1. Either manually, by using the [Pretty HTML](https://pretty-html.stackblitz.io/) tool or an [existing page](https://github.com/telerik/kendo-themes/blob/b777e466fa0275f165be5646e51f5be577d55c36/tests/visual/src/reference/buttons/buttons-blazor.html#L1-L22) as a template.
    1. Or by running `npm run test:render-test-pages`, which snapshots the rendered test pages with Playwright (see `scripts/render-test-pages.mjs`).
1. Create a new file following this name template: `packages/html/src/[component]/[component]/[component]-[scenario]-[platform].html`
1. Create a PR and submit the new example.
