import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { compileAsync } from 'sass';
import { bindLibrary, bindingReport } from './engine/bind.mjs';
import { compose, variantKey, wrapStandaloneOutlines } from './engine/compose.mjs';
import { collectDeclared } from './engine/declared.mjs';
import { buildLibrary } from './engine/tokens.mjs';
import { pageScript } from './engine/workarounds.mjs';
import { SNAPSHOT_CHANGED, sourceRevision } from './revision.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const repo = resolve(root, '../..');
const theme = 'meridian';
const { pilots } = JSON.parse(await readFile(resolve(root, 'pilots.json'), 'utf8'));

export async function waitForLayout(page) {
    await page.waitForFunction(() => {
        const stage = document.querySelector('.figma-stage');
        if (!stage?.querySelector('.layout-page')) {
            return false;
        }
        const readiness = Array.from(stage.querySelectorAll('[data-figma-ready]'));
        const transform = getComputedStyle(stage).transform;
        const nativeSize = transform === 'none' || new DOMMatrixReadOnly(transform).isIdentity;
        return nativeSize
            && Array.from(document.querySelectorAll('link[rel="stylesheet"]')).every((link) => link.sheet)
            && readiness.every((el) => [ 'true', 'error' ].includes(el.getAttribute('data-figma-ready')));
    }, undefined, { timeout: 30000 });
    await page.evaluate(() => {
        if (document.querySelector('.figma-stage [data-figma-ready="error"]')) {
            throw new Error('The Figma page reported a layout error.');
        }
    });
    try {
        // Vite's injected CSS can still be importing the font stylesheet after page load.
        await page.waitForFunction(() => Array.from(document.fonts).some(({ family }) => family === 'Inter'),
            undefined, { timeout: 30000 });
        await page.evaluate(async () => {
            const faces = await document.fonts.load('400 16px Inter');
            if (!faces.some((face) => face.status === 'loaded')) {
                throw new Error('No Inter Regular face matched.');
            }
            await document.fonts.ready;
        });
    } catch (error) {
        throw new Error('The Meridian preview did not load Inter Regular. Check access to Google Fonts.', { cause: error });
    }
}

async function capture(browser, source, { origin, script, styles, includePresentation }) {
    const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, serviceWorkers: 'block' });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    try {
        // Keep mounted source inert to devkit updates while CDP reads declared styles.
        await page.routeWebSocket((url) => url.host === new URL(origin).host, () => {});
        await page.route((url) => url.origin === origin && styles.has(url.pathname), (route) =>
            route.fulfill({ contentType: 'text/css', body: styles.get(new URL(route.request().url()).pathname) }));
        const url = `${origin}/figma/${source.route}?theme=${theme}`;
        const response = await page.goto(url, { waitUntil: 'domcontentloaded' });
        if (!response?.ok()) {
            throw new Error(`${url}: ${response?.status() ?? 'no response'}`);
        }
        await page.locator('.figma-stage').waitFor();
        await page.getByRole('button', { name: '100%', exact: true }).click();
        await page.waitForLoadState('load');
        await waitForLayout(page);
        await page.addScriptTag({ content: script });
        const presentation = includePresentation && '.layout-page';
        const prepared = await page.evaluate((selector) => {
            document.documentElement.setAttribute('data-fk-capture', '');
            return window.__fk.prepare({ presentation: selector });
        }, presentation);
        if (!prepared.roots && !(presentation && source.presentationOnly)) {
            throw new Error('No component specimens were found.');
        }
        if (errors.length) {
            throw new Error(errors.join('\n'));
        }
        await page.context().setOffline(true);
        return { page, errors };
    } catch (error) {
        await page.close();
        throw new Error(`Capturing ${source.route}: ${error.message}`, { cause: error });
    }
}

async function extract({ page, errors }, source) {
    try {
        const declared = await collectDeclared(page);
        const result = await page.evaluate(async ({ styles, measured }) => {
            window.__fk.normalize(styles);
            await window.__fk.loadPaints();
            return window.__fk.extract(styles, { measured });
        }, { styles: declared, measured: source.measuredSpecimens });
        if (errors.length) {
            throw new Error(errors.join('\n'));
        }
        return result;
    } catch (error) {
        throw new Error(`Extracting ${source.route}: ${error.message}`, { cause: error });
    } finally {
        await page.context().close();
    }
}

