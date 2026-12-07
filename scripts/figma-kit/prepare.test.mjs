import assert from 'node:assert/strict';
import { test } from 'node:test';
import { setTimeout } from 'node:timers/promises';
import { chromium } from 'playwright';
import { indexSets, sharePresentationSets, waitForLayout } from './prepare.mjs';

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

test('the full icon gallery owns shared masters and the curated gallery retains its placed examples', () => {
    const subset = { id: 'icons', route: 'icons/icon' };
    const library = { id: 'icon-library', route: 'icons/icon-library', supersedes: 'icons' };
    const variants = [ 'Outline', 'Solid', 'Duotone' ].map((style, i) => ({
        variant: [[ 'Style', style ]],
        node: { type: 'SVG', svg: `<svg><path d="M${i} 0H4"/></svg>`, width: 16, height: 16 },
    }));
    const extract = (items) => ({ componentSets: [ { name: 'star', variants: items } ] });
    const clip = { type: 'SET', name: 'star', x: 15, y: 30, width: 70, height: 48, variants: [
        { variant: variants[0].variant, x: 16, y: 16 },
        { variant: variants[1].variant, x: 42, y: 16 },
    ] };
    const results = [ [ subset, extract(variants.slice(0, 2)) ], [ library, extract(variants) ] ];
    for (const extractions of [ results, [ ...results ].reverse() ]) {
        const index = indexSets(extractions);
        assert.equal(index.get('star').source, library);
        assert.equal(index.get('star').set.variants.length, 3);
        const curated = sharePresentationSets(clip, subset, index);
        assert.equal(curated.type, 'FRAME');
        assert.deepEqual([ curated.x, curated.y, curated.width, curated.height ], [ 15, 30, 70, 48 ]);
        assert.deepEqual(curated.children.map(({ type, set, variant, x, y }) => [ type, set, variant[0][1], x, y ]), [
            [ 'INSTANCE', 'star', 'Outline', 16, 16 ],
            [ 'INSTANCE', 'star', 'Solid', 42, 16 ],
        ]);
        assert.equal(sharePresentationSets(clip, library, index), clip);
    }

    assert.throws(() => indexSets([ results[0], [ { ...library, supersedes: undefined }, results[1][1] ] ]), /Duplicate component set/);
    assert.throws(() => indexSets([ results[0], [ library, extract(variants.slice(1)) ] ]), /incompatible variant "Style=Outline"/);
});
