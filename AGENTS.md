# Experiment: Code → Figma Kit Generation

> **Temporary file.** Tracks a long-running experiment across sessions. Delete before the work goes to production.
> Agents: read this first, keep it up to date as decisions are made, and append to the log at the bottom.

## Goal

Stop updating the Figma UI kits by hand every release. Treat the kits as a **projection of source**: the `packages/html` package (specs + theme CSS) is the source of truth, and the Figma kits are generated from it.

## Status

**Phase:** Round trip (figma → code → figma). Goal: replicate the existing Meridian kit closely enough to replace it silently (F10). Step 1 is a lossless dump of the reference kit with the Inspector plugin.

**Scratch Figma file:** [AutoKit](https://www.figma.com/design/kvboCPHyx1Hv0kCmXLKCir/AutoKit) (fileKey `kvboCPHyx1Hv0kCmXLKCir`).

**Reference kit:** [Meridian 1.1 (UNPUBLISHED)](https://www.figma.com/design/eHmLhDnSTcgz71jadXHbGq) (fileKey `eHmLhDnSTcgz71jadXHbGq`). Button sections: base `27575:24945`, public `27575:25590`.

### Prototype layout — `experiments/figma-kit/`

| Path | Role |
|---|---|
| `templates/<name>.figma.tsx` | Figma template (D2): variant matrix + `componentName`, `columns`, `annotations` (selector → `data-figma-*`) |
| `templates/popup.figma.tsx` | Popup (`Content` = List / Empty) on page `AutoKit · Popup`: the first translucent surface (D16) |
| `scripts/run.mjs` | Pipeline: SSR each template → Playwright + theme `dist/all.css` → CDP declared styles → normalize → extract → compose → kit JSON + report + plugin bundle. Templates referenced as instances are added automatically. |
| `scripts/compose.mjs` | Nested instances + overrides (diff against the referenced variant), base-component split (D9), inline sub-components (`data-figma-define`), library instances (by key), dependency order + cycle detection (D6) |
| `scripts/library.mjs` | Library mode (D11): binds values to the kit's existing variables (name rule + value check; color-mix by value) and effect/text styles (by value) |
| `scripts/declared.mjs` | Resolves the *authored* value per property from CDP matched rules (cascade, `!important`, shorthands, inheritance) → `var()` token |
| `scripts/page/fk.js` | In-page `window.__fk`: `prepare` (annotations, ids), `normalize` (runs the workarounds' `normalize` hooks), `extract` (node tree with `{ value, token }`; workarounds plug in through `surface`, `effects` and `geometry`) |
| `scripts/page/workarounds/*.js` | **Workaround registry (D18)**: one file per thing that doesn't map 1:1 from code to Figma (pseudo-elements, negative margins, outline, backdrop blur, stretched SVG, translucency). Each documents itself (`css`, `figma`, `why`, `limits`) and implements hooks |
| `scripts/workarounds.mjs` | Bundles the registry + `fk.js` into the page script (`pageScript()`) and exposes the metadata (`loadWorkarounds()`) |
| `scripts/workarounds-doc.mjs` | Generates `WORKAROUNDS.md` from the registry |
| `plugin/` | Deterministic Figma dev plugin; `dist/code.js` has the kit JSON inlined at build time. In library mode it first syncs the global tokens (D12–D15): variables, then effect and text styles, then removals. Every change is logged old → new on the `AutoKit · Sync log` page and in shared plugin data (`kendo_autokit`, `sync:<ISO date>`). |
| `probe/` | One-off Figma dev plugin + browser reference (`reference.mjs`) that tested the D16 layer setups; results in `round-1…3.png` (F18) |
| `inspector/` | Read-only Figma dev plugin: dumps the selection (or page) with auto layout, variables/styles by name, property definitions, overrides and exposed instances; also exports the builder's sync log (`syncLog`) |
| `scripts/receive.mjs` | Local receiver on `localhost:4455` for Inspector dumps → `out/reference/<file>-<selection>.json` |
| `scripts/audit.mjs` | Consistency audit of a dump: layer-name, paint and size drift, unbound paints |
| `scripts/tokens.mjs` | Global tokens (F14, F16): resolves every `--kendo-*` on `:root` in the browser (derived colors and `calc` included), plus the elevation shadows and the `.k-h*` / `.k-display-*` text. Applies the D13 scope (exclusions, removals with their consumer impact, D15 recomputes) and diffs against the kit → `out/tokens.<theme>.{json,report.md}`. The JSON's `sync` object is what `run.mjs` inlines into the plugin. |
| `scripts/serve.mjs` | Preview server (`localhost:4460`): each template rendered with the theme CSS, the same markup the pipeline extracts, re-rendered on every refresh. Has a variant filter and an **As extracted** toggle (annotations + `arrange()`; layers hidden in Figma are dashed). A side panel shows what the last extraction rewrote or left raw. |
| `scripts/render.mjs` | Template SSR shared by `run.mjs` and `serve.mjs` |
| `out/` (gitignored) | `kit.<theme>.json`, `kit.<theme>.report.md` (sets, rewrites, raw values by category, variables), `<template>.<theme>.png` (reference renders) |

### How to run

1. `npm run sass` once, if `packages/<theme>/dist/all.css` is missing.
2. `node experiments/figma-kit/scripts/tokens.mjs` precomputes the global tokens, styles and removals and writes the sync object (D13–D15). Rerun it whenever the theme's tokens change; `run.mjs` picks the list up (`--no-tokens` skips it).
3. `node experiments/figma-kit/scripts/run.mjs [template...] [--theme meridian] [--library <dump> | --no-library] [--reuse]`
   - No templates means all templates.
   - `--library` defaults to `out/reference/<theme>-library.json` when that file exists (D11). In that mode the plugin must run **inside the kit file** (the Meridian copy), where the variables, styles and icon library exist.
   - `--reuse` skips rendering (about 90s for Button) and reuses the last extraction.
4. In Figma Desktop, open the AutoKit file and go to Plugins → Development → Import plugin from manifest… → `experiments/figma-kit/plugin/manifest.json`. Then run **Kendo AutoKit (experiment)**.
5. Rerunning the plugin clears the `AutoKit · …` pages it builds on and rebuilds them, so leftovers of interrupted or older runs go too. Anything placed there by hand is lost. `AutoKit · Sync log` is kept, and other pages only lose nodes the plugin tagged. This breaks instances until P1 is solved.

**Previewing the source:** `node experiments/figma-kit/scripts/serve.mjs` → http://localhost:4460/, to compare the code with what lands in Figma.

**Inspecting a Figma file:**

1. `node experiments/figma-kit/scripts/receive.mjs`
2. In Figma Desktop, import `experiments/figma-kit/inspector/manifest.json`, select the nodes, and run **Kendo AutoKit Inspector (experiment)**. With nothing selected, it dumps the whole page.
3. The dump lands in `out/reference/`. If the receiver isn't reachable, use the plugin's **Copy JSON** button instead.
4. `node experiments/figma-kit/scripts/audit.mjs out/reference/<dump>.json [--across Size,Content]` → `<dump>.audit.md`, which reports layer-name, paint and size drift plus unbound paints.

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
| D11 | **Library mode: bind, never create.** Values bind to the kit's existing variables and styles. Variables are matched by a name rule (`--kendo-color-on-primary` → `kendo-color-primary/on-primary`, `--kendo-spacing-1.5` → `kendo-spacing-1,5`) and their values verified; mixed colors are matched by value (e.g. `…/subtle-hover-opacity`). Effect and text styles are matched by value; bound shadow colors compare by variable. Anything unmatched stays raw and is reported. | F10: consumers' files point at these variables and styles. Value checks surface drift between the kit and the theme instead of hiding it. |
| D10 | **Code keeps spec names; templates map them to the kit's Figma labels** (`themeColor` → `Theme Color`, `md` → `Medium`). This supersedes D8 for labels. | Silent replacement (F10) needs the existing kit's names. `Theme Color` still avoids the bare "Theme" that D8 guards against. |
| D12 | **Token sync writes raw values.** The plugin writes the theme's precomputed values into the kit's variables before it builds components. Aliases survive only where the theme itself declares a plain `var()` to another kit variable. `Palettes` becomes a designer-only layer: Swatch colors stop aliasing it. | The theme has no palette layer, and code dictates the values. Re-pointing aliases would keep a structure that code doesn't own. |
| D13 | **Scope of the global token sync.** The values in code win: drifted kit variables are overwritten, and every overwrite is tracked (old → new value) so the drift stays visible. Excluded:<br>- scale inputs, listed by name: `spacing-base`, `border-radius-base`, `translucency-base`. A `*-base` suffix rule would also drop `color-base`, the base theme color;<br>- motion (duration, easing, transition),<br>- component-level values (`icon-size*`).<br>Kit-only variables to remove: the extra spacing steps (`8,5`–`11,5`, `25`–`30`), the obsolete `accent-color-icon`, and the `h1–h6`/`display1–4` font sizes. Those sizes are typography component values, not global tokens, so they move into the Heading and Display text styles. Elevation syncs into the kit's `Elevation/--kendo-elevation-N` effect styles by name. | Code is the source of truth. The kit keeps only what the theme defines globally, plus deliberate Figma workarounds. |
| D14 | **Elevation styles are shadows only.** The sync writes the theme's `--kendo-elevation-N` shadows into `Elevation/--kendo-elevation-N` and drops the kit's baked background blur. A normalization rule drops `backdrop-filter` when the element's fill is opaque, so those components bind the plain style. | In the theme, blur is set per component (`k-translucency-blur(n)`) and isn't tied to the level. With `translucency-base: 0%`, surfaces are opaque and a blur behind them is invisible (F15). |
| D15 | **`-opacity` colors: recompute the state colors, retire the component-specific ones.** The state colors (`*/subtle-hover-opacity`, `*/subtle-active-opacity`, `base/hover|active-opacity`, `inverse/on-inverse-opacity-*`, `surface(-alt)-transparent`, `opacity/transparent`) are rewritten on each sync from their base color plus a fixed alpha, taken from the kit's current value. `opacity/grid-*`, `opacity/outline-*` and `opacity/overlay-dark` are retired, since they're component-level (D13). Generated components still bind the base color plus paint opacity; the `-opacity` variables are a convenience for designers. | Figma can't alias a variable and add alpha, and the theme mixes one color at several percentages (F15), so one variable per color can't carry the theme. Recomputing keeps them from going stale, which several already have. |
| D17 | **A page is authored as a layer (HTML/CSS), and the plugin places everything from its measured boxes.** Sections, chrome, labels and set positions come from the layer page's layout, not from plugin constants. Chrome (`_Base Figma Header`, `Figma Separator`, `Base Components Title`) is shared markup, emitted as external kit instances with text overrides. | The component styles are right; the layout around them kept drifting because it was hand-coded twice (preview and plugin). One source for both keeps them equal. |
| D18 | **Everything that doesn't map 1:1 from code to Figma is a registered workaround.** One file per workaround in `scripts/page/workarounds/`, declaring `id`, `title`, `css` (what the code does), `figma` (what we build), `why` and `limits`, and implementing the hooks it needs (`normalize`, `surface`, `effects`, `geometry`). `fk.js` only runs the registry; the report lists which workarounds fired, and `WORKAROUNDS.md` is generated from it. New workarounds (the template-level `arrange()` structure, plugin quirks, token-level recomputes) move in as they're touched. | The exceptions are the hard part of the code → Figma mapping. They were scattered over `fk.js`, templates and the plugin, logged only in part and explained nowhere. A registry makes them findable, documented and testable. |
| D16 | **Translucency is one knob in the kit.**<br>- One created variable, `Translucency::kendo-translucency-opacity` (FLOAT 0–100, = 100 − `--kendo-translucency-base`, default 100; Figma reads a variable bound to opacity as a percentage). It's the only thing the sync creates: an exception to D11, because the kit has no counterpart.<br>- In generated components, a background declared through `--kendo-translucency-base` becomes a **`Translucency` layer holding a `Tint`**, both positioned absolutely and stretched, inset by the border width (Figma draws children over the frame's stroke), with the inner radius:<br>  - `Translucency`: an **unbound** hairline fill (alpha 0.0001: Figma renders no background blur without a fill above 0%, and a bound paint's opacity follows the variable's alpha) and the component's `backdrop-filter` as a **plain** background blur, 2 × (`6px + n × 2px`);<br>  - `Tint`: the base color at 100%, its layer opacity bound to the knob.<br>- The component frame has **no fill** and keeps `Elevation/N`. Its shadow is cast from the Translucency layer's hairline fill, i.e. the box.<br>- **No blur styles or variables.** The theme has no blur token, only `k-translucency-blur(n)`, so the kit's `Translucent surfaces/*` effect styles are kit-only and the sync removes them.<br>- The sync turns `showShadowBehindNode` off in the `Elevation/*` styles: CSS never draws a box's shadow under it, and the kit's `true` darkens a translucent Tint.<br>- This **supersedes D14's opaque-fill rule for translucent surfaces**. Blurs that aren't tied to the knob are still dropped over opaque fills (`blur-opaque`). | People should customize translucency once and see it across every component. Figma can bind a layer's opacity but not a paint's, a layer's opacity also fades its own blur, and a layer takes one effect style. So tint and blur can't share a layer (F18), and nesting keeps it to one visible layer, named for what it is. Verified against the browser at settings 100–0 (F18). The rejected alternative is the kit's per-color translucent variables (e.g. `surface-alt-transparent`): one layer, but one alpha to edit per color. |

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
  - ~~`color-mix(in srgb, var(--x) N%, transparent)`~~ **Resolved:** bind the paint to `--x` and set paint opacity to N%. This is exact and needs no new variables.
  - The rest are faithful to the source. The report now categorizes raw values:
    - *theme literal*: the theme declares a raw value (border-width, shadows). The fix belongs in the theme; the kit follows automatically.
    - *derived*: computed by a polyfill (focus-ring radius = host radius + width + offset). Figma can't express the math, so this is accepted as raw.
    - *unbindable expression*: a `var()` inside `calc()` and similar. None for Button now.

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

- **F8 — Composition by diffing (prototype).**
  - Every element is extracted fully expanded.
  - For a nested instance (`data-figma-instance="Icon"`, `data-figma-instance-variant="icon=star, variant=outline"`), the local subtree is diffed against the referenced variant's tree. Differences become instance overrides: paints/tokens, visibility, size, `swap` for a nested variant change.
  - Structural differences fail loudly, because Figma instances can't add layers.
  - The base split (D9) unions each base group's variants; nodes that exist only in some variants (focus ring) are added hidden. Each public variant is then a wrapper component around an exposed `_Base` instance with overrides.
  - Button result: `_Base Button` has 3 variants; public Button has 90 wrappers and 252 overrides; Icon has 14 variants (7 glyphs × outline/solid).
  - Component properties (Label, Show icon) live on the base; the public set exposes the nested instance (`isExposedInstance`). The Icon instance inside the base is exposed too, so the glyph can be switched.

- **F9 — Anatomy of the reference Meridian Button.** From Figma MCP metadata, variable defs and screenshots:
  - **Public `Button`**: 1,296 variants = `Size`(Medium, Small, Large, Extra Small) × `Fill Mode`(Solid, Outline, Flat) × `Theme Color`(Base, Primary, Secondary, Tertiary, Success, Warning, Error, Info, Inverse) × `Content`(Icon & Text, Icon Only) × `State`(Normal, Hover, Active, Selected, Focus, Disabled).
    - Each variant holds exactly one `_Base Button` instance with overrides. This is the pattern we already generate (F8).
  - **`_Base Button`**: `Size` only (4 variants). Its children:
    - `Icon Before`: a 16px frame around a `star` instance.
    - `_Base Button Label`: a separate component with `Label` text and a hidden `Number` frame.
    - `Icon After`: hidden, same structure as `Icon Before`.
  - **Variable names** differ from ours:
    - Theirs: `kendo-color-primary/primary`, `kendo-color-primary/on-primary`, `kendo-color/app-surface`, `kendo-color/opacity/transparent`, `kendo-spacing-1,5` (comma for the dot), `kendo-border-radius-md`, `kendo-font-family`, `kendo-font-weight-normal`, `kendo-letter-spacing`.
    - Ours: `color/primary`.
  - **Styles are used, not only variables:**
    - Text style `Body Text/Medium/Regular`.
    - Focus is an **effect style**, `Focus Indications/Button/$kendo-button-primary-focus-shadow`: two drop shadows, spread 2 `primary` + spread 1 `app-surface`. The variant keeps the button's size; there is no ring layer.
  - **Page chrome**: sits outside the component sets.
    - `Figma Header` (schematic + `_Base Figma Header` instance with title/description), `Figma Separator`, `Base Components Title`.
    - Loose text labels: a row label per state, and a column label per `Size - Fill / Theme Color`.
  - The details (auto layout, overrides, property definitions) need the Inspector dump.
  - **Inspector dump** (`out/reference/meridian-button.json`, taken from a copy of the sections, so all variables and styles show as remote):
    - `_Base Button` properties:
      - `Instance` (INSTANCE_SWAP): one property drives both icons.
      - `Show Icon` and `Show Icon After` (BOOLEAN).
      - `Size` (VARIANT).
    - `_Base Button Label` properties: `Text`, `Show Label`, `Show Number`, `Number Text`. It's exposed in the base and styled with `Body Text/<Size>/Regular`, with font family, weight and letter spacing bound.
    - **Icons are the kit's own components**: `star` is a local component set (`Style=Outline`) in the kit file. It only looked remote in the first dump because that was a paste into another file. Component keys change with every file copy, so kit components are referenced **by name + variant** (`data-figma-instance-external`), not by key.
    - Public variant: a hug auto-layout wrapper (padding `kendo-spacing-0`, radius `kendo-border-radius-md`) around one exposed `_Base Button` instance. What the instance overrides:
      - fill, stroke and effect style;
      - opacity 0.6 when disabled;
      - `Icon Only`: square padding (e.g. `kendo-spacing-2,5`) and the label hidden;
      - icon and label colors.
    - Variable collections: `Swatch` (modes `Main`, `Main Dark`), `Spacing` (two collections with the same name!), `Typography`, `Border Radii`.
    - Other styles in use:
      - Shadows: `Shadow Styles/--kendo-shadow-button` and `--kendo-shadow-outline-button`.
      - Focus: `Focus Indications/Button/$kendo-button-<themeColor>-focus-shadow`, one per theme color.
    - **Kit naming convention on top of CSS tokens:**
      - `--kendo-color-primary` → `kendo-color-primary/primary`
      - `--kendo-color-on-primary` → `kendo-color-primary/on-primary`
      - `--kendo-color-primary-hover` → `kendo-color-primary/hover`
      - `--kendo-color-app-surface` → `kendo-color/app-surface`
      - `transparent` → `kendo-color/opacity/transparent`
      - `color-mix(in srgb, var(--kendo-color-primary-subtle-hover) 50%, transparent)` → `kendo-color-primary/subtle-hover-opacity` plus paint opacity 50%, i.e. a dedicated `-opacity` variable. The same idea as our F6 fix, but under a different name.

- **F12 — Generated Button vs the kit contract** (library mode, before the first Figma run):
  - Sets:
    - `_Base Button Label`: properties `Text`, `Show Label`, `Show Number`, `Number Text`.
    - `_Base Button`: 4 sizes; properties `Show Icon`, `Instance` (swap), `Show Icon After` (default off).
    - `Button`: 1,296 variants (`Size × Fill Mode × Theme Color × Content × State`).
    - Names and properties match the reference.
  - Library bindings:
    - 0 unmapped tokens.
    - Every text gets a `Body Text/*` style.
    - Shadows get `Shadow Styles/*`; focus gets `Focus Indications/Button/*`.
    - Base paddings per size equal the kit's.
  - **Kit ↔ theme drift found by value checks:**
    - `kendo-color-{secondary,warning,error,info}/on-surface` differ between the library and the theme.
    - Primary and Inverse focus: the theme's outline is `*-on-surface`, while the kit's style uses `primary` / `inverse`. These two stay raw (bound to variables, no style).
  - Known structural difference: Icon Only keeps the CSS padding (`1,5`) plus the icon box's `min-width/height` of 24. The kit fakes that with `2,5` padding. Both render the same box.
  - Library values: the `-opacity` variables are raw RGBA with the alpha baked in (e.g. `primary/subtle-hover-opacity` = rgba(234,239,245,.5)), and Figma surfaces that alpha as paint opacity. Radii alias spacing; colors alias `Palettes`.

- **F11 — The manual kit has drift.** `scripts/audit.mjs` over the Button dump (`out/reference/meridian-button.audit.md`):
  - **Layer names**: the Medium base uses `Icon Before`, the other sizes `Icon`. One public variant points at a stray `_Base Button/Compact`.
  - **Paint**: 13 of the 162 `Fill Mode × Theme Color × State` groups render differently across Size/Content. Examples:
    - the Solid/Base icon uses `on-app-surface` except at Medium (`on-base`);
    - Outline/Base Extra Small uses `on-base`;
    - Flat/Base/Hover Medium uses `on-subtle`;
    - the Solid/Base shadow is a style in some variants and a raw drop shadow in others.
  - **Size**: 32 variants are off by 1px or 8px (e.g. `Flat/Info/Focus` 45×45; Large Flat/Base 113 wide instead of 105).
  - Implication: an exact visual match is neither possible nor desirable. The target is the **contract** (F10), with values taken from code; the drift list shows what the generator fixes.

- **F10 — "Silent replacement" is a contract, not a look-alike.** For consumer files to keep working after the swap, the generated kit must preserve:
  - **Names**: component set, property and variant names/values, and layer names that overrides point to.
  - **Identity**: component keys and property ids. Instance overrides are keyed by node ids inside the main component, and text/boolean overrides by property ids (`Label#123:4`). Recreating nodes drops customer overrides even if the names match.
  - **Styles/variables**: bind to the kit's existing variables and styles by name; don't create parallel ones.
  - So the builder must **reconcile** (match → mutate) inside the real kit file, not delete and rebuild. P1 moves from parked to required.

- **F13 — How source changes reach the kit.**
  - **Component styles** (tested: a bulkier Meridian Button with one-step-bigger paddings, a `k-spacing(2)` gap and a 2px border):
    - The kit just re-binds to *other existing* variables (e.g. Medium padding `2,5/1,5` → `4/2,5`, gap → `kendo-spacing-2`). No new variables; only the `_Base Button` changes, plus the Icon Only padding overrides.
    - Theme literals (the 2px border) stay raw.
    - Fixed along the way: stroke overrides carried the weight together with the color, which pinned the border width on 816 public variants. Overrides are now per field (`color` / `weights`), so a border edited in the base propagates.
  - **Global tokens** (e.g. `primary`): in library mode (D11) nothing changes in the kit. The components stay bound to `kendo-color-primary/primary`, and the value check reports the drift. For code to *dictate* them, the plugin needs a **variable sync** (Q3): write the theme's resolved values into the kit's variables per mode. Every bound layer then updates by itself. Wrinkles:
    - Meridian derives about 10 colors per group from the base color (`oklch(from var(--kendo-color-primary) …)`). Figma variables can't compute, so sync writes each derived variable's resolved value.
    - The kit's colors alias `Palettes`. Sync either re-points an alias to a matching palette entry or replaces it with a raw value.

- **F14 — Global tokens, precomputed** (`scripts/tokens.mjs`, Meridian, single mode):
  - 282 `--kendo-*` tokens on `:root`. 208 become variables (128 color, 60 length, 10 weight, 5 ratio, 5 family). The other 74 (shadows, z-index, motion) are candidates for styles or out of scope.
  - 151 are derived (`oklch(from …)`, `color-mix`, `calc`). The browser resolves them, which gives the exact values the components render. Only 2 are plain aliases.
  - Against the kit:
    - 178 same.
    - 9 changed: the `*-on-surface` / `*-on-subtle` colors, `line-height-xs` (theme 1, kit 1.33), `border-radius-full` (theme `base × 9999`, kit 9999).
    - 21 missing in the kit: `spacing-base`, `border-radius-base/none`, the extra font weights, letter-spacing and font-family scales, `color-series`.
    - 52 kit-only: the `-opacity` colors, `h1–h6`/`display1–4` font sizes, spacings `8,5`–`30`, `accent-color-icon`.
  - **Structure differs.** The kit's Swatch aliases a `Palettes` collection (125 colors, e.g. `primary` → `Palettes::Slate/Light/12`). The theme has no palette layer; its colors are literals or derived. Resolved by D12 (raw values).
  - **Sync (D12).** `run.mjs` inlines the 187 mapped tokens. The plugin's first step writes them into the first mode, and binding checks run against the synced values, so the value mismatches drop from 4 to 0. Tokens missing in the kit aren't created, and kit-only variables aren't touched (yet).
  - **Primary demo** (reverted): changing only the `primary` literal moves 9 kit variables: primary, hover, active, emphasis, three subtle colors, on-subtle and on-surface. `on-primary` stays white.
    - The kit-only `-opacity` variables (e.g. `primary/subtle-hover-opacity`) would go stale. Components don't depend on them: the value match fails, and binding falls back to `primary/subtle-hover` plus paint opacity.

- **F15 — Elevation and heading sizes vs the kit.**
  - **Elevation** binds 1:1 by name: the theme's `--kendo-elevation-1…5` map to the kit's `Elevation/--kendo-elevation-1…5` effect styles, and the shadows mostly match. Two differences:
    - Every kit style adds a `BACKGROUND_BLUR` (20–36). The theme applies blur per component (`backdrop-filter: k-translucency-blur(n)` in popup, appbar, drawer, bottom-navigation), not as part of elevation.
    - The kit's `elevation-1` has an extra layer (`0 2px 3px -1px`, 5%).
    - Overwriting the styles drops the blur. A Figma layer can't combine an effect style with extra effects, so components with blur would carry raw effects.
  - **Opacity**: the theme has no opacity tokens. Components use about 85 distinct `color-mix(in srgb, var(--x) N%, transparent)` pairs, and one color often appears at several percentages (`secondary-subtle-active` at 50/60/70%). The kit's 35 `-opacity` variables pick one percentage per color, as raw values. Several have drifted: `grid-sorted/selected-bg` use an old `secondary` (#6366fb), `overlay-dark` matches no theme color, and `base/hover-opacity` holds `base-subtle`, not `base-hover`.
  - **Blur**: the theme's `k-translucency-blur(n)` = `6px + n × 2px`, chosen per component (popup 3, appbar and drawer 1…). The kit's blurs are 20–36; Figma's blur radius is roughly 2× CSS `blur()`.
  - **Heading sizes**: the theme has them only as SCSS variables (`$kendo-h1-font-size: calc(var(--kendo-font-size) * 4)`), used by the typography classes. They aren't CSS tokens, so they belong in text styles, not variables (D13).

- **F16 — The sync scope, implemented (D13–D15).** `tokens.mjs` now emits the variables, effect and text styles, and removals the plugin writes.
  - **Variables:** 206 theme tokens (63 excluded: 3 scale inputs by name, motion, `icon-size*`), plus 23 recomputed state colors.
    - Recomputing changes only `base/hover-opacity` (it held `base-subtle`; now `base-hover` at 70%). The other 22 already matched.
    - `opacity/transparent` is recomputed from `app-surface` at 0%.
    - Generated components bind their base color plus paint opacity, never an `-opacity` variable (D15).
    - Fully transparent paints now bind `opacity/transparent` by name (480 paints). The old value match compared RGB, and CSS `transparent` is black while the kit's is white.
  - **Removed (28), all published**, so each one detaches wherever a consumer file binds it directly:
    - spacings `8,5`–`11,5` and `25`–`30` (10);
    - `opacity/grid-*`, `opacity/outline-*`, `opacity/overlay-dark` (7);
    - `accent-color-icon`;
    - the `h1–h6`/`display1–4` sizes (10).

    Nothing aliases them. Text styles bind the size variables, so the plugin unbinds those first:
    - `Heading/*` and `Display/*` get the theme's size (the values are unchanged today);
    - `Title/Medium` (bound to `h6-font-size`) is detached with its value kept.

    Layers that use a text style are unaffected. The only variable left kit-only is `border-radius-null`.
  - **Styles:**
    - The five `Elevation/*` effect styles get the theme's shadows: the blur is dropped, and so is `elevation-1`'s hidden extra layer.
    - Effect-style matching ignores order and hidden layers.
    - The text styles' line heights and weights differ from the theme (e.g. theme headings are 600, the kit's `Heading 1` is 400). They're reported but not synced; only the sizes moved.
  - **Blur rule** (`fk.js`): `backdrop-filter: blur(N)` becomes a `BACKGROUND_BLUR` of 2N, or is dropped (rewrite `blur-opaque`) over an opaque fill. Verified on `.k-popup`: opaque → only the elevation-2 shadows; translucent → plus blur 24.
  - **Lasting drift log:** the plugin logs only real changes, reading the old value from the file at sync time.
    - Each run appends a readable frame to `AutoKit · Sync log`, plus a JSON record in shared plugin data, which the Inspector exports as `syncLog`.
    - Removals are marked "detaches in consumer files" when published.

- **F17 — Translucency knob, built (D16).**
  - ~~The blur reuses the kit's `Translucent surfaces/--kendo-translucent-1…5` styles~~ Superseded by F18: the blur is a plain effect and those styles are removed. (Their radii 16–32 did equal 2 × the theme's `k-translucency-blur(n)`.)
  - `tokens.mjs` reads the knob from `--kendo-translucency-base`. It reads the blur formula from the compiled CSS text, because the CSSOM folds the `calc()`, e.g. to `blur(calc(12px))`.
  - ~~Popup: a single `Backdrop` layer~~ Superseded by F18: the Backdrop's opaque fill hid its own blur.
  - Checked by setting `--kendo-translucency-base: 20%` in the CSS: the knob syncs to 80 (a percentage in Figma; the first build wrote 0.8, which Figma read as 0.8% and made the Backdrop invisible), and the Backdrop keeps the opaque base color at 80%. Restored afterwards.
  - About 30 Meridian components use the knob (card, appbar, drawer, toolbar, tooltip, calendar, panelbar…). Their base colors vary (`surface-alt`, `inverse`, theme colors, elevation-tinted). Popup is the only one with a template so far.
  - The empty Popup's "No data found." is Inter Thin: the theme declares `font-weight: lighter`. It's faithful, and no kit text style matches it.
