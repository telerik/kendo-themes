import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';
import { execSync } from 'node:child_process';

const specs = fileURLToPath(new URL('../../packages/html/src', import.meta.url));
const rev = () => execSync('git rev-parse HEAD', { cwd: fileURLToPath(new URL('../..', import.meta.url)) }).toString().trim();

export default defineConfig({
    plugins: [ react() ],
    // don't inherit kendo-themes' postcss.config.js (needs autoprefixer from its root node_modules)
    css: { postcss: {} },
    // pin rule-sheet permalinks to the cloned commits
    define: { __REVS__: JSON.stringify({ themes: rev() }) },
    resolve: {
        alias: { '@specs': specs },
        // Specs live outside this package and have no node_modules of their own.
        dedupe: [ 'react', 'react-dom', '@progress/kendo-svg-icons' ]
    },
    server: {
        port: 5173,
        fs: { allow: [ '../..' ] }
    }
});
