import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { build } from 'esbuild';

const { outputFiles } = await build({
    entryPoints: [ fileURLToPath(new URL('./code.js', import.meta.url)) ],
    bundle: true,
    write: false,
    loader: { '.html': 'text' },
    define: { __AUTOKIT_KEY__: JSON.stringify('test-key') },
});

function inspector(selection, upload) {
    const messages = [];
    const figma = {
        root: { name: 'AutoKit' },
        currentPage: { name: 'Buttons', selection },
        editorType: 'dev',
        skipInvisibleInstanceChildren: true,
        showUI() {},
        base64Encode: (bytes) => Buffer.from(bytes).toString('base64'),
        ui: { postMessage: (message) => messages.push(message.text) },
        variables: {
            getVariableByIdAsync: async (id) => ({ id, name: 'Icon color', valuesByMode: { mode: { r: 0, g: 0, b: 0 } } }),
        },
    };
    runInNewContext(outputFiles[0].text, { figma, fetch: upload, console: { error() {} } });
    return { capture: () => figma.ui.onmessage({ type: 'capture' }), messages };
}

test('Inspector sends a paired capture of the selected variant including its hidden icon and binding', async () => {
    const png = Buffer.from('89504e470d0a1a0a', 'hex');
    const variant = Object.freeze({
        id: '1:2', name: 'Icon Only', type: 'COMPONENT',
        parent: Object.freeze({ id: '1:1', name: 'Button', type: 'COMPONENT_SET', description: 'revision abc' }),
        get componentPropertyDefinitions() { throw new Error('Defined on the parent'); },
        children: Object.freeze([ Object.freeze({
            id: '1:3', name: 'star', type: 'VECTOR', visible: false,
            rotation: 0,
            relativeTransform: [ [ 1, 0, 0 ], [ 0, -1, 16 ] ],
            absoluteTransform: [ [ 1, 0, 24 ], [ 0, -1, 40 ] ],
            fills: [ { boundVariables: { color: { type: 'VARIABLE_ALIAS', id: 'color' } } } ],
        }) ]),
        async exportAsync() { return png; },
    });
    let request;
    const { capture, messages } = inspector([ variant ], async (url, { body }) => {
        assert.match(url, /\/__autokit\/inspect$/);
        const [ key, payload ] = body.split('\n');
        assert.equal(key, 'test-key');
        request = JSON.parse(payload);
        return { ok: true, json: async () => ({ path: 'scratch/capture' }) };
    });
    await capture();
    assert.equal(request.dump.nodes[0].id, variant.id);
    const [ icon ] = request.dump.nodes[0].children;
    assert.equal(icon.visible, false);
    assert.deepEqual(icon.relativeTransform, variant.children[0].relativeTransform);
    assert.deepEqual(icon.absoluteTransform, variant.children[0].absoluteTransform);
    assert.equal(request.dump.sourceContext[0].ancestors[0].description, 'revision abc');
    assert.equal(request.dump.captureContext.skipInvisibleInstanceChildren, false);
    assert.equal(request.dump.referencedVariables.color.name, 'Icon color');
    assert.equal(request.png, png.toString('base64'));
    assert.match(messages.at(-1), /Saved JSON and PNG/);
});

test('Inspector does not upload when no specific layer is selected', async () => {
    const { capture, messages } = inspector([], () => assert.fail('Unexpected upload'));
    await capture();
    assert.match(messages.at(-1), /Select exactly one layer/);
});
