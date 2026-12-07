import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { build } from 'esbuild';
import { chromium } from 'playwright';

const { outputFiles } = await build({
    entryPoints: [ fileURLToPath(new URL('./code.js', import.meta.url)) ],
    bundle: true,
    write: false,
    loader: { '.html': 'text' },
    define: { __AUTOKIT_KEY__: JSON.stringify('test-key') },
});

function openPicker({ children = [], collections = [], effects = [], otherPages = [], managed = false, prepare } = {}) {
    const messages = [];
    const writes = [];
    let html;
    const page = { id: 'current', children, loadAsync: async () => {} };
    const data = new Map(managed ? [ [ 'managed-scratch-file', '1' ] ] : []);
    const figma = {
        root: {
            name: 'Test file',
            children: [ page, ...otherPages ],
            getPluginData: (key) => data.get(key) ?? '',
            setPluginData: (key, value) => data.set(key, value),
        },
        currentPage: page,
        showUI(content) { html = content; },
        ui: { postMessage: (message) => messages.push(structuredClone(message)) },
        variables: {
            getLocalVariableCollectionsAsync: async () => collections,
            createVariableCollection(name) {
                writes.push(name);
                throw new Error('Stop before writing to Figma');
            },
        },
        getLocalEffectStylesAsync: async () => effects,
        getLocalTextStylesAsync: async () => [],
        getLocalPaintStylesAsync: async () => [],
        getLocalGridStylesAsync: async () => [],
    };
    runInNewContext(outputFiles[0].text, { Error, figma, fetch: prepare, console: { error() {} } });
    return { html, select: (message) => figma.ui.onmessage(message), messages, writes, data };
}

function kitResponse(revision, collection, sources = [ 'popup/popup' ]) {
    return {
        ok: true,
        headersObject: { 'Content-Type': 'application/json' },
        json: async () => ({ kit: {
            meta: { sources, revision },
            componentSets: [ { name: 'Popup', page: 'Popup', variants: [ { node: {} } ] } ],
            library: { collection, variables: [], effectStyles: [] },
        } }),
    };
}

test('one rebuild requests all selected components as a single fresh snapshot', async () => {
    let revision = 0;
    const calls = [];
    const prepare = async (url, options) => {
        calls.push(url);
        assert.equal(options.method, 'POST');
        revision++;
        return kitResponse(`revision-${revision}`, `Kit ${revision}`, [ 'popup/popup', 'icons/icon' ]);
    };
    const { select, writes, messages } = openPicker({ prepare });
    assert.deepEqual(calls, []);
    assert.deepEqual(writes, []);
    await select({ type: 'rebuild', ids: [ 'icons', 'popup' ] });
    assert.deepEqual(writes, [ 'Kit 1' ]);
    assert.ok(messages.some(({ type, text }) => type === 'diagnostic' && text === 'Snapshot: revision-1'));
    assert.equal(messages.at(-1).failed, true);
    assert.match(messages.at(-1).text, /variables.*Stop before writing to Figma/);
    const reopened = openPicker({ prepare });
    await reopened.select({ type: 'rebuild', ids: [ 'popup', 'icons' ] });
    assert.deepEqual(reopened.writes, [ 'Kit 2' ]);
    const endpoint = 'http://localhost:3000/__autokit/build?components=popup,icons';
    assert.deepEqual(calls, [ endpoint, endpoint ]);
});

test('the picker allows the Styles overview without component sets, but rejects an empty snapshot', async () => {
    const prepare = (nodes) => async () => ({
        ...kitResponse('styles-revision', 'Kendo', [ 'styles/styles' ]),
        json: async () => ({ kit: {
            meta: { sources: [ 'styles/styles' ], revision: 'styles-revision' },
            library: { collection: 'Kendo', variables: [], effectStyles: [] },
            componentSets: [],
            presentations: nodes.map((node) => ({ page: 'Styles overview', node })),
        } }),
    });
    const styles = openPicker({ prepare: prepare([ { type: 'FRAME' } ]) });
    await styles.select({ type: 'rebuild', ids: [ 'styles' ] });
    assert.deepEqual(styles.writes, [ 'Kendo' ]);

    const empty = openPicker({ prepare: prepare([]) });
    await empty.select({ type: 'rebuild', ids: [ 'styles' ] });
    assert.deepEqual(empty.writes, []);
    assert.match(empty.messages.at(-1).text, /did not return a valid snapshot/);
});

