/**
 * Emits neutral behavior scenarios for a fixture: `npm run scenarios`.
 * Renders the kendo-themes template with react-dom/server, parses it with linkedom and runs the generator.
 * Output goes to `meta/<fixture>.scenarios.json`; kendo-themes ships these via `@progress/kendo-themes-html/meta/*.json`.
 */
import { createServer } from 'vite';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { parseHTML } from 'linkedom';

const here = (p) => fileURLToPath(new URL(p, import.meta.url));
const specsRoot = here('../../../packages/html/src/');

const FIXTURES = [
    {
        name: 'grid.getting-started',
        component: 'grid',
        template: 'GridGettingStarted',
        spec: 'grid/grid.spec.tsx',
        specs: '@specs/grid',
        behavior: { module: '/src/behaviors/grid.behavior.ts', export: 'gridWithFilterRowBehavior' },
        root: 'Grid'
    }
];

const server = await createServer({
    configFile: here('../vite.config.ts'),
    server: { middlewareMode: true },
    appType: 'custom',
    ssr: { external: [ 'react', 'react-dom' ] },
    logLevel: 'error'
});

try {
    const { generateScenarios } = await server.ssrLoadModule('/src/scenarios/generate.ts');
    const { parseProse, parseFeatures, checkFeatures } = await server.ssrLoadModule('/src/runtime/specProse.ts');
    await mkdir(here('../meta'), { recursive: true });

    for (const f of FIXTURES) {
        const specs = await server.ssrLoadModule(f.specs);
        const behavior = (await server.ssrLoadModule(f.behavior.module))[f.behavior.export];
        const html = renderToStaticMarkup(createElement(specs[f.template]));
        const { document } = parseHTML(`<!doctype html><html><body>${html}</body></html>`);
        const rootSelector = `.${specs[f.root].className}`;
        const root = document.querySelector(rootSelector);
        if (!root) { throw new Error(`${f.template}: no ${rootSelector} in the rendered fixture`); }

        const specSource = await readFile(specsRoot + f.spec, 'utf8');
        const prose = parseProse(specSource);
        const features = parseFeatures(specSource);
        // Feature lint (RFC D14): @feature rows <-> `features` static <-> rule.requires. Never emit inconsistent scenarios.
        const problems = checkFeatures(behavior.rules, prose, features, specs[f.root].features);
        if (problems.length) { throw new Error(`${f.name}: feature lint failed\n  ${problems.join('\n  ')}`); }

        const result = generateScenarios({
            behavior,
            root,
            rootSelector,
            component: f.component,
            fixture: f.template,
            spec: f.spec,
            prose,
            features
        });

        const out = here(`../meta/${f.name}.scenarios.json`);
        await writeFile(out, JSON.stringify(result, null, 2) + '\n');
        console.log(`${f.name}: ${result.scenarios.length} scenarios, ${result.uncovered.length} uncovered -> ${out}`);
        result.uncovered.forEach(u => console.log(`  uncovered ${u.layer} ${u.ref} [${u.trigger}]: ${u.reason}`));
    }
} finally {
    await server.close();
}
