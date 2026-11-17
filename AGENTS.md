# Experiment: Code → Figma Kit Generation

> **Temporary file.** Delete before the work goes to production. Keep this file short (a few KB): agents may truncate large instruction files. Long-form material lives in `experiments/figma-kit/NOTES.md`.

## Working rules

- **Figma access:** the Figma MCP is rate limited, so don't rely on it. When reading the manual kit (Figma → Code), use computer use to drive Figma Desktop instead.
- **Parallel migration sessions:** use full GPT-6 Luna (`gpt-6-luna`, Extra High reasoning effort) sessions in isolated worktrees from the reviewed experiment checkpoint. For future migration workers, explicitly request the long context tier (`create_session`: `kickoff.context_tier: "long_context"`; `task`: `context_tier: "long_context"`) rather than inheriting the coordinator's context window. Leave existing workers' model, reasoning effort and context settings unchanged. Each owns one component's template/notes/tests and reconstructs the complete scene from a frozen packet. Shared-helper changes, naming collisions and source/manual disagreements go to the coordinator. Worktrees isolate files, not Figma Desktop.
- **Migration boundary:** manual Figma -> browser code is a separate gate from browser code -> automatic Figma. For manual-migration work, do not run `run.mjs`, rebuild AutoKit or mutate Figma. Actual controls/states use the existing HTML specs; page chrome and neutral demonstration hosts are template-owned.
- **Header imagery (from Dropdowns onward):** leave a neutral placeholder in each decorative header illustration's measured frame; do not reconstruct its artwork or miniature controls. The user will handle imagery separately. Preserve the original evidence and declare the imagery out of scope, not passed or a spec limitation. Actual component examples, variants, popup content and bases remain in scope. Do not retroactively alter earlier migrations.
- **Quality loop:** one capture owner freezes manual PNG/JSON pairs, including actual bases and hidden content. Implementation workers never use Computer Use, Figma MCP, or the shared Inspector receiver. Each uses its own preview port, browser context, derived config and immutable before/after captures; build the full composition, inspect whole sections and tight views, then correct concrete gaps before handoff. Preserve official specs and document real source differences. Missing evidence is not a pass; pixel scores do not replace separate visual/structural review. See D23-D28 and the migration CLI in `NOTES.md`.
- **Running the AutoKit plugin (Code → Figma):** while it runs, periodically click an empty canvas spot in the Figma window (computer use) to keep it focused. Otherwise the build goes stale and runs very slowly (10–25 minutes instead of a few).
- **Notes:** before changing the generator or templates, read the relevant parts of `experiments/figma-kit/NOTES.md` (Decisions, Findings, Workarounds). Record new decisions there and append to its Log. Keep this file for rules and orientation only.

## Goal

Stop updating the Figma UI kits by hand every release. The kits are a **projection of source**: `packages/html` (specs + theme CSS) is the source of truth, and the Figma kits are generated from it.

## Current state

**Phase:** Fresh kit (D19). The plugin builds the whole kit in a **blank Figma file**: first the library (variables and `elevation/N` styles, generated from code), then the components one by one. Nothing is read from or matched against the old kit. The reference kit is only a visual and layout target (1:1); only component names are carried over.

