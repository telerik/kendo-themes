# Kendo AutoKit

AutoKit turns the HTML devkit's maintained Figma specimens into native Figma
component sets for Meridian. The picker lists the enabled pages from
[`pilots.json`](pilots.json) by devkit family, including Dropdowns, Date Inputs,
Data Tools, Gauges, ProgressBars, Layout, Inputs, and Charts.

One-time setup: run `npm run figma:pilot` to build the picker, not component
data. In Figma Desktop, use **Plugins > Development > Import plugin from
manifest** to select `scripts/figma-kit/manifest.json`. Do not use **Import
widget from manifest**; that command expects `containsWidget: true`, and
AutoKit is a plugin. If you already installed the offline pilot, re-import
the updated manifest once for localhost access. You can remove **Kendo
AutoKit (experiment)** from your Development plugins without deleting the
legacy files from the repository.

For each import, run the regular devkit on `http://localhost:3000` with
`npm start` and have Playwright Chromium installed. In Figma Desktop, open a
**scratch design file** and run **Kendo AutoKit**. Check a family to select all
its enabled components, or expand it to pick individual components. A partially
selected family shows a dash. Families with only one enabled component are shown
as a single choice. **Select latest batch** replaces the current selection with
the review batch listed under `latestBatch` in `pilots.json`. It does not start
a rebuild, and you can still adjust the selection. **Select all** selects every
enabled page. **Select latest batch (2)** selects the full Icon Library and
Styles overview. Click
**Rebuild** to generate the selection. A new blank file is enrolled automatically.
An existing file, including a legacy AutoKit file, requires a
one-time **Replace this file** confirmation. Future rebuilds replace the enrolled
file without another prompt. Do not enroll a file that contains work you want
to keep or a published library.

AutoKit compiles current Sass and prepares one snapshot for the whole selection
before clearing anything. Capture waits for Inter Regular; if the font cannot
load, check Google Fonts access and the devkit terminal. You can keep editing
the source: changes during capture may cause a retry, and changes after capture
apply to the next rebuild. A failed snapshot leaves the current file intact;
there is no cached kit to fall back to.
Reports in `scripts/figma-kit/out/` use the selected IDs for short filenames
and a stable selection hash when the IDs would make the filename too long.
These reports cover snapshot preparation, not Figma's native import. The
picker's **Import log** keeps the snapshot revision, progress, warnings, and
errors across retries while the picker is open. It opens automatically on
failure; select and copy its text before closing the plugin. For full error
stacks, check Figma's plugin development console. An import stops at the
first fatal error.

Rebuild replaces the pages' contents, local variables, and styles, then recreates
one token library before writing the selected component sets and their dependencies
in one section per selected component page, with sections ordered by family,
plus any dependency-only galleries.
Styles overview can be imported on its own: it recreates the Meridian token
library and all six reference boards without creating component sets. The full
Icon Library builds 820 icon sets across 18 categories, each with Outline,
Solid, and Duotone variants. When selected, it also supplies the shared icon
masters for other pages. The smaller Icons gallery still works on its own;
when both galleries are selected its examples are instances of those same
masters, not duplicate sets. For native review, capture individual Styles
boards or icon categories rather than exporting the entire large section.
Removing a selection removes its output on
the next rebuild unless another selection still references it. Generated Figma
identities are not preserved. If the native write fails after the reset, fix the
error and rerun in the same scratch file.

Checkbox and CheckboxGroup, RadioButton and RadioGroup, and Chip and ChipList
are separate choices. Selecting a group or list alone includes the control
masters it uses as dependencies; selecting both gives each its authored
section without duplicating the masters. Chart and gauge SVGs import as vector
layers, not as individual component instances for their internal marks.
SVGs retain independent solid paints and their opacity, declared color tokens
(including scoped aliases to global colors), and visible overflow. Icons painted
with `currentColor`, directly or through a CSS alias, keep their inherited color
when used as instances. Token-bound translucent paints use hidden
generated alpha variables.
Fitted SVGs use the same fitted viewport for import and layout, avoiding
nonuniform scaling. Empty auto-layout spacers retain their measured cross size.
Single-line controls and measured inline cell labels with CSS ellipsis use
editable Figma text truncation.
SVGs with different individual paints cannot currently override one another in instances.

Use `data-figma-bool` to toggle a descendant layer's visibility, not the
component root or a behavioral setting such as scrolling.
Keep slots in separate regions of a component: Figma does not support a slot
inside another slot. AutoKit rejects nested slot bindings before writing to Figma.