test('the picker retains import warnings and failures across retries', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(openPicker().html);
    await page.evaluate(() => {
        let attempt = 0;
        const receive = (message) => window.dispatchEvent(new MessageEvent('message', {
            data: { pluginMessage: message },
        }));
        window.addEventListener('message', ({ data }) => {
            if (data?.pluginMessage?.type === 'rebuild') {
                attempt++;
                receive({ type: 'status', text: `Building Popup (${attempt})...` });
                if (attempt === 1) {
                    receive({ type: 'diagnostic', text: 'Warning: Missing typography token' });
                }
                receive({ type: 'status', text: `Failed on attempt ${attempt}`, done: true, failed: true });
            }
        });
    });
    await page.getByRole('checkbox', { name: 'Popup', exact: true }).check();
    const rebuild = page.getByRole('button', { name: 'Rebuild' });
    const log = page.getByRole('textbox', { name: 'Import log' });
    await rebuild.click();
    await log.waitFor();
    await rebuild.click();
    await page.getByRole('status').getByText('Failed on attempt 2').waitFor();
    assert.deepEqual((await log.inputValue()).trim().split('\n'), [
        'Building Popup (1)...',
        'Warning: Missing typography token',
        'Error: Failed on attempt 1',
        'Building Popup (2)...',
        'Error: Failed on attempt 2',
    ]);
});

test('Select latest batch replaces the selection without starting a rebuild', async (t) => {
    const { latestBatch, pilots } = JSON.parse(await readFile(new URL('../pilots.json', import.meta.url), 'utf8'));
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width: 360, height: 390 } });
    await page.setContent(openPicker().html);
    await page.evaluate(() => {
        window.addEventListener('message', ({ data }) => {
            if (data?.pluginMessage?.type === 'rebuild') {
                document.body.dataset.requested = JSON.stringify(data.pluginMessage);
            }
        });
    });
    await page.getByRole('button', { name: 'Select all', exact: true }).click();
    await page.getByRole('button', { name: `Select latest batch (${latestBatch.length})`, exact: true }).click();
    const checked = await page.locator('input[name="component"]:checked')
        .evaluateAll((inputs) => inputs.map((input) => input.value));
    assert.deepEqual(checked.toSorted(), latestBatch.toSorted());
    const groups = await page.locator('[role="group"]').evaluateAll((groups) => groups.map((group) => ({
        name: group.getAttribute('aria-label'),
        ids: [...group.querySelectorAll('input[name="component"]')].map((input) => input.value),
    })));
    await Promise.all(groups.map(async ({ name, ids }) => {
        const selected = ids.filter((id) => latestBatch.includes(id)).length;
        const state = await page.getByRole('checkbox', { name, exact: true })
            .evaluate(({ checked, indeterminate }) => ({ checked, indeterminate }));
        assert.deepEqual(state, {
            checked: selected === ids.length,
            indeterminate: selected > 0 && selected < ids.length,
        }, name);
    }));
    const body = page.locator('body');
    assert.equal(await body.getAttribute('data-requested'), null);
    const first = pilots.find(({ id }) => latestBatch.includes(id));
    const choice = page.locator(`input[name="component"][value="${first.id}"]`);
    const family = choice.locator('..').locator('..');
    if (await family.getAttribute('role') === 'group') {
        await page.getByRole('button', { name: `${await family.getAttribute('aria-label')} components`, exact: true }).click();
    }
    await choice.uncheck();
    await page.getByRole('button', { name: 'Rebuild', exact: true }).click();
    await page.waitForFunction(() => document.body.dataset.requested);
    const expected = new Set(latestBatch.filter((id) => id !== first.id));
    assert.deepEqual(JSON.parse(await body.getAttribute('data-requested')), {
        type: 'rebuild',
        ids: pilots.filter(({ id }) => expected.has(id)).map(({ id }) => id),
        replace: false,
    });
});