- Scratch file: [AutoKit](https://www.figma.com/design/kvboCPHyx1Hv0kCmXLKCir/AutoKit) (`kvboCPHyx1Hv0kCmXLKCir`).
- Reference kit: [Meridian 1.1 (UNPUBLISHED)](https://www.figma.com/design/eHmLhDnSTcgz71jadXHbGq) (`eHmLhDnSTcgz71jadXHbGq`).
- Active loop: manual kit -> browser reconstruction using frozen evidence and `scripts/migration.mjs`. The user accepted Checkbox visually as good enough, reported satisfactory Luna Extra High session results, and reported SplitButton ready. These reports do not rewrite the initial calibration's formal HOLD results or establish complete base coverage. Card's earlier probe remains HOLD.
- Separate automatic-loop baseline: 19 of 1,890 variants failed the last render check (`run.mjs` → plugin → Inspector *Export renders* → `render-diff.mjs`). This does not measure manual-migration fidelity.

## Principles (see NOTES.md for the full decision list)

- Templates (`templates/<name>.figma.tsx`) define kit structure; the transformer only converts HTML/CSS → canvas (D2, D3).
- Everything binds to theme tokens as Figma variables, by declared token and never by value (D5, D19). No component-level variables, and variant axes are variant properties, not modes (D7).
- Anything that doesn't map 1:1 from code to Figma is a registered workaround in `scripts/page/workarounds/*.js` (D18; docs in `WORKAROUNDS.md`). Fix generic gaps there, never per component.
- Public sets are built on a private `_Base <Component>` set (D9).
- Code wins over the old kit's drift. Theme bugs are raised separately, not worked around.

## Layout — `experiments/figma-kit/`

| Path | Role |
|---|---|
| `templates/*.figma.tsx` | Figma templates: variant matrix, `componentName`, `columns`, `annotations` |
| `scripts/run.mjs` | Pipeline: SSR → Playwright + theme CSS → extract → compose → `out/` kit JSON, report, plugin bundle |
| `scripts/compose.mjs`, `bind.mjs`, `tokens.mjs`, `naming.mjs`, `declared.mjs` | Instances/overrides/base split; token binding; library generator; naming; declared values |
| `scripts/page/fk.js`, `scripts/page/workarounds/` | In-page extraction and the workaround registry |
| `scripts/layer.mjs`, `chrome.mjs`, `scripts/page/layer.js` | Layer pages: sections, header, labels authored as HTML/CSS (D17) |
| `scripts/render-diff.mjs`, `serve.mjs`, `receive.mjs`, `audit.mjs` | Render check, preview server (`:4460`), Inspector receiver (`:4455`), dump audit |
| `plugin/`, `inspector/` | AutoKit dev plugin (`dist/code.js` holds only the last `run.mjs` build); read-only Inspector plugin |
| `out/` (gitignored) | Generated kits, libraries, reports, renders |

## How to run

**Manual migration:** the capture owner reuses/starts the Inspector receiver and freezes reference packets. Workers use isolated previews, freeze their derived config and before capture, reconstruct the complete scene, then capture/compare and inspect it. Do not start workers until the reviewed source checkpoint and ignored runtime/evidence inputs are available. Full schema/review protocol: `NOTES.md`, "Manual-to-browser calibration".

**Automatic generation (separate gate):**

1. `npm run sass` once, if `packages/<theme>/dist/all.css` is missing.
2. `node experiments/figma-kit/scripts/run.mjs [template...] [--theme meridian] [--reuse]` (no templates = all; referenced templates are added automatically; `--reuse` skips rendering). A missing library dump is an error unless `--no-library` is explicit.
3. In Figma Desktop, open a **blank design file**, import the plugin from `experiments/figma-kit/plugin/manifest.json`, and run **Kendo AutoKit (experiment)** right after the build (see the focus rule above). It refuses to run in a file it didn't build, and wipes and rebuilds everything on rerun.
4. Preview the source: `node experiments/figma-kit/scripts/serve.mjs` → http://localhost:4460/.
5. Inspect a Figma file: run `scripts/receive.mjs`, run the **Kendo AutoKit Inspector** plugin on a selection (or the page), then `scripts/audit.mjs out/reference/<dump>.json`.

Manual-migration workers do not run the automatic pipeline. In separate automatic-generation tasks, parallel builds use `FK_OUT=<dir under out/>` to sandbox output (it must be inside the repo).

## Next steps

1. Checkpoint the relevant experiment source without unrelated generated docs or evidence. Provision ignored dependencies/theme CSS and frozen packets separately; a source commit alone is not a bootstrapped worktree.
2. Prepare a small ready packet queue with one Figma capture owner, then start a small pool of isolated Luna Extra High sessions only when authorized. Review source reuse, structural coverage and visual fidelity separately; shared-helper work stays centrally owned.
3. Resume automatic generation only as a separate task: finish render checks and verify font-variable binding, SVG-root icon components, slots and bound paint opacity (D20).
4. Last: the reconciler for update-in-place (P1).
