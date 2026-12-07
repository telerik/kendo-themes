/* global figma, __AUTOKIT_KEY__ */
import ui from './ui.html';
import { captureNode } from './serialize.mjs';

let active = false;
figma.skipInvisibleInstanceChildren = false;
figma.showUI(ui, { width: 340, height: 145, themeColors: true });

figma.ui.onmessage = async (message) => {
    if (message?.type !== 'capture' || active) {
        return;
    }
    active = true;
    let text;
    try {
        const page = figma.currentPage;
        const [ node, ...remaining ] = page.selection;
        if (!node || remaining.length) {
            throw new Error('Select exactly one layer, variant, or section.');
        }
        const dump = await captureNode(node, page);
        const png = await node.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: 1 } });
        const response = await fetch('http://localhost:3000/__autokit/inspect', {
            method: 'POST',
            headers: { 'Content-Type': 'text/plain' },
            credentials: 'omit',
            redirect: 'error',
            cache: 'no-store',
            body: `${__AUTOKIT_KEY__}\n${JSON.stringify({ dump, png: figma.base64Encode(png) })}`,
        }).catch((error) => {
            throw new Error('Cannot reach the devkit. Start it with npm start on localhost:3000.', { cause: error });
        });
        const { path, error } = await response.json();
        if (!response.ok || !path) {
            throw new Error(error || `Inspector upload failed (${response.status}).`);
        }
        text = `Saved JSON and PNG to ${path}`;
    } catch (error) {
        console.error(error); // eslint-disable-line no-console
        text = error instanceof Error ? error.message : String(error);
    } finally {
        active = false;
        figma.ui.postMessage({ type: 'status', text });
    }
};