test('the picker supports family and individual selections without bypassing replacement confirmation', async () => {
    const { pilots } = JSON.parse(await readFile(new URL('../pilots.json', import.meta.url), 'utf8'));
    const browser = await chromium.launch();
    try {
        const page = await browser.newPage();
        await page.setViewportSize({ width: 360, height: 390 });
        await page.setContent(openPicker().html);
        await page.evaluate(() => {
            window.addEventListener('message', ({ data }) => {
                if (data?.pluginMessage?.type === 'rebuild') {
                    document.body.dataset.requested = JSON.stringify(data.pluginMessage);
                    const confirm = !data.pluginMessage.replace;
                    window.dispatchEvent(new MessageEvent('message', {
                        data: { pluginMessage: { type: 'status', text: confirm ? 'Confirm replacement' : 'Build failed', done: true, confirm } },
                    }));
                }
            });
        });
        const rebuild = page.getByRole('button', { name: 'Rebuild' });
        const replace = page.getByRole('button', { name: 'Replace this file' });
        const selectAll = page.getByRole('button', { name: 'Select all' });
        const clearAll = page.getByRole('button', { name: 'Clear all' });
        const choices = page.locator('input[name="component"]');
        const checkedIds = () => page.locator('input[name="component"]:checked')
            .evaluateAll((inputs) => inputs.map((input) => input.value));
        const ids = await choices.evaluateAll((inputs) => inputs.map((input) => input.value));
        const checkbox = (name) => page.getByRole('checkbox', { name, exact: true });
        const expand = (name) => page.getByRole('button', { name: `${name} components`, exact: true });
        const buttons = checkbox('Buttons');
        const inputs = checkbox('Inputs');
        const buttonsDisclosure = expand('Buttons');
        const buttonChoices = page.getByRole('group', { name: 'Buttons', exact: true }).getByRole('checkbox');
        assert.equal(await buttonsDisclosure.getAttribute('aria-expanded'), 'false');
        assert.equal(await checkbox('ChipList').isVisible(), false);
        assert.equal(await rebuild.isDisabled(), true);
        await buttons.check();
        await buttonsDisclosure.click();
        assert.equal(await buttonsDisclosure.getAttribute('aria-expanded'), 'true');
        const buttonIds = await buttonChoices.evaluateAll((members) => members.map((input) => input.value));
        assert.deepEqual(buttonIds, pilots.filter(({ route }) => route.startsWith('buttons/')).map(({ id }) => id));
        assert.deepEqual(await checkedIds(), buttonIds);
        assert.equal(await inputs.isChecked(), false);
        await checkbox('ChipList').uncheck();
        assert.equal(await buttons.evaluate((node) => node.indeterminate), true);
        assert.equal(await rebuild.isEnabled(), true);
        assert.ok(await rebuild.evaluate((node) => node.getBoundingClientRect().bottom <= window.innerHeight));
        await buttons.press('Space');
        assert.equal(await buttons.evaluate((node) => node.indeterminate), false);
        assert.deepEqual(await checkedIds(), buttonIds);
        await buttons.uncheck();
        await checkbox('ChipList').check();
        assert.deepEqual(await checkedIds(), [ 'chip-list' ]);
        await buttonsDisclosure.click();
        assert.equal(await checkbox('ChipList').isVisible(), false);
        assert.deepEqual(await checkedIds(), [ 'chip-list' ]);
        await expand('Inputs').click();
        await checkbox('CheckboxGroup').check();
        await checkbox('RadioGroup').check();
        assert.equal(await inputs.evaluate((node) => node.indeterminate), true);
        assert.deepEqual(await checkedIds(), [ 'chip-list', 'checkbox-group', 'radio-group' ]);
        await expand('Indicators').click();
        const indicators = page.getByRole('group', { name: 'Indicators', exact: true }).locator('label');
        assert.deepEqual(await indicators.allTextContents(), [ 'Badge', 'Loader', 'Notification', 'Skeleton' ]);
        await selectAll.click();
        assert.deepEqual(await checkedIds(), ids);
        await checkbox('Checkbox').uncheck();
        assert.equal(await inputs.evaluate((node) => node.indeterminate), true);
        assert.equal(await selectAll.isVisible(), true);
        await selectAll.click();
        await clearAll.click();
        assert.deepEqual(await checkedIds(), []);
        assert.equal(await buttons.isChecked(), false);
        assert.equal(await inputs.evaluate((node) => node.indeterminate), false);
        assert.equal(await rebuild.isDisabled(), true);
        assert.equal(await page.locator('body').getAttribute('data-requested'), null);
        const familyIds = [];
        for (const name of [ 'Date Inputs', 'Data Tools', 'Dropdowns', 'Inputs', 'Layout', 'Charts' ]) {
            const members = page.locator(`[role="group"][aria-label="${name}"] input[name="component"]`);
            familyIds.push(...await members.evaluateAll((options) => options.map((input) => input.value)));
            await checkbox(name).check();
        }
        await rebuild.click({ timeout: 5000 });
        await replace.waitFor({ timeout: 5000 });
        assert.deepEqual(JSON.parse(await page.locator('body').getAttribute('data-requested')), {
            type: 'rebuild',
            ids: familyIds,
            replace: false,
        });
        await selectAll.click();
        await rebuild.click({ timeout: 5000 });
        await replace.click({ timeout: 5000 });
        await page.getByText('Build failed').waitFor({ timeout: 5000 });
        assert.deepEqual(JSON.parse(await page.locator('body').getAttribute('data-requested')), {
            type: 'rebuild', ids, replace: true,
        });
        assert.equal(await rebuild.isEnabled(), true);
    } finally {
        await browser.close();
    }
});

