/**
 * The workaround registry: everything that doesn't map 1:1 from the code (HTML/CSS) to Figma.
 * Each `scripts/page/workarounds/<id>.js` documents itself (`css`, `figma`, `why`, `limits`) and plugs into
 * the in-page extractor (`fk.js`) through hooks. This module bundles them for the page and exposes the
 * metadata to the report and the generated docs.
 */
import { readdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PAGE = resolve(dirname(fileURLToPath(import.meta.url)), 'page');
const DIR = resolve(PAGE, 'workarounds');

const files = () => readdirSync(DIR).filter((f) => f.endsWith('.js')).sort();

/** The in-page script: the registry entries, then the extractor that reads them. */
export function pageScript() {
    return [ ...files().map((f) => readFileSync(resolve(DIR, f), 'utf8')), readFileSync(resolve(PAGE, 'fk.js'), 'utf8') ].join('\n');
}

/** Registry metadata (ids, titles, docs), in extraction order. Hooks are loaded but not run. */
export function loadWorkarounds() {
    const window = {};
    files().forEach((f) => new Function('window', readFileSync(resolve(DIR, f), 'utf8'))(window));
    return window.__fkWorkarounds
        .map(({ id, title, order = 100, kind = 'figma-limit', css, figma, why, limits }) => ({ id, title, order, kind, css, figma, why, limits }))
        .sort((a, b) => a.order - b.order);
}

/** The registry entries the layer pages also run (`layer: true`): they change what a component looks like, not only how it is extracted. */
export function layerScript() {
    return files()
        .map((f) => readFileSync(resolve(DIR, f), 'utf8'))
        .filter((source) => {
            const window = {};
            new Function('window', source)(window);
            return window.__fkWorkarounds.some((w) => w.layer);
        })
        .join('\n');
}
