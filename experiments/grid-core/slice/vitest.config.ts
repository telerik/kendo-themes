import { defineConfig } from 'vitest/config';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import type { Plugin } from 'vite';
import { angularFixture, angularTsconfig, ka, kaCompilerOptions } from './scripts/angular-tsconfig.mjs';

const root = (p: string) => fileURLToPath(new URL(`../../../../${p}`, import.meta.url));
const specs = fileURLToPath(new URL('../../../packages/html/src', import.meta.url));
const kr = root('kendo-react-private');

// KendoReact packages resolve to kendo-react-private source, exactly like its examples app (tsconfig paths).
const krPaths: Record<string, string[]> = JSON.parse(readFileSync(`${kr}/tsconfig.base.json`, 'utf8')).compilerOptions.paths;
const krAliases = Object.entries(krPaths)
    .filter(([ name ]) => !name.includes('*'))
    .map(([ name, [ target ] ]) => ({ find: new RegExp(`^${name.replace(/[/.-]/g, '\\$&')}$`), replacement: `${kr}/${target}` }));

// Kendo Angular: compiled from kendo-angular-private source with KA's own toolchain (Analog Angular plugin, Angular
// compiler, Angular runtime from its node_modules), the way its unit tests do. Nothing is installed here.
const kaAliases = Object.entries(kaCompilerOptions.paths as Record<string, string[]>)
    .filter(([ name ]) => name.startsWith('@progress/kendo-angular-') && !name.includes('*'))
    .map(([ name, [ target ] ]) => ({ find: new RegExp(`^${name.replace(/[/.-]/g, '\\$&')}$`), replacement: `${ka}/${target}` }));
const kaRequire = createRequire(`${ka}/package.json`);
const { default: angular } = await import(pathToFileURL(kaRequire.resolve('@analogjs/vite-plugin-angular')).href);
// Imports from files outside KA (the fixture) resolve as if from KA, so there is one Angular runtime.
const resolveFromKa = (): Plugin => ({
    name: 'resolve-angular-from-ka',
    enforce: 'pre',
    resolveId(id, importer) {
        if (importer && !importer.startsWith(ka) && /^(@angular\/|rxjs|zone\.js|tslib)/.test(id)) {
            return this.resolve(id, `${ka}/package.json`, { skipSelf: true });
        }
    }
});

const shared = {
    esbuild: { jsx: 'automatic' as const },
    // don't inherit kendo-themes' postcss.config.js (needs autoprefixer from its root node_modules)
    css: { postcss: {} },
    resolve: {
        alias: [
            { find: '@specs', replacement: specs },
            ...krAliases,
            // Licensing activated in this package (`npx kendo-ui-license activate` reads ~/telerik-license.txt),
            // so the suites' own node_modules stay untouched.
            { find: /^@progress\/kendo-licensing$/, replacement: fileURLToPath(new URL('./node_modules/@progress/kendo-licensing', import.meta.url)) }
        ],
        // Specs and KR source live outside this package; use one copy of React.
        dedupe: [ 'react', 'react-dom', '@progress/kendo-svg-icons' ]
    },
    server: { fs: { allow: [ root('') ] } }
};

export default defineConfig({
    ...shared,
    test: {
        projects: [
            { ...shared, test: { name: 'core', include: [ 'test/core.test.ts' ], environment: 'node' } },
            {
                ...shared,
                test: {
                    name: 'react',
                    include: [ 'test/react.test.ts' ],
                    setupFiles: [ 'test/setup.browser.ts' ],
                    browser: {
                        enabled: true,
                        provider: 'playwright',
                        headless: true,
                        // desktop viewport: KR's pager collapses its page buttons into an input at window.innerWidth <= 768
                        viewport: { width: 1280, height: 800 },
                        api: { port: 63315 },
                        instances: [ { browser: 'chromium' } ]
                    }
                }
            },
            {
                ...shared,
                resolve: { ...shared.resolve, alias: [ ...shared.resolve.alias, ...kaAliases ] },
                // KA source uses parameter decorators; the dependency scan must parse it. 
                optimizeDeps: {
                    esbuildOptions: { tsconfigRaw: { compilerOptions: { experimentalDecorators: true } } }
                },
                plugins: [
                    resolveFromKa(),
                    angular({
                        tsconfig: angularTsconfig,
                        workspaceRoot: root(''),
                        transformFilter: (_code: string, id: string) => id.startsWith(ka) || id.startsWith(angularFixture)
                    })
                ],
                test: {
                    name: 'angular',
                    include: [ 'test/angular.test.ts' ],
                    setupFiles: [ 'test/setup.browser.ts' ],
                    browser: {
                        enabled: true,
                        provider: 'playwright',
                        headless: true,
                        // desktop viewport: KR's pager collapses its page buttons into an input at window.innerWidth <= 768
                        viewport: { width: 1280, height: 800 },
                        api: { port: 63316 },
                        instances: [ { browser: 'chromium' } ]
                    }
                }
            }
        ]
    }
});