- **F18 — Translucency in Figma, probed (D16).** Three rounds with the `probe/` plugin (exaggerated shadows over stripes), measured against a browser render of the same geometry (`probe/reference.mjs`):
  - **A frame with no fill casts its shadow from its contents**: from the 1px border (faint), and with `showShadowBehindNode` on (the kit's setting) from the text too, as blurred copies. Any fill above 0%, even 0.0001, casts the full box shadow; a fill at 0% or hidden doesn't count.
  - **Layer opacity fades the layer's own blur, and an opaque fill hides it.** F17's `Backdrop` (fill 100% + blur, layer opacity 80%) showed sharp stripes: no blur at any setting.
  - **Background blur needs a fill above 0%.** At 0%, hidden or with no fill, nothing is blurred.
  - **Tint and blur can't share a layer with one knob.** At setting *s* with fill opacity *f*, one layer renders `s × (f × tint + (1−f) × blurred) + (1−s) × background`. Matching CSS needs *f* = 1, which zeroes the blurred part.
  - **Translucency (blur, hairline fill) holding a Tint (layer opacity = setting)** matches the browser within 1–2/255 at settings 100, 80, 50, 20 and 0, in the blurred area, the plain area and the shadow. The same holds for Blur and Tint as siblings. A single Figma frame (fill alpha + blur + shadow) fails at 0: no blur, no shadow. A dark tint (`inverse`) at 50 matches too.
  - The Translucency layer's hairline fill also gives the fill-less host its box shadow, so the host needs no fill of its own.
  - Putting `Elevation` on the Tint instead fades the shadow with the setting. With the kit's `showShadowBehindNode` on, the shadow shows through the Tint: the plain area inside the popup drops from 245 to 181 at setting 50.
  - **Plugin bug found in the first Figma run:** `setBoundVariableForPaint` resets a paint's opacity to the variable's alpha, so every bound paint rendered at 100%. That covered the Translucency layer's hairline fill, which hid the Tint and the blur, and 480 Button paints at 25–80% (D15 state colors, F6 `color-mix`). `paintOf` now sets the opacity again after binding, but in the next run the Translucency fill still read 100%. So Figma seems to derive a bound paint's opacity from the variable, and the hairline fill is now unbound. **Open:** check whether bound paints below 100% survive at all (e.g. a Flat/Hover Button). If not, D15's "base color + paint opacity" can't be expressed in Figma.
  - Built: `fk.js` emits `Translucency` ⊃ `Tint` (rewrite `translucency-layer`); `library.mjs` leaves a blur-only effect unstyled; `tokens.mjs` marks the 5 `Translucent surfaces/*` styles for removal (`removeEffectStyles`); the plugin removes them, sets STRETCH constraints on children of non-auto-layout frames, and treats a style's `showShadowBehindNode` as a change so the Elevation styles get it turned off.

- **F19 — The kit's Popup page (dump `…-popup.json`).** Two public sets and no `_Base`:
  - `Popup`: a plain component (200×100, centered), with `Popup Text` (TEXT) and a SLOT `👇Insert content here`.
  - `Popup List`: `Size` (Medium, Small, Large) × `Grouping` (false, true), with one SLOT `List`. The slot holds the kit's own `List Item` (`Size, State=Normal`) and `List Group Item` (`Size`) instances: found by name (`data-figma-instance-external`), not generated.
  - Opaque `surface-alt` fill, `border` stroke at 0.35 opacity, `Elevation/--kendo-elevation-2`, padding `spacing-2`.
  - Uppercase labels above each variant (`POPUP LIST With Grouping - Small`), the real header description and a schematic with strokes.
  - Generator additions: `data-figma-slot` (SLOT property + `slotContentId` binding; the plugin tolerates a failed `addComponentProperty` with a warning and keeps a plain frame), `data-figma-unwrap` (spec wrappers such as `.k-list` get no layer), template `setOptions` (per-set `columns`, `chrome`, `description`, `label`), `layout = 'row'` and per-variant labels.
  - Drift (code dictates): the theme's popup border is full `border` (kit 0.35); the popup background goes through `--kendo-translucency-base`, so it gets the D16 `Translucency`/`Tint` layers where the kit is a plain fill (same render at knob 100); Large heights are fractional (245.45 vs 246).

## Proposed architecture (draft)

```
html Figma templates (annotated TSX)
  → Playwright render with theme CSS
  → normalize pass (polyfills, D4)
  → extract DOM → JSON (layout, declared styles w/ token refs, SVG icons, annotations)
  → Figma builder (plugin / use_figma): topo-sorted build, create/update components, bind variables
```

### Template exports (prototype)

- `componentName`, `columns` (a variant axis or an array of axes used as grid columns; the other axes form the rows), `annotations` (selector → `data-figma-*` attributes, including `style`).
- `baseAxes` (optional): axes that form the private `_Base <Component>` set (D9).
- `page` (optional): the page to generate on (e.g. `AutoKit · Buttons`).
- `legacy` (optional): `{ reason, layers?, aliases? }`, kit structure that exists only because the existing kit was built that way. `reason` is required. `layers` clones a rendered element into a kit-only layer (Button's hidden `Icon After`); `aliases` maps a variant value before it's substituted into an annotation's `{Axis}` placeholder (Split Button's `State`).
- `arrange(root)` (optional, escape hatch): a DOM hook that runs in the page after annotations. No template uses it now: runtime polyfills belong in the registry (`prepare` hook), and defects belong in the spec. It must be self-contained, because it's serialized with `toString()`.

### Template annotations (draft vocabulary)

| Attribute | Meaning |
|-----------|---------|
| `data-figma-component="Button"` | Root of a component; siblings with the same name form a component set. |
| `data-figma-variant="size=md, state=hover"` | Variant properties for this root. |
| `data-figma-text="Label"` | Text property. |
| `data-figma-bool="Show icon"` | Boolean (visibility) property. Its default is the layer's visibility. |
| `data-figma-name="Icon Before"` | Layer name. |
| `data-figma-hidden` | Rendered and extracted, but hidden in Figma. Its boolean property defaults to `false`. |
| `data-figma-instance="Icon"` | Emit an instance of an already-generated component, not flattened layers. Defines the build graph. |
| `data-figma-instance-external` | The instance's component already lives in the **target file** (e.g. the kit's own `star` icon set). It's found by set name and variant, since keys change with every file copy. Only its color is overridden. |
| `data-figma-instance-key="…"` | Fallback for a **published library** component, imported by key. |
| `data-figma-define="_Base Button Label"` | This element *is* a component, defined by its first occurrence; every occurrence becomes an instance with overrides. |
| `data-figma-swap="Instance"` | INSTANCE_SWAP property bound to this instance (shared by name, e.g. both icons). |
| `data-figma-expose` | Exposed nested instance. |
| `data-figma-flatten` | Emit as plain layers (cycle breaker / opt-out). |
| `data-figma-slot="Content"` | Slot / instance-swap property. |