async function extractPages(pages) {
    const pending = pages.entries();
    const extractions = new Map(Array.from(pages.keys(), (source) => [ source, null ]));
    await Promise.all(Array.from({ length: Math.min(pages.size, 4) }, async () => {
        for (const [ source, captured ] of pending) {
            extractions.set(source, await extract(captured, source));
        }
    }));
    return extractions;
}

function visit(node, fn) {
    fn(node);
    (node.children || []).forEach((child) => visit(child, fn));
}

function validatePresentation({ page, node }, componentSets) {
    const remaining = new Map(componentSets.filter((set) => set.page === page).map((set) => [ set.name, set ]));
    visit(node, (part) => {
        if (part.type !== 'SET') {
            return;
        }
        const set = remaining.get(part.name);
        const variants = new Set(set?.variants.map(({ variant }) => variantKey(variant)));
        if (!set || part.variants.length !== variants.size
            || part.variants.some(({ variant }) => !variants.delete(variantKey(variant)))) {
            throw new Error(`${page}: missing, repeated or incomplete placement for "${part.name}".`);
        }
        remaining.delete(part.name);
    });
    if (remaining.size) {
        throw new Error(`${page}: unplaced sets: ${[ ...remaining.keys() ].join(', ')}.`);
    }
}

export function indexSets(extractions) {
    const byName = new Map();
    for (const [ source, { componentSets } ] of extractions) {
        for (const set of componentSets) {
            const variants = new Map(set.variants.map(({ variant, node }) => [ variantKey(variant), node ]));
            if (variants.size !== set.variants.length) {
                throw new Error(`Duplicate variant in "${set.name}" (${source.route}).`);
            }
            const entry = { source, set, variants };
            const previous = byName.get(set.name);
            if (!previous) {
                byName.set(set.name, entry);
                continue;
            }
            const [ primary, secondary ] = source.supersedes === previous.source.id ? [ entry, previous ] : [ previous, entry ];
            if (primary.source.supersedes !== secondary.source.id) {
                throw new Error(`Duplicate component set "${set.name}" in ${source.route} and ${previous.source.route}.`);
            }
            for (const [ key, local ] of secondary.variants) {
                const master = primary.variants.get(key);
                if (!master || master.type !== 'SVG' || master.svg !== local.svg
                    || master.width !== local.width || master.height !== local.height) {
                    throw new Error(`Shared set "${set.name}" has a missing or incompatible variant "${key}" in ${primary.source.route}.`);
                }
            }
            byName.set(set.name, primary);
        }
    }
    return byName;
}

export function sharePresentationSets(node, source, byName) {
    if (node.type !== 'SET') {
        return node.children ? { ...node, children: node.children.map((child) => sharePresentationSets(child, source, byName)) } : node;
    }
    const owner = byName.get(node.name);
    if (owner?.source.supersedes !== source.id) {
        return node;
    }
    const { variants, ...bounds } = node;
    return {
        ...bounds, type: 'FRAME', visible: true, opacity: 1, fills: [], radius: {}, layout: { mode: 'NONE' },
        children: variants.map(({ variant, x, y }) => {
            const { width, height } = owner.variants.get(variantKey(variant));
            return { type: 'INSTANCE', name: node.name, set: node.name, variant, x, y, width, height, visible: true, opacity: 1, overrides: [] };
        }),
    };
}

function includeDependencies(byName, selected) {
    const included = new Set([ ...byName.values() ].filter(({ source }) => selected.includes(source)));
    const entries = [];
    for (const { set, source: owner } of included) {
        const copy = structuredClone(set);
        copy.variants.forEach(({ node }) => visit(node, (part) => {
            const { specRef } = part;
            delete part.specRef;
            const specMaster = specRef && byName.get(specRef.set);
            if (!part.instanceOf && specMaster && specRef.set !== set.name
                && specMaster.variants.has(variantKey(specRef.variant))) {
                part.instanceOf = specRef;
            }
            if (part.instanceOf && !part.defines && byName.has(part.instanceOf.set)) {
                included.add(byName.get(part.instanceOf.set));
            }
        }));
        const columns = set.name === 'Button' ? [ 'Theme Color', 'Fill Mode', 'Content' ] : set.variants[0].variant.at(-1)?.[0];
        entries.push({ template: { page: owner.name, columns }, set: copy });
    }
    // The composer resolves definitions and rejects remaining dangling or cyclic references.
    return entries;
}