const popup = { type: 'rebuild', ids: [ 'popup' ] };

test('a failed snapshot leaves a managed scratch file intact', async () => {
    let removed = false;
    const children = [ { remove() { removed = true; } } ];
    const { select, messages, writes } = openPicker({ children, managed: true, prepare: async () => { throw new Error('offline'); } });
    await select(popup);
    assert.deepEqual(writes, []);
    assert.equal(removed, false);
    assert.match(messages.at(-1).text, /Cannot reach AutoKit/);
});

test('an existing file is marked and cleared only after a matching confirmed snapshot', async () => {
    const removed = [];
    const asset = (name) => ({ remove: () => removed.push(name) });
    let requests = 0;
    const { select, messages, writes, data } = openPicker({
        children: [ asset('layer') ],
        otherPages: [ { id: 'other', ...asset('other page'), children: [], loadAsync: async () => {} } ],
        collections: [ asset('variables') ],
        effects: [ asset('effect style') ],
        prepare: async () => {
            requests++;
            assert.deepEqual(removed, []);
            assert.equal(data.size, 0);
            return kitResponse('captured', 'New library');
        },
    });
    await select({ ...popup, replace: true });
    assert.equal(messages.at(-1).confirm, true);
    await select({ type: 'rebuild', ids: [ 'popup', 'icons' ], replace: true });
    assert.equal(messages.at(-1).confirm, true);
    assert.equal(requests, 0);
    assert.deepEqual(removed, []);
    await select(popup);
    await select({ ...popup, replace: true });
    assert.equal(requests, 1);
    assert.deepEqual(removed, [ 'layer', 'other page', 'effect style', 'variables' ]);
    assert.equal(data.get('managed-scratch-file'), '1');
    assert.deepEqual(writes, [ 'New library' ]);
});

test('managed files rebuild without another confirmation, but reject a mismatched snapshot', async () => {
    const removed = [];
    let response = kitResponse('captured', 'Wrong library', [ 'icons/icon' ]);
    const { select, writes, messages } = openPicker({
        children: [ { remove: () => removed.push('layer') } ],
        managed: true,
        prepare: async () => response,
    });
    await select(popup);
    assert.match(messages.at(-1).text, /did not return a valid snapshot/);
    assert.deepEqual(removed, []);
    response = kitResponse('captured', 'New library');
    await select(popup);
    assert.deepEqual(removed, [ 'layer' ]);
    assert.deepEqual(writes, [ 'New library' ]);
    assert.ok(messages.every(({ confirm }) => !confirm));
});

test('the picker does not write if the file stops being blank while the snapshot builds', async () => {
    const children = [];
    const { select, messages, writes } = openPicker({
        children,
        prepare: async () => {
            children.push({});
            return kitResponse('captured', 'Popup');
        },
    });
    await select(popup);
    assert.deepEqual(writes, []);
    assert.match(messages.at(-1).text, /no longer blank/);
});