Proposed location: `packages/html/src/<component>/figma/<component>.figma.tsx` (TBD).

### Normalization rules (draft)

| CSS | Figma output |
|-----|--------------|
| `::before` / `::after` | Materialized as real child elements |
| `outline` / `outline-offset` | Two drop shadows, as the kits draw focus: spread `width + offset` in the outline color, and under it spread `offset` in `--kendo-color-app-surface` as the gap. This matches the `Focus Indications/*` effect styles. It replaced the earlier ring layer. |
| `<svg>` stretched by flex | The drawn box (viewBox `meet`), so library icon instances aren't distorted |
| `min-width` / `min-height` | Auto layout `minWidth` / `minHeight` (e.g. the 24px icon box of icon-only buttons) |
| `box-shadow` (focus rings, elevation) | Figma drop/inner shadow effects |
| Background through `--kendo-translucency-base` + `backdrop-filter` | A `Translucency` child (hairline fill + plain background blur 2 × CSS) holding a `Tint` (base color, layer opacity bound to `kendo-translucency-opacity`); the host has no fill and keeps `Elevation/N` (D16, rewrite `translucency-layer`) |
| Other `backdrop-filter: blur()` | A background blur (radius ×2), or dropped over an opaque fill (rewrite `blur-opaque`) |
| `display: grid` | Figma grid auto layout; fallback nested auto layout |
| `display: flex` | Auto layout |
| `width` / `height`, `flex-grow`, `align-items: stretch`, block flow | Per-axis sizing: FIXED for a declared length, FILL for a grown or stretched flex item (only in a parent with a definite size, since a FILL child freezes a hugging parent), FIXED width for a block box in a non-flex parent, HUG otherwise. The plugin applies it after a frame's children, and places absolute layers (Backdrop) once the root has its final size |
| `min-height` on a text-only element (e.g. `.k-no-data`) | Kept as a frame around the text, so the min size and centering survive |
| Fonts | Mapping table to available Figma fonts |

