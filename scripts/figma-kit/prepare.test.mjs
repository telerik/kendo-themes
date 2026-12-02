import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setTimeout } from 'node:timers/promises';
import { chromium } from 'playwright';
import { waitForLayout } from './prepare.mjs';

const stage = '<div class="figma-stage"><main class="layout-page"></main></div>';

test('capture waits for Inter registered by a late stylesheet', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(stage);
    await Promise.all([
        waitForLayout(page),
        setTimeout(500).then(() => page.addStyleTag({
            content: '@font-face { font-family: Inter; src: local(Arial), local("Liberation Sans"), local("DejaVu Sans"); }',
        })),
    ]);
    assert.equal(await page.evaluate(() => Array.from(document.fonts).find(({ family }) => family === 'Inter')?.status), 'loaded');
});

test('capture rejects an Inter download failure instead of measuring fallback text', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`${stage}<style>
        @font-face { font-family: Inter; src: url(data:font/woff2;base64,AAAA); }
    </style>`);
    await assert.rejects(waitForLayout(page), /did not load Inter Regular/);
});
