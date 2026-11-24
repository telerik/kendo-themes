# Figma page authoring

These pages are browser-mounted React compositions, not static component specs.
The approved reference is `scheduler/scheduler/scheduler.figma.tsx`, its adjacent
native examples/isolation adapter, and `shared/layout.tsx`.

## Composition

- Put a page in `{manual-kit-family}/{component}/{component}.figma.tsx`. Keep
  component-owned example compositions, assets, data and isolation styles beside it.
- The default export must render the whole page. Author its hierarchy explicitly
  with `Page`, `PageHeader`, `Frame`, `Row`, `Column`, `LayoutGrid`,
  `ComponentSet` and `Example` from `shared/layout`.
- For new pages, keep native examples in the `.figma.tsx` by default. Use
  file-local helpers for repeated or bulky markup instead of creating an
  `-examples.tsx` file by convention. Split out specimen content only when it
  materially improves readability; keep page arrangement in `.figma.tsx`.
  Leave existing `-examples.tsx` files in place.
- The viewer passes the current theme as an optional `theme?: string` prop.
  Theme-specific reference pages can use it without importing devkit context.
  Show a visible unsupported-theme notice that recovers on theme change rather
  than throwing into the viewer's persistent error boundary.
- A loop over variants is fine; a generic renderer that discovers, regroups,
  clones or repositions page content is not. Do not retain `chrome`,
  `setOptions`, coordinate tables or post-render annotation maps as an implicit
  rendering contract.
- Use independent nested flex/grid groups. Share alignment only where the JSX
  explicitly requests it. Modest layout rearrangements are intentional.
- Retain accepted section grouping and comparative row/column relationships.
  Content-driven sizing is not a reason to regroup the page into new galleries.
- For aligned sections, declare the column count on their common grid parent
  and use `layout="grid" columns="subgrid"` on intermediate Examples and
  `columns="subgrid"` on nested LayoutGrids. They span and inherit the parent's
  content-sized columns and column gap; each section keeps its own row gap.
  Grid Example captions span all columns. Independent grids still size locally.
  Use `columnSpan` for a heading or subgrid spanning a subset of tracks.
  Share the innermost comparison columns too: aligning fill-mode groups alone
  does not align their content/position columns across sizes or state rows.
  Keep native controls intrinsic with `style={{ justifyItems: 'start' }}` when
  grid columns also contain captions or differently sized specimens; align
  controls within those tracks instead of stretching them.
- Purple component-set boundaries are padded, in-flow CSS containers sized by
  their children. Never measure or absolutely position the enclosing sets.
- Use ComponentSet for actual variant sets. Standalone base parts belong in
  individually labeled Example/Frame containers, not synthetic variant sets.
  Keep its `name` as the set identity; use optional `label` when the accepted
  visible heading differs. Omitting `label` displays the name as before.
- Do not add authored presentation class names to the page composition.
  Common appearance belongs to shared blocks. Explicit example dimensions are
  props/styles. Necessary native ancestry isolation belongs in a small adjacent
  adapter, not in the shared vocabulary or canonical theme.
- Preserve the accepted page's real examples, states, variant identities,
  labels, base examples and hidden alternatives. Do not replace complex examples
  with simplified illustrations. Hidden alternatives remain out of visible flow.
- Old incidental coordinates and label typos are not layout requirements.
  Decorative header artwork is not a reason to imitate controls; retain existing
  intentional neutral placeholders.

## Native source

- Import real components from `packages/html/src` through relative imports.
  Keep canonical specs static and hook-free.
- Render native components as ordinary JSX through their supported props. Never
  call a component function directly or inspect/clone its returned React tree to
  inject attributes or unsupported children.
- No runtime imports, asset URLs, fetches or file-system reads from `experiments/`,
  generated `out/`, migration evidence, or another checkout.
- Move required browser-safe data/assets into the owning source folder. Do not
  ship frozen evidence dumps, Node-only loaders, hash-checking machinery, or
  server-only imports as page runtime dependencies.