Each selected section follows its complete devkit page: editable headers and
links, captions, example layouts, and public and base specimens stay in their
browser positions. Figma variants share one native set, even when their browser
specimens are authored in separate examples. Every variant in a set must
declare the same property axes; use separate sets for separate matrices.
In Figma the dashed purple stroke
is applied directly to the native set, and Figma displays the set's name.
The browser's imitation title and border do not export as layers.
Pages that need to preserve
overlaps or fixed positioning can opt into measured specimen positions in
`pilots.json`; other pages retain auto layout where supported. ProgressBar keeps
both clipped label layers and imports vertical percentages as editable rotated text.
Measured specimens also keep CSS rotations on layers such as callouts and
chevrons. Editable text with a CSS monospace stack tries those fonts in Figma
before falling back to another monospace font. Measured `white-space: pre` text
keeps its authored line breaks without adding native soft wraps. If the browser
has to use a heavier webfont face for light text, the export uses that face
instead of requesting a thinner Figma-only weight.
Only dependency-only galleries use
AutoKit's review grid.
The engine retains declared-token bindings, variant composition, and the
[CSS-to-Figma workaround registry](WORKAROUNDS.md).

Mark a wrapper that only provides native CSS context with `data-figma-unwrap`.
It still styles and positions the specimen in the browser, but its own paint
does not export over the native Figma variant. The standalone Segment gallery
uses this on its single-button hosts, not on the full SegmentedControl masters.
AutoKit lifts captions and specimens out of transparent, non-clipping `Example`
wrappers. It also drops vacated transparent wrappers when variants move into a
native set, lifting remaining content out of non-clipping wrappers that are
anonymous or contain only captions. Captions stay editable without a frame
covering the component below. Painted surfaces, clips and popup content remain.
If a set's specimens sit on painted contrast hosts, mark the `ComponentSet`
with `data-figma-set-on-top` to keep those hosts behind the native set.

Button, Scheduler, Popup, and List specs emit their native identity as
`data-figma-spec` and, where applicable, `data-figma-spec-variant`. Pages still
choose which specimens become masters with `data-figma-component`. A matching
master inherits its variant from the spec unless the page supplies an explicit
variant (for example, Scheduler's WorkWeek uses the native Week view).
Plain List Item and List Group Item specs opt into automatic reuse. They
inherit Size from their enclosing List, and Popup uses them without declaring
Figma references on each row. AutoKit links them only when the exact master
variant is available; authored instance references still take precedence.
Scheduler's controls have Button identity but remain editable layers for now:
the existing Button masters do not cover text-only buttons or the measured
toolbar's native icon structure.

### Link an authored base

Define each `_Base` variant on the Figma page with `data-figma-component`
and `data-figma-variant`. Put captions outside the master root. On the root
of each public specimen, use `data-figma-instance` and
`data-figma-instance-variant` to name its exact base variant. AutoKit makes
the public master a wrapper around that native instance. Consumers such as
CheckboxGroup still reference the public set.

When CSS only draws a layer in a particular state, mark the specimen that
supplies it with `data-figma-instance-add-state-layers`. AutoKit copies only
missing layers from that specimen into its explicitly referenced base,
hidden by default; the base's authored layers and default appearance stay
in place. Checkbox uses this for the check, dash, and focus ring. Missing
variants and incompatible layers fail preparation rather than unlinking the
instances. No changes to the canonical HTML spec are needed.

Outside focus rings remain outside the host's content clip. Standalone clipped
specimens, such as ExpansionPanel, export an unclipped wrapper around their
clipped content and ring; no specimen annotations are required.
Text-only elements with hidden or clipped overflow retain a clipping frame
around their editable text, including when the element has no visible paint.

## Inspect a generated layer

Run `npm run figma:pilot` to build the Inspector, and keep the regular devkit
running on port 3000. In Figma Desktop, import `scripts/figma-kit/inspector/manifest.json`
as a development plugin and open **Kendo AutoKit Inspector**. Select one layer,
variant, or section and click **Capture selection**. The Inspector can stay open
for repeated captures and does not modify the document. The devkit saves
`layer.json` and a matching 1× `layer.png` to a new directory under
`scripts/figma-kit/out/inspect/`. Select an individual variant for a tight pixel
comparison, or a section for layout and label issues. The JSON includes relative
and absolute transforms, which reveal reflections even when rotation is zero.

The pilot does not publish libraries or reconcile individual changes.