async function main(pilotIds, origin, output, revision) {
    const ids = pilotIds.split(',');
    const selected = pilots.filter(({ id }) => ids.includes(id));
    if (!selected.length || selected.length !== ids.length) {
        throw new Error('Select one or more distinct AutoKit components.');
    }
    const title = selected.map(({ name }) => name).join(', ');
    const routes = selected.map(({ route }) => route);
    const sources = new Set(selected);
    const byId = new Map(pilots.map((source) => [ source.id, source ]));
    for (const source of sources) {
        for (const id of source.inputs) {
            const input = byId.get(id);
            if (!input) {
                throw new Error(`Unknown AutoKit input "${id}" for "${source.id}".`);
            }
            sources.add(input);
        }
    }
    const browser = await chromium.launch();
    const pages = new Map();
    let themeCss;
    let library;
    let extractions;
    try {
        try {
            const styles = new Map(await Promise.all([ theme, 'utils' ].map(async (pkg) => {
                const input = resolve(repo, `packages/${pkg}/scss/all.scss`);
                const { css } = await compileAsync(input, { loadPaths: [ resolve(repo, 'node_modules') ] });
                return [ `/packages/${pkg}/dist/all.css`, css ];
            })));
            const script = pageScript();
            for (const [ source, captured ] of await Promise.all([ ...sources ].map(async (source) =>
                [ source, await capture(browser, source, { origin, script, styles, includePresentation: selected.includes(source) }) ]))) {
                pages.set(source, captured);
            }
            themeCss = styles.get(`/packages/${theme}/dist/all.css`);
        } catch (error) {
            if (revision === await sourceRevision()) {
                throw error;
            }
        }
        if (themeCss === undefined || revision !== await sourceRevision()) {
            process.exitCode = SNAPSHOT_CHANGED;
            return;
        }
        // All reads from the devkit are done. Later saves belong to the next import.
        process.stdout.write(`AutoKit ${title} snapshot ${revision.slice(0, 12)} captured.\n`);
        library = await buildLibrary(theme, themeCss);
        extractions = await extractPages(pages);
    } finally {
        await browser.close();
    }
    const byName = indexSets(extractions);
    const entries = includeDependencies(byName, selected);
    const presentations = selected.map((source) => {
        const node = selected.some(({ supersedes }) => supersedes === source.id)
            ? sharePresentationSets(extractions.get(source).presentation, source, byName)
            : extractions.get(source).presentation;
        return { page: source.name, node: wrapStandaloneOutlines(node, true) };
    });
    const stats = bindLibrary([ { result: { componentSets: entries.map(({ set }) => set) } } ], library, presentations);
    const composed = compose(entries);
    presentations.forEach((presentation) => validatePresentation(presentation, composed.componentSets));
    composed.componentSets.forEach((set) => { set.private ||= set.name.startsWith('_'); });
    const meta = { theme, sources: routes, generator: 'Kendo AutoKit', revision };
    const kit = { meta, library, ...composed, presentations };
    const report = [
        `# ${title} / ${theme}`,
        '',
        `Sources: ${routes.map((route) => `\`/figma/${route}\``).join(', ')} (component specimens and their dependencies).`,
        `Snapshot: \`${revision}\`.`,
        '',
        ...composed.componentSets.map((set) => `- ${set.name}: ${set.variants.length} variant(s)`),
        '',
        ...bindingReport(stats),
        '',
        '## Workarounds triggered on selected source pages',
        '',
        ...Object.entries(Object.groupBy(selected.flatMap((source) => extractions.get(source).rewrites), ({ rule }) => rule))
            .map(([ rule, entries ]) => `- ${rule}: ${entries.length}`),
        '',
    ].join('\n');
    await writeFile(output, JSON.stringify({ kit, report }));
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
    await main(...process.argv.slice(2));
}