- Preserve meaningful `data-figma-*` identities declaratively on rendered
  elements. Existing native component classes are not presentation class names.
- Preserve the canonical DOM before leaf export metadata. If the supported API
  cannot annotate an internal leaf, report that limitation rather than adding
  dummy spans, metadata-only effects or a native-tree patcher. Historical hidden
  alternatives unsupported by the current API are reported, not manufactured.
- Standalone native parts must retain their native selector and inherited font
  context through an adjacent isolation adapter. A bare element with a copied
  `k-*` class is not equivalent to the real part.
- Do not locally repaint canonical controls to match an old screenshot.
  Report actual source gaps instead of inventing new spec APIs or theme values.
- A typing collision with a standard HTML attribute does not justify dropping
  real native behavior. Coordinate a narrow canonical typing correction instead.

## Browser positioning

- Ordinary composition and sizing use CSS, not effects.
- When native examples need measured thumbs, event anchors, connectors or similar
  browser geometry, put the logic in a local `useLayoutEffect` in the
  `.figma.tsx`. The JSX declares content/states; the effect derives positions
  from rendered native anchors.
- Do not use percentage `thumbStyles`, old initializer scripts, a host
  presentation runtime, or a new shared positioning hook to hide that logic.
- Scope queries to a page ref. Handle font readiness, real stylesheet replacement,
  resize and relevant content/state changes. Coalesce updates and avoid observing
  your own writes forever.
- Native rerenders can replace internal anchors. Re-query current nodes and
  update observer registrations instead of retaining detached elements. Re-arm
  font readiness for subsequent font-loading cycles.
- Restore only owned properties and remove all listeners/observers/queued work on
  cleanup. Support React StrictMode. Report failures through React error handling;
  never signal readiness on failure.
- For pages with positioning, follow Scheduler's `data-figma-ready` contract:
  `pending` before first positioned paint, `false` during later invalidation,
  `true` after fonts/current styles/positioning settle, and `error` on failure.
  A browser may retain the old `link.sheet` while a replacement `link.href` loads.
- Do not copy Scheduler's entire effect into pages with no measured positioning.
  CSS-only pages do not need a positioning runtime or a fake readiness effect.
- Do not carry old measured popup offsets forward as constants when their native
  anchors change with the theme. Check actual anchor geometry, not only containment.

## Host and review

- Use the normal devkit `/figma/{family}/{component}` route. The viewer owns theme
  selection, fonts, Fit/100% scaling and errors; pages do not recreate that shell.
- The catalog uses the manual kit's families. Only implemented pages appear.
  Shared blocks, catalog and viewer changes must be coordinated centrally during
  parallel migrations.
- Existing experiment tests and historical HOLDs are not acceptance gates for
  this source migration. Do not port their harnesses or add component-specific
  Playwright files to the HTML package.
- Check the actual mounted page, its complete content, set containment and
  relevant theme/resize behavior. Use scoped ESLint/Stylelint and devkit
  typechecking. Temporary review scripts/screenshots belong in session artifacts.
- Variant counts alone are insufficient: compare each complete example's actual
  content, controls, rows and supported states. Do not lose a pager or toolbar
  while preserving its parent's variant identity. Compare isolated native part
  typography with the same part in its real component across themes.
  For repeated comparison matrices, measure corresponding native-control column
  starts across sizes/states while checking that native dimensions stay unchanged.
  A shared grid must remain in the measurement scope after conversion to subgrid;
  disappearance from a detector is not evidence that alignment was corrected.
- Check visible containment with intentional native clipping accounted for.
  `scrollWidth > clientWidth` alone does not establish visible overflow.
- For selected indicators, exercise no-selection and selection-restoration paths.
  Restore a hidden indicator's display before checking measurable geometry such
  as `offsetParent`; theme cycling alone does not cover this transition.
- Figma export/generator execution and Figma mutation are separate tasks.
