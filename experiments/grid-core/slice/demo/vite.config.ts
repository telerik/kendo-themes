import { defineConfig } from 'vite';
import { fileURLToPath } from 'node:url';

// Demo of our reference grid only (no KR/KA): the core + the adapter over the kendo-themes spec Views.
// kendo-themes root: the demo needs nothing outside this repo
const themes = (p: string) => fileURLToPath(new URL(`../../../../${p}`, import.meta.url));

export default defineConfig({
    root: fileURLToPath(new URL('.', import.meta.url)),
    esbuild: { jsx: 'automatic' },
    // don't inherit kendo-themes' postcss.config.js (needs autoprefixer from its root node_modules)
    css: { postcss: {} },
    resolve: {
        alias: [ { find: '@specs', replacement: themes('packages/html/src') } ],
        dedupe: [ 'react', 'react-dom', '@progress/kendo-svg-icons' ]
    },
    server: { port: 5180, strictPort: true, fs: { allow: [ themes('') ] } }
});
