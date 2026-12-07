import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { reportFilename } from './dev-server.mjs';

test('large selections have distinct report filenames within the filesystem limit', async () => {
    const { pilots } = JSON.parse(await readFile(new URL('./pilots.json', import.meta.url), 'utf8'));
    const ids = pilots.map(({ id }) => id);
    const fullSelection = reportFilename(ids);
    assert.ok(Buffer.byteLength(fullSelection) <= 255);
    assert.notEqual(fullSelection, reportFilename(ids.slice(0, -1)));
    assert.equal(reportFilename([ 'progressbar', 'chunk-progressbar' ]), 'progressbar-chunk-progressbar.md');
});