## Open questions

- ~~Q1: Builder runtime~~ **Answered:** a local dev plugin, run manually (one click per release). `use_figma` is not needed for now.
- Q2: Which theme(s)/swatches map to Figma variable **modes**? *Deferred:* single mode (`all.css` → the kit's first mode) for now; swatches are outdated and handled separately.
- Q3: How are Figma variables created/kept in sync from `variables.json` (plugin vs. Enterprise REST)? Leaning towards a plugin sync of resolved values (F13); open: palette aliases.
- Q4: Exact template location and naming convention.
- Q5: Icons. Prototype: an `Icon` set from `packages/html` `<Icon>`, with axes `icon` × `variant`, referenced by other templates as nested instances. Open: the full glyph set (~700 icons × variants) doesn't fit variants. Options: one component per glyph plus an INSTANCE_SWAP property, and which glyphs ship.
- Q6: Base-component details (D9/F7):
  - Which axes form the base? Size only, as today, or per component?
  - Structural differences: include them hidden in the base, or keep separate bases?
  - Interaction with P1: base and public keys must both stay stable across reruns.
- ~~Q7: Figma labels vs spec names~~ **Answered (D10).**
- ~~Q8: Where do the kit's variables and styles live?~~ **Answered:** local to each kit file (Swatch, Spacing, Border Radii, Typography, Palettes, plus text and effect styles), and so are the icons.

- Q10: What to do with kit-only workarounds (D13):
  - ~~The `-opacity` colors~~ **Answered (D15).**
  - ~~Elevation blur~~ **Answered (D14).**
  - Removing variables detaches them in consumer files: the files keep the value, but the variable shows as missing. Is that acceptable?
  - Impact is now reported (F16): all 28 removals are published, and none are aliased or used by effect styles. Text styles are unbound first, so layers that use them keep working. The report can't see consumer files; the sync log marks each removal that detaches there. *Still open:* is that acceptable for the silent swap?
- ~~Q9: Sync vs the `Palettes` layer (F14).~~ **Answered (D12):** always raw. Options: keep the alias when the palette value still matches and re-point it to a matching entry otherwise, falling back to a raw value; always write raw values; or add a palette layer to the theme.

## Parked

- **P1 — Update-in-place of existing Figma components.** Needed so consumer files keep instance links. Idea: store a stable id in `setSharedPluginData` on generated nodes; on rerun, match and mutate instead of recreate (component keys preserved → "library update available"). **No longer parked: required by F10.** First match against the existing kit by names; the plugin-data ids come after the first adoption.
- **P2 — Sync exclusions as source annotations.** Mark tokens the sync should ignore (e.g. `spacing-base`; not a suffix rule, which would catch `color-base`) with a SassDoc/JSDoc-style tag in the theme, instead of hardcoding name suffixes in the tooling.

## Next steps

1. ~~Dump the reference Button and the library~~ Done (F9, F11, F12).
2. ~~Close the gap in the generator~~ Built (F12), not yet run in Figma. Run the builder in the **Meridian copy**; it generates on page `AutoKit · Buttons`.
3. Inspector-dump the AutoKit output and diff it against the reference. The diff is the parity metric.
4. **Priorities (2026-10-08): generating the kit comes first (items 2, 3, 5, 6, 7); the reconciler (P1/F10, update in place on a *copy* of the kit file) comes last.**
5. ~~Token sync scope (D13–D15)~~ Built (F16), not yet run in Figma. Run it in a **copy** of the kit: it overwrites values and deletes 28 variables. Then read the `AutoKit · Sync log` page.
6. ~~Translucency knob (D16)~~ Built (F17), reworked and verified with probes (F18); the generated Popup isn't run in Figma yet. In the kit copy:
   - set `kendo-translucency-opacity` below 100 and check the Popup's Translucency and Tint layers;
   - check the sync log: 5 `Translucent surfaces/*` styles removed, `showShadowBehindNode` off in `Elevation/2–5`;
   - decide what happens to the kit's `surface(-alt)-transparent` variables (80%) now that the knob exists;
   - add templates for more translucent components (card, appbar, tooltip…).
   - streamline: generate a private `_Translucency` component (variants `Blur` = 1–5; hairline fill + blur + knob-bound `Tint`) and give each translucent component an instance with only the Tint color overridden. The Figma workarounds then live in one place, and designers get a reusable translucency layer in place of the removed `Translucent surfaces/*` styles. Needs `compose.mjs` to define a component from a layer that `fk.js` synthesizes rather than from template markup.
7. Earlier items still open:
   - Verify the composed kit in AutoKit.
   - Theme-literal raw values.
   - Q5 (icon set).
   - A second component.

## Log

- 2026-09-29 — Initial research & brainstorm. Recorded D1–D6, F1–F5, P1.
- 2026-09-29 — Button prototype in `experiments/figma-kit/` (extract pipeline + Figma dev plugin). Recorded F6.
- 2026-09-29 — First plugin run in AutoKit. Rejected themeColor as a variable mode (it would require intermediate variables), recorded D7/D8, and renamed the axis to `themeColor`. Fixed the focus ring (the browser grid stretched buttons; the ring now uses STRETCH constraints). The transparent stroke on solid-base is faithful (`border-color: transparent`), so it's kept.
- 2026-09-29 — Found the base-component pattern in the manual kits. Customers duplicate and customize the kit, so it must be supported: recorded D9, F7 and Q6.
- 2026-09-29 — Verified the Button bindings in Figma. Q1 answered (manual plugin run). `color-mix` colors now bind exactly (token + paint opacity). Added `compose.mjs` (instances, overrides, base split, cycle check), the Icon template and multi-template runs. Recorded F8.
- 2026-09-30 — New goal: a figma → code → figma round trip that silently replaces the existing kits. Inspected the Meridian Button via Figma MCP (F9). Silent replacement needs reconciliation, which unparks P1 (F10). Added the Inspector plugin and `receive.mjs` for lossless reference dumps. Dumped the Button sections, added `audit.mjs`, and recorded the drift (F11) and the kit's naming convention for variables.
- 2026-09-30 — Library mode (D11), `library.mjs`. The Button template is now shaped to the kit contract (D10 labels, `Content` axis, `_Base Button Label`, library icons, instance swap, a hidden `Icon After` via `arrange`). Focus is now drop shadows, and SVGs use their fitted box. Recorded F12. Fixed an Inspector bug that dropped variable values.
- 2026-09-30 — Traced source changes into the kit (F13). A bulkier Button (a temporary Meridian `_variables.scss` edit) re-binds cleanly. Stroke overrides are now per field. Global tokens need a variable sync (Q3).
- 2026-09-30 — Global tokens come first. Added `tokens.mjs`, which precomputes theme tokens in the browser and diffs them against the kit (F14). Swatches are deferred (Q2). Opened Q9 (palette aliases).
- 2026-09-30 — D12: the token sync writes raw values, and `Palettes` becomes designer-only. The plugin syncs tokens first, then builds components. Primary demo: one literal moves 9 variables (F14).
- 2026-09-30 — Reviewed the token diff (F14). D13: code overwrites the kit, and the drift is tracked. Motion, icon sizes and the scale inputs (`spacing-base`, `border-radius-base`, `translucency-base`, not `color-base`) are excluded; the extra spacing steps, `accent-color-icon` and the heading variables are removed from the kit; elevation syncs into its effect styles. Recorded F15, Q10 and P2 (sync exclusions as source annotations).
- 2026-09-30 — Elevation and opacity. D14: elevation styles hold only shadows, and backdrop blur over opaque fills is dropped. D15: the state `-opacity` colors are recomputed on sync, and the component-specific ones are retired. Added both findings to F15.
- 2026-09-30 — Implemented D13–D15 (F16): exclusions, recomputed state colors, 28 removals with a consumer-impact report (Q10), elevation shadows without blur, heading and display sizes into text styles, the opaque-fill blur rule, and a lasting old → new sync log in the kit file. Transparent paints now bind `opacity/transparent`.
- 2026-09-30 — D16: translucency becomes one knob. A `Backdrop` layer (layer opacity bound to `kendo-translucency-opacity`, `Translucency/Blur N` styles bound to blur variables) replaces D14's blur-drop rule. Figma supports binding blur radius and layer opacity. Not built yet.
- 2026-09-30 — Built D16 (F17): the Popup template, the `Backdrop` layer in `fk.js` and the created `kendo-translucency-opacity` knob. The blur reuses the kit's existing `Translucent surfaces/*` styles, so D16 is narrowed to create only the knob.
- 2026-09-30 — Fixed an invisible Backdrop: Figma reads opacity-bound variables as 0–100, so the knob is now a percentage (100). The sync always emits it, so reruns correct an existing knob.
- 2026-09-30 — Fixed Popup sizing in Figma: everything used to hug, and the list's `flex-grow` became FILL while its parent still hugged mid-build, which froze the popup at a partial size, leaving the Backdrop too small and the list spilling out. Sizing is now extracted per axis and applied after children; absolute layers are placed last. Button output is unchanged apart from the 16px icon boxes becoming FIXED (same size).
- 2026-09-30 — The plugin clears the `AutoKit · …` pages before rebuilding, and variants are tagged as soon as they're created. Before this, leftovers of earlier runs survived as duplicate Buttons.
- 2026-09-30 — Added `serve.mjs`, a preview server that shows the templates' HTML next to what the last extraction rewrote or left raw. Template rendering moved into `render.mjs`.
- 2026-09-30 — Translucency deep dive (F18). Probe rounds against a browser render showed that the Backdrop's opaque fill hid its own blur, and that a fill-less frame casts its shadow from its contents. D16 reworked: a `Translucency` layer (hairline fill + plain blur) holding a `Tint` (knob-bound opacity); the `Translucent surfaces/*` styles are removed; the Elevation styles no longer draw shadows behind the layer.
- 2026-09-30 — Fixed bound paints losing their opacity in the plugin (F18): Figma's `setBoundVariableForPaint` resets it to the variable's alpha. This hit the Translucency hairline fill and 480 translucent Button paints.
- 2026-09-30 — The Translucency hairline fill is now unbound: re-setting the opacity after binding didn't stick, and without a fill the blur disappears (hard to see over a smooth gradient). Whether any bound paint keeps a partial opacity is open (F18).
- 2026-10-08 — Priorities set: generation first, reconciler (P1) last. Reverted the temporary bulkier-Button edit, rebuilt Meridian CSS, regenerated tokens and the Button + Popup kit (33 removals now, incl. the 5 `Translucent surfaces/*` styles).
- 2026-10-08 — First successful Figma run of the token sync, Button and Popup in the kit copy. The knob resets to the theme value (100) on every sync, overwriting a manual 80: by design (code dictates, D12/D13), so customize translucency in the theme or after the sync.
- 2026-10-08 — Page chrome (parity check, "nice highlighting and labeling"). Templates export `chrome = { title, description, rows, blocks, columnLabel }`, carried through `compose` onto the public set. The plugin now builds, per page, a section filled with `app-surface`: a ` ` frame with the kit's `_Base Figma Header` instance (Title and description texts set) and a `Figma Separator` (FILL width); the set; uppercase labels in the kit's `Figma Helper/Layout Helper` + `figma-label` styles (state per row, right-aligned 20px left of the set; `{Size} - {Fill Mode} / {Theme Color}` above each Size block, with extra block spacing). A second `Base components` section holds the `Base Components Title` instance and the private sets in one horizontal row, with variant labels. `layoutGrid` returns its geometry for this. Helpers are found by name and skipped if missing. The hand-drawn schematic is not generated. First Figma run failed: the header `Title` has mixed fonts (`fontName: MIXED`), so `setText` threw after the section was created. Fixed by loading every font in the range (`getRangeAllFontNames`); the plugin also writes an `AutoKit error` text node on the page when a run fails. Second run built the Buttons page: section 7343×2521 with header, separator and 132 labels, plus the `Base components` section. Dump-verified; visual comparison pending.
- 2026-10-08 — Chrome polish after the first Figma run: base components section now sits above the public one; added the Button `schematic` (template `chrome.schematic`: nested rounded boxes bound to kit variables, in a `Figma Header` frame next to the header instance), the dashed purple outline (radius 5) on component sets, and rounded (64) sections with the `Figma Helper/figma-border` stroke (guarded: skipped if the Figma version rejects it). Not yet run in Figma.
- 2026-10-09 — Migrated the kit's Popup page into `templates/popup.figma.tsx` (F19): `Popup` (text + slot) and `Popup List` (`Size` × `Grouping`, `List` slot of external `List Item` / `List Group Item` instances), real description, labels, row layout and schematic. New generator pieces: SLOT properties, `data-figma-unwrap`, `setOptions`, `layout`, variant labels, schematic strokes. Lint and `run.mjs button popup` pass; Button output unchanged. Not yet run in Figma (slots unverified).
- 2026-10-09 — First Figma run of the Popup failed with "Cannot set component property references on slot sublayer": once a frame is a slot, Figma rejects references on its content (`Popup Text`). `addProperties` now binds slot references last (and downgrades that error to a warning). Not yet re-run in Figma.
- 2026-10-09 — Fixed the `set_y` "Number must be finite" error and the 496×496 Popup section. Root cause: `compose.mjs` `finalizeSet` dropped each variant's `label` (set via `setOptions`), so the standalone Popup had no labels and `alignLabelled` computed `Infinity`. Labels now pass through; `alignLabelled` skips entries without labels, `fitSection` ignores non-finite bounds, and the page placement runs `fitSection` in a `finally`. Not yet run in Figma.
- 2026-10-09 — Side-by-side of the Popup page showed layout differences. Instead of eyeballing, added `scripts/compare.mjs`: it diffs the reference dump against a dump of our generated page (first SECTION, children matched by type + name + occurrence; geometry relative to the parent, auto layout, sizing, padding, radius, stroke, fills by variable, text style) and writes `<generated>.compare.md`. Reference facts read from the dump: section 1866×1666 (hand-sized, not hug), header frame 1610 wide, a `Figma Separator` below it, `Popup List` set is a WRAP layout (width 920, gap 60, counterAxisSpacing 156, padding 23/20). Next: export our page, run compare, then drive the plugin's chrome constants from the measured values.
- 2026-10-09 — Layer pages (D17). `scripts/layer.mjs` + `scripts/chrome.mjs` author a page as HTML/CSS (sections, shared header/separator/base-title chrome, labels, base set), shown at `/layer/<template>` in the preview server and matching the reference Button page (base set 578×86 at (246,210), pages 64 apart). `scripts/page/layer.js` reads the boxes in the browser (sections, instances with text overrides, labels, schematic, frames, sets with variant boxes); `run.mjs` stores them as `kit.layers` for templates with `chrome` and the plugin's `assembleLayer` places everything from them. Pages without a layer (Popup, Icon) keep the hand-coded `assemblePage`. Not yet run in Figma; the schematic is still built from `chrome.schematic`, frames have no auto layout, and the hand-coded chrome in `plugin/code.js` goes once Popup has a layer too.
- 2026-10-09 — Icon Only buttons were smaller than the kit's in Figma (Large 34×34 against 46×46). Root cause: the theme declares the icon box's size (`.k-svg-icon { width: 16px }`), so the extractor made it FIXED, and Figma applies `minWidth/minHeight` only to hugging frames; the icon-only min box (font-size × line-height = 27.9px) was ignored. The F12 note said it rendered the same, which held before per-axis sizing made declared lengths FIXED (the 2026-09-30 sizing fix). Fixed in the Button template: `.k-button-icon` is `width/height: auto` (HUG, as in the kit) and its `svg` carries the icon size itself (FIXED 16, like the kit's `star` instance). The Icon Only variants override `minSize` 27.9 on the icon boxes, so they hug to 8 + 27.9 + 8 + border = 46. Also made `run.mjs` layer extraction tolerate a slow Google Fonts CDN. Not yet run in Figma.
- 2026-10-09 — Layer frames got auto layout and fills. Compared our Button page against the reference dump (`compare.mjs --a-node 1 --b-section Button`): the set landed at the reference's exact (209, 620) and the section styling matched; the open items were the header frames (no auto layout), a 2px separator (reference: 0) and the schematic's padding. `scripts/page/layer.js` now emits, for each named frame, its fill (`data-figma-fill`), radius and, for flex boxes, an auto layout (direction, gap, padding, alignment, `data-figma-sizing` hug/fixed per axis); the schematic is a frame tree from the HTML instead of `chrome.schematic`; the separator is 0 high with a stroke; the plugin applies the layout and lets auto layout place those children (the separator fills the wrapper). Not yet run in Figma. Remaining differences: the reference's uneven hand-placed grid pitch (ours is uniform, by choice), the schematic's 14.6 gap (ours 0), and the `_Base Figma Header` instance height (237 vs 221, taken from the kit component in Figma).
- 2026-10-09 — Popup moved to the layer system. Templates with `layout = 'row'` render their sets side by side (`rowLayout` in `layer.mjs`): a lone component stands on its own, a set with variants wraps in a fixed-width frame (`setOptions[...].wrap`: width, padding, gaps), labels from `setOptions[...].label` sit 58px above each variant. `chrome.top` / `chrome.gap` set the header's distance from the section top and to the content (Button 100/190, Popup 128/166, from the reference). The schematic is now drawn from the template's `chrome.schematic` spec (`autoLayout` or `x`/`y`, fill, stroke as kit variable names), so Button and Popup share one renderer. The plugin applies a set's `wrap` as a WRAP auto layout on the component set and gives frames strokes. Measured against the reference Popup page: Popup (128,644) and Popup List (376,624) match, the set is 920×735 (reference 736), labels are within 3px; the section hugs its content (1867×1586; the reference was hand-sized to 1866×1666). Fixed a 16px excess in the header text: the theme's `.k-body p` margin beat `.fk-description`. Not yet run in Figma. `assemblePage` and the other hand-coded chrome in `plugin/code.js` are now only used by pages without `chrome` (Icon).
- 2026-10-09 — Compared the reference Popup dump with our last export, but that export predated the layer system (D17), so most differences it listed (single-row set, header/schematic without auto layout) are already fixed in the build. Remaining known differences from the build's own measurements: the first label row sits 58px above the variants (reference 61 for row 1, 58 for row 2: hand-placed), the set is 734.9 tall (reference 736), and the section hugs its content instead of the hand-sized 1866×1666. Next: re-run the plugin and re-export `AutoKit · Popup` under a name that doesn't overwrite the reference, then `compare.mjs`.
- 2026-10-09 — First Figma run of the Popup layer, compared against the reference Popup dump (30 differences, none of them layout): the set is 920×736 and wraps into two rows with the variants at the reference's exact offsets (20,23)…(620,425), the Popup component and every label sit within 3px, the header block and separator match. A first run had the set 1822 wide in one row (turning on auto layout resized it to its content; the width is now set last) and the variants 1px off (`strokesIncludedInLayout` is now off). Follow-ups: `chrome.bottom` (Popup 306) and an auto layout for the Popup schematic (root centred with 14.6 padding, the popup frame vertical). Left: the first label row is 3px low (the reference rows differ by 3px between themselves), and component-level differences (Translucency layer vs the kit's solid `surface-alt` fill, `itemSpacing` 2 vs 0 in list popups, a 28px Group item in Small vs 24, the Popup Text layer name). The receiver now keeps an existing dump under a timestamped name instead of overwriting it.
- 2026-10-19 — Popup lost its translucency binding in Figma (Tint was a raw 100% `#fff`): the page had been built in `--no-library` mode, which creates its own `Kendo::` variables, skips the token sync (so no knob) and has no `surface-alt`. `run.mjs` no longer falls back to that silently: a missing library dump is an error unless `--no-library` is explicit. Also note that `plugin/dist/code.js` holds only the last `run.mjs` run, so run the plugin right after building the templates you want. First step of the tidy-up (D18): the five `fk.js` rewrites and Translucency moved into the workaround registry (`scripts/page/workarounds/`, `workarounds.mjs`, generated `WORKAROUNDS.md`). Extraction output is identical for all templates; the rule ids changed (`translucency-layer` → `translucency`, `blur-opaque` → `backdrop-blur`, which now also logs the conversions). Known and unrelated: `run.mjs` with all templates fails (FAB's instance name `floating action button`, and a ChipList compose error on `chip-content#1`).
- 2026-10-19 — `arrange()` triage (side chat + follow-up). Three kinds: *defect* (fixed in the spec, then deleted: FAB's empty `.k-fab-item-text`; the split-button `k-focus` stand-in is gone too, so a kit that draws an expanded ring is now drift from code), *runtime polyfill* (now registry entries with a new `prepare` hook: `popup-flow`, which replaces the `<style>` rule copied into four templates, and `segmented-thumb`) and *legacy kit* (template data: the new `legacy` export with a required `reason`, used for Button's hidden `Icon After` and the Split Button's variant mapping through `{Size}` / `{State}` placeholders). No template uses `arrange()` any more. Extraction output is identical for Button, Popup, DropDownButton, Split Button, Segmented Control and Toolbar; only the report gained entries.
- 2026-10-19 — Checkpoint. Both blockers fixed: `run.mjs` resolves instance references by the set name a template *defines* (`referencedSets` / `templateDefining`), not by guessing a filename (FAB), and `compose.mjs` diffs an internal instance of a base-split set against its `_Base` instance (`asWrapped`, ChipList; the list also names `.k-chip-label` as `Label`). `run.mjs` with no arguments now builds all 11 templates (30.7k bindings, 3 unmapped, 6 mismatches). Next: more pages/components, registering workarounds as they turn up.
