#!/usr/bin/env node
import { randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { build } from 'esbuild';

const root = fileURLToPath(new URL('.', import.meta.url));
const out = resolve(root, 'out');
const keyPath = resolve(out, 'dev-key.txt');
await mkdir(out, { recursive: true });
try {
    await writeFile(keyPath, randomBytes(32).toString('hex'), { mode: 0o600, flag: 'wx' });
} catch (error) {
    if (error.code !== 'EEXIST') {
        throw error;
    }
}
const key = await readFile(keyPath, 'utf8');
const bundles = [
    [ 'plugin/code.js', 'out/plugin.js' ],
    [ 'inspector/code.js', 'inspector/out/inspector.js' ],
];
await Promise.all(bundles.map(([ entry, file ]) => build({
    entryPoints: [ resolve(root, entry) ],
    outfile: resolve(root, file),
    bundle: true,
    loader: { '.html': 'text' },
    define: { __AUTOKIT_KEY__: JSON.stringify(key) },
})));
process.stdout.write('AutoKit and Inspector plugins ready. Import scripts/figma-kit/manifest.json or scripts/figma-kit/inspector/manifest.json in Figma Desktop.\n');
