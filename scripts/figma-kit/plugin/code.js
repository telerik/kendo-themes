/* global figma, __AUTOKIT_KEY__ */
import { figmaCatalog } from '../../../packages/html/figma/catalog';
import { rebuildPilot, requiresReplacement } from './writer.mjs';
import { latestBatch, pilots } from '../pilots.json';
import picker from './picker.html';

const endpoint = 'http://localhost:3000/__autokit/build';
let rebuilding = false;
let completed = false;
let pendingReplacement;

const status = (text, { done = false, confirm = false, failed = false } = {}) =>
    figma.ui.postMessage({ type: 'status', text, done, confirm, failed });
const diagnostic = (text) => figma.ui.postMessage({ type: 'diagnostic', text });

async function prepare(selected, selection) {
    let response;
    try {
        response = await fetch(`${endpoint}?components=${selection}`, {
            method: 'POST',
            body: __AUTOKIT_KEY__,
            headers: { 'Content-Type': 'text/plain' },
            credentials: 'omit',
            redirect: 'error',
            cache: 'no-store',
        });
    } catch (error) {
        throw new Error('Cannot reach AutoKit. Start the devkit with npm start on localhost:3000.', { cause: error });
    }
    const type = Object.entries(response.headersObject).find(([ key ]) => key.toLowerCase() === 'content-type')?.[1];
    if (!type?.includes('application/json')) {
        throw new Error('The devkit is not serving AutoKit. Restart it with npm start.');
    }
    const { kit, error } = await response.json();
    if (!response.ok) {
        throw new Error(error || `AutoKit failed (${response.status}).`);
    }
    const presentations = kit?.presentations ?? [];
    if (JSON.stringify(kit?.meta?.sources) !== JSON.stringify(selected.map(({ route }) => route))
        || !kit.meta.revision
        || !Array.isArray(kit.library?.variables)
        || !Array.isArray(kit.library?.effectStyles)
        || !Array.isArray(kit.componentSets)
        || !Array.isArray(presentations)
        || presentations.some((presentation) => !presentation?.page || !presentation.node)
        || (!kit.componentSets.length && !presentations.length)
        || kit.componentSets.some((set) => !set?.name || !set.page || !Array.isArray(set.variants) || !set.variants.length)) {
        throw new Error('The devkit did not return a valid snapshot for this selection.');
    }
    return kit;
}

const families = new Map();
const familyNames = new Map(figmaCatalog.map(({ id, name }) => [ id, name ]));
for (const { id, name, route } of pilots) {
    const [ family ] = route.split('/');
    if (!families.has(family)) {
        const familyName = familyNames.get(family);
        if (!familyName) {
            throw new Error(`Unknown AutoKit family "${family}" for "${id}".`);
        }
        families.set(family, { id: family, name: familyName, components: [] });
    }
    families.get(family).components.push({ id, name });
}
const options = JSON.stringify({ families: [ ...families.values() ], latestBatch }).replaceAll('<', '\\u003c');
figma.showUI(picker.replace('__AUTOKIT_OPTIONS__', () => options), { width: 360, height: 390, themeColors: true });

figma.ui.onmessage = async (message) => {
    if (message?.type !== 'rebuild' || rebuilding || completed) {
        return;
    }
    const ids = Array.isArray(message.ids) ? message.ids : [];
    const selected = pilots.filter(({ id }) => ids.includes(id));
    if (!selected.length || selected.length !== ids.length) {
        pendingReplacement = undefined;
        status('Choose one or more components.', { done: true });
        return;
    }
    const selection = selected.map(({ id }) => id).join(',');
    const replace = message.replace === true && selection === pendingReplacement;
    pendingReplacement = undefined;
    rebuilding = true;
    try {
        if (!replace && await requiresReplacement()) {
            pendingReplacement = selection;
            status(`"${figma.root.name}" is not an AutoKit scratch file. Replacing it removes all pages, layers, local variables, and styles, now and on future rebuilds.`, { done: true, confirm: true });
            return;
        }
        status(`Building ${selected.map(({ name }) => name).join(', ')} from the devkit…`);
        const kit = await prepare(selected, selection);
        diagnostic(`Snapshot: ${kit.meta.revision}`);
        const summary = await rebuildPilot(kit, status, replace, (message) => diagnostic(`Warning: ${message}`));
        completed = true;
        figma.closePlugin(`AutoKit: ${summary}`);
    } catch (error) {
        console.error(error); // eslint-disable-line no-console
        status(error instanceof Error ? error.message : String(error), { done: true, failed: true });
    } finally {
        rebuilding = false;
    }
};
