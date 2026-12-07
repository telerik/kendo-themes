import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { chromium } from 'playwright';
import { bindLibrary } from './bind.mjs';
import { compose, wrapStandaloneOutlines } from './compose.mjs';
import { collectDeclared, resolveDeclared } from './declared.mjs';
import { pageScript } from './workarounds.mjs';

test('a translated and rotated callout and chevron retain their measured geometry', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .panel::before {
                content: ""; position: absolute; top: 0; left: 50%; width: 20px; height: 20px;
                background: red; transform: translate(-50%, -50%) rotate(45deg);
            }
        </style>
        <div class="panel" data-figma-component="Card" style="position:relative;width:120px;height:80px">
            <div data-figma-name="Chevron" style="position:absolute;left:77px;top:15px;width:26px;height:26px;
                 transform:rotate(90deg);transform-origin:5px 13px;transition:transform 1s">
                <svg style="position:absolute;left:3px;top:5px" width="20" height="16" viewBox="0 0 20 16">
                    <path d="M7 3L13 8L7 13" fill="none" stroke="black"/>
                </svg>
            </div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const { card, restored } = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        const { componentSets: [ { variants: [ { node } ] } ] } = window.__fk.extract({}, { measured: true });
        const chevron = document.querySelector('[data-figma-name="Chevron"]');
        return { card: node, restored: [ chevron.style.transform, chevron.style.transitionProperty ] };
    });
    const [ pointer, chevron ] = card.children;
    assert.deepEqual([ pointer.x, pointer.y, pointer.width, pointer.height ], [ 50, -10, 20, 20 ]);
    assert.deepEqual(pointer.rotation.map((row) => row.map((value) => Number(value.toFixed(2)))), [ [ 0.71, -0.71, 10 ], [ 0.71, 0.71, -4.14 ] ]);
    assert.deepEqual(chevron.rotation, [ [ 0, -1, 18 ], [ 1, 0, 8 ] ]);
    const [ icon ] = chevron.children;
    assert.deepEqual([ icon.x, icon.y, icon.width, icon.height ], [ 3, 5, 20, 16 ]);
    assert.deepEqual(restored, [ 'rotate(90deg)', 'transform' ]);
});

test('editable preformatted text keeps its authored monospace fallback stack and whitespace', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Tool response">
            <pre><code style="font-family:SFMono-Regular, Menlo, 'Liberation Mono', monospace">a  b
1  2</code></pre>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const text = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children[0].children[0];
    });
    assert.deepEqual(text.font.monospaceFallbacks, [ 'SFMono-Regular', 'Menlo', 'Liberation Mono' ]);
    assert.equal(text.characters, 'a  b\n1  2');
    assert.deepEqual(text.sizing, { horizontal: 'HUG', vertical: 'HUG' });
});

test('light text uses the browser webfont face without binding a conflicting lighter weight', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            @font-face { font-family: KitStatic; src: local(Arial); font-weight: 400; }
            @font-face { font-family: KitVariable; src: local(Arial); font-weight: 100 900; }
            :root { --test-font-weight: 100; }
            span { font-weight: var(--test-font-weight); }
        </style>
        <div data-figma-component="Labels">
            <span style="font-family:KitStatic">Fallback</span>
            <span style="font-family:KitVariable">Declared Thin</span>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const [ fallback, thin ] = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles, { measured: true }).componentSets[0].variants[0].node.children;
    }, declared);
    assert.equal(fallback.font.style, 'Regular');
    assert.equal(fallback.fontVars.fontWeight.token, null);
    assert.equal(thin.font.style, 'Thin');
    assert.equal(thin.fontVars.fontWeight.token, '--test-font-weight');
});

test('static segmented controls retain their authored thumb geometry', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Orientation">
            <div class="k-segmented-control" data-figma-static-thumb style="position:relative">
                <div class="k-segmented-control-thumb" style="position:absolute;width:0;height:20px"></div>
                <button class="k-segmented-control-button k-selected">Portrait</button>
            </div>
            <div class="k-segmented-control" style="position:relative">
                <div class="k-segmented-control-thumb" style="position:absolute;width:0;height:20px"></div>
                <button class="k-segmented-control-button k-selected">Portrait</button>
            </div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const [ authored, polyfilled ] = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children;
    });
    assert.equal(authored.children.some(({ name }) => name === 'segmented-control-thumb'), false);
    assert.ok(polyfilled.children.find(({ name }) => name === 'segmented-control-thumb').width > 0);
});

test('empty flex spacers keep a zero cross-axis size in Figma', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Toolbar" style="display:flex;align-items:center;width:300px">
            <span style="width:24px;height:24px"></span>
            <span style="display:flex;flex:1"></span>
            <span style="width:24px;height:24px"></span>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const toolbar = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles).componentSets[0].variants[0].node;
    }, declared);
    const spacer = toolbar.children[1];
    assert.equal(spacer.height, 0);
    assert.deepEqual(spacer.sizing, { horizontal: 'FILL', vertical: 'FIXED' });
});

test('one slot around a flex bar preserves its growing spacer and trailing content', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="AppBar" data-figma-slot-inside="AppBar Slot"
             style="display:flex;flex-wrap:wrap;align-items:center;width:320px;padding:8px;gap:12px">
            <div style="width:60px;height:24px">Heading</div>
            <span data-figma-name="Spacer" style="flex:1"></span>
            <div style="width:80px;height:24px">Actions</div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const { before, after, componentSets } = await page.evaluate((styles) => {
        const bar = document.querySelector('[data-figma-component]');
        const children = [...bar.children];
        const bounds = () => children.map((child) => {
            const { x, y, width, height } = child.getBoundingClientRect();
            return [ x, y, width, height ];
        });
        const before = bounds();
        window.__fk.normalize(styles);
        return { before, after: bounds(), componentSets: window.__fk.extract(styles).componentSets };
    }, declared);
    assert.deepEqual(after, before);
    const { componentSets: [ appbar ] } = compose(componentSets.map((set) => ({ template: { page: 'AppBar' }, set })));
    const [ variant ] = appbar.variants;
    assert.deepEqual(variant.bindings, [ { name: 'AppBar Slot', field: 'slotContentId', path: [ 0 ] } ]);
    const [ slot ] = variant.node.children;
    assert.equal(slot.sizing.horizontal, 'FILL');
    assert.equal(slot.children[1].sizing.horizontal, 'FILL');
});

test('composition rejects slots nested in another slot but allows separate content regions', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Popover" data-figma-variant="Callout=Top">
            <div data-figma-slot="Popover Slot">
                <div data-figma-slot="Body Slot"><span>Content</span></div>
                <div data-figma-slot="Footer Slot"><button>Cancel</button></div>
            </div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const entries = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}).componentSets.map((set) => ({ set, template: {} }));
    });
    assert.throws(() => compose(entries), /Popover \[Callout=Top\]: slot "Body Slot" cannot be nested inside slot "Popover Slot"/);

    entries[0].set.variants[0].node.children[0].slotProperty = null;
    const { componentSets: [ popover ] } = compose(entries);
    assert.deepEqual(popover.variants[0].bindings, [
        { name: 'Body Slot', field: 'slotContentId', path: [ 0, 0 ] },
        { name: 'Footer Slot', field: 'slotContentId', path: [ 0, 1 ] },
    ]);
});

test('composition rejects a native set whose variants declare different axes', () => {
    const node = { type: 'FRAME', name: 'Wizard', children: [] };
    const step = { variant: [ [ 'Step', '1' ] ], node };
    const position = { variant: [ [ 'Content Position', 'Bottom' ] ], node };
    const entry = (name, ...variants) => ({ template: {}, set: { name, variants } });
    assert.throws(() => compose([ entry('Wizard', step, position) ]),
        /Wizard \[Content Position=Bottom\]: variant axes \[Content Position\] must match \[Step\]/);
    const result = compose([ entry('Wizard / Steps', step), entry('Wizard', position) ]);
    assert.deepEqual(result.componentSets.map(({ name }) => name), [ 'Wizard / Steps', 'Wizard' ]);
});

test('component text preserves the CSS underline on an attribution link', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Map">
            <a href="#">Map attribution</a><a href="#" style="text-decoration:none">Plain link</a>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const [ attribution, plain ] = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children;
    });
    assert.equal(attribution.characters, 'Map attribution');
    assert.equal(attribution.textDecoration, 'UNDERLINE');
    assert.equal(plain.textDecoration, 'NONE');
});

test('a zero-width pseudo line marker preserves the measured value text', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .value { display:block; white-space:nowrap; overflow:hidden; line-height:24px; }
            .value::before { content:""; display:inline-block; width:0; height:1lh; vertical-align:top; }
            .painted::before { border-left:1px solid red; }
        </style>
        <div data-figma-component="Dropdown">
            <span class="value" data-figma-name="Value">Dropdown List</span>
            <span class="value painted" data-figma-name="Painted">Other</span>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const { children: [ value, painted ] } = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node;
    });
    assert.equal(value.clip, true);
    assert.equal(value.height, 24);
    assert.deepEqual(value.children.map(({ type, characters }) => [ type, characters ]), [ [ 'TEXT', 'Dropdown List' ] ]);
    assert.equal(painted.children[0].name, 'before');
    assert.equal(painted.children[0].strokes.weights.left.value, 1);
    assert.equal(painted.children[1].characters, 'Other');
});

test('a fitting nowrap label hugs its text, while a clipped label retains an ellipsis', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Labels">
            <label style="display:block;width:max-content;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Start</label>
            <label style="display:block;width:28px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">A long label</label>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const [ fitted, clipped ] = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children;
    });
    assert.equal(fitted.clip, false);
    assert.equal(fitted.children[0].sizing.horizontal, 'HUG');
    assert.equal(clipped.clip, true);
    assert.equal(clipped.children[0].textTruncation, 'ENDING');
    assert.equal(clipped.children[0].width, 28);
});

test('a clipped cell applies its ellipsis to editable inline text after the icon', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <table data-figma-component="Cells" style="table-layout:fixed;width:120px;border-spacing:0">
            <tr><td style="padding:0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
                <svg width="20" height="16" viewBox="0 0 20 16"></svg><span data-figma-name="Label">Long header that cannot fit</span>
            </td></tr>
            <tr><td style="padding:0 10px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">
                <span data-figma-name="Label">Short header</span>
            </td></tr>
        </table>`);
    await page.addScriptTag({ content: pageScript() });
    const [ clipped, fitted ] = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        const rows = window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children[0].children;
        return rows.map(({ children: [ cell ] }) => cell.children.find(({ name }) => name === 'Label'));
    });
    assert.equal(clipped.characters, 'Long header that cannot fit');
    assert.equal(clipped.x, 30);
    assert.equal(clipped.width, 80);
    assert.equal(clipped.textTruncation, 'ENDING');
    assert.equal(fitted.sizing.horizontal, 'HUG');
    assert.equal(fitted.textTruncation, 'DISABLED');
});

test('fitted SVGs serialize their fitted viewport without distorting vectors', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Icons" style="display:flex">
            <svg width="24" height="16" viewBox="0 0 24 24"><path d="M0 0H24V24H0Z"/></svg>
            <svg width="24" height="16" viewBox="0 0 24 24" preserveAspectRatio="none"><path d="M0 0H24V24H0Z"/></svg>
            <svg width="16" height="16" viewBox="0 0 32 32"><path d="M8 16L16 24L24 16" stroke="black" stroke-width="1.5" fill="none"/></svg>
            <svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 8L8 12L12 8" stroke="black" stroke-width="1.5" fill="none"/></svg>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const icons = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}).componentSets[0].variants[0].node.children;
    });
    assert.deepEqual([ icons[0].width, icons[0].height ], [ 16, 16 ]);
    assert.match(icons[0].svg, /width="16" height="16"/);
    assert.deepEqual([ icons[1].width, icons[1].height ], [ 24, 16 ]);
    assert.match(icons[1].svg, /width="24" height="16"/);
    assert.match(icons[2].svg, /stroke-width="1.5"/);
    assert.equal(icons[2].svgStrokeWidth, undefined);
    assert.equal(icons[3].svgStrokeWidth.value, 1.5);
});

test('margin wrappers retain dimensions from direct-child rules', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .nav { display: flex; padding: 10px; }
            .nav > .dot { width: 10px; height: 10px; margin: 0 5px; background: red; flex: 0 0 auto; }
        </style>
        <div class="nav" data-figma-component="Pager"><span class="dot"></span><span class="dot"></span></div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const pager = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles, { measured: true }).componentSets[0].variants[0].node;
    }, declared);
    assert.equal(pager.children.length, 2);
    for (const margin of pager.children) {
        assert.equal(margin.name, 'Margin');
        assert.deepEqual([ margin.children[0].width, margin.children[0].height ], [ 10, 10 ]);
    }
});

test('measured specimens can preserve native popup anchors without changing default popup flow', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .specimen { position:relative; width:100px }
            .trigger { height:24px }
            .k-animation-container { position:absolute; top:24px; left:7px; width:60px; height:40px }
            .k-animation-container .k-animation-container { top:0; left:100%; width:50px }
        </style>
        <div class="specimen" data-figma-component="Anchored" data-figma-preserve-popup-position>
            <div class="trigger">Trigger</div>
            <div class="k-animation-container" data-figma-name="Popup">
                <div class="k-animation-container" data-figma-name="Submenu"></div>
            </div>
        </div>
        <div class="specimen" data-figma-component="Flowed">
            <div class="trigger">Trigger</div>
            <div class="k-animation-container"></div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const { position, flowedPosition, componentSets } = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        const [ anchored, , flowed ] = document.querySelectorAll('.k-animation-container');
        return {
            position: getComputedStyle(anchored).position,
            flowedPosition: getComputedStyle(flowed).position,
            ...window.__fk.extract({}, { measured: true }),
        };
    });
    const { node } = componentSets.find(({ name }) => name === 'Anchored').variants[0];
    const popup = node.children.find(({ name }) => name === 'Popup');
    assert.equal(position, 'absolute');
    assert.equal(flowedPosition, 'relative');
    assert.equal(node.height, 24);
    assert.deepEqual([ popup.x, popup.y, popup.width, popup.height ], [ 7, 24, 60, 40 ]);
    const [ submenu ] = popup.children;
    assert.deepEqual([ submenu.x, submenu.y, submenu.width, submenu.height, submenu.absolute ], [ 60, 0, 50, 40, true ]);
});

test('a set can stay above its retained painted context hosts', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <main class="layout-page">
            <div data-figma-set="Arrows" data-figma-set-on-top="">
                <div data-figma-name="Contrast" style="position:relative;width:64px;height:64px;background:gray">
                    <div data-figma-component="Arrows" data-figma-variant="Direction=Left"
                        style="position:absolute;width:24px;height:24px;background:white"></div>
                </div>
            </div>
        </main>`);
    await page.addScriptTag({ content: pageScript() });
    const { presentation } = await page.evaluate(() => {
        window.__fk.prepare({ presentation: '.layout-page' });
        window.__fk.normalize({});
        return window.__fk.extract({});
    });
    const [ context, set ] = presentation.children[0].children;
    assert.equal(context.name, 'Contrast');
    assert.equal(context.fills.length, 1);
    assert.equal(set.type, 'SET');
    assert.equal(set.name, 'Arrows');
});

test('measured siblings retain CSS z-index above later pseudo-elements', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .column { position: relative; width: 64px; height: 100px; }
            .column::before, .column::after { content: ""; position: absolute; width: 64px; height: 50px; background: pink; }
            .column::after { bottom: 0; }
            .values { position: relative; z-index: 1; }
        </style>
        <div data-figma-component="Picker"><div class="column"><div data-figma-name="values" class="values">01</div></div></div>`);
    await page.addScriptTag({ content: pageScript() });
    const column = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children[0];
    });
    assert.deepEqual(column.children.map((child) => child.name), [ 'before', 'after', 'values' ]);
});

test('a clipped wheel column paints its focus tint below the highlight and its values above it', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .wheel { display:flex; position:relative; width:160px; height:120px; overflow:hidden }
            .highlight { position:absolute; inset:50px 0 auto; height:20px; z-index:1; background:white }
            .column { position:relative; overflow:hidden; width:64px; height:120px }
            .column::before { content:""; position:absolute; inset:0; background:pink }
            .values { position:relative; z-index:1; overflow:hidden; margin-top:20px; height:100px }
            .values::before, .values::after {
                content:""; position:absolute; z-index:1; left:-50%; width:200%; height:0;
                box-shadow:0 0 24px 12px white;
            }
            .values::before { top:0 }
            .values::after { bottom:0 }
        </style>
        <div class="wheel" data-figma-component="Wheel">
            <div class="highlight" data-figma-name="Highlight"></div>
            <div class="column" data-figma-name="Column">
                <div class="values" data-figma-name="Values"><p>00</p></div>
            </div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const wheel = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node;
    });
    const [ column, highlight, values ] = wheel.children;
    assert.deepEqual(wheel.children.map(({ name }) => name), [ 'Column', 'Highlight', 'Values' ]);
    assert.deepEqual(column.children.map(({ name }) => name), [ 'before' ]);
    assert.equal(highlight.y, 50);
    assert.deepEqual([ values.x, values.y, values.width, values.height, values.clip ], [ 0, 20, 64, 100, true ]);
    const [ top, bottom ] = values.children.slice(-2);
    assert.deepEqual([ top.y, bottom.y, top.height, bottom.height ], [ 0, 52, 48, 48 ]);
    for (const fade of [ top, bottom ]) {
        assert.equal(fade.effects.length, 0);
        assert.equal(fade.fills[0].type, 'GRADIENT_LINEAR');
    }
    assert.ok(top.fills[0].stops[0].value.a > 0.8 && top.fills[0].stops.at(-1).value.a < 0.01);
    assert.deepEqual(top.fills[0].stops, [ ...bottom.fills[0].stops ].reverse());
});

test('a loader label reordered by CSS is first in native auto layout without moving its DOM node', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div style="display:inline-flex; gap:4px" data-figma-component="Loading Panel">
            <span data-figma-name="Spinner" style="width:12px;height:12px;background:blue"></span>
            <span data-figma-name="Label" style="order:-1">Loading</span>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const { names, first } = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        const { node } = window.__fk.extract({}).componentSets[0].variants[0];
        return {
            names: node.children.map(({ name }) => name),
            first: document.querySelector('[data-figma-component]').firstElementChild.getAttribute('data-figma-name'),
        };
    });
    assert.deepEqual(names, [ 'Label', 'Spinner' ]);
    assert.equal(first, 'Spinner');
});

test('digits in a minimum-width input instance keep the master text width', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .field { display:flex; min-width:38px; overflow:hidden; box-sizing:border-box; border:1px solid grey }
            .field input {
                flex:1; width:100%; min-width:0; padding:6px 0; border:0;
                text-align:center; text-overflow:ellipsis; overflow:hidden; line-height:24px;
            }
        </style>
        <div style="display:flex;width:min-content">
            <span class="field" data-figma-component="Digit"><input value="1"></span>
        </div>
        <div style="display:flex;width:min-content" data-figma-component="Code">
            <span class="field" data-figma-instance="Digit"><input value="3"></span>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const { componentSets } = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles);
    }, declared);
    const kit = compose(componentSets.map((set) => ({ template: { page: 'OTP' }, set })));
    const field = kit.componentSets.find(({ name }) => name === 'Digit').variants[0].node;
    const [ input ] = field.children;
    assert.deepEqual([ field.width, input.width, input.sizing.horizontal, input.children[0].textAlign ], [ 38, 36, 'FILL', 'CENTER' ]);
    const [ instance ] = kit.componentSets.find(({ name }) => name === 'Code').variants[0].node.children;
    assert.equal(instance.sizing.horizontal, 'FIXED');
    assert.ok(instance.overrides.every(({ props }) => props.sizing?.horizontal !== 'HUG'));
    assert.equal(instance.overrides.find(({ props }) => props.characters).props.characters, '3');
});

test('centered text keeps the center of a measured calendar cell when its label changes', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Cell" style="width:72px;height:72px;box-sizing:border-box;padding:4px;
            display:flex;align-items:center;justify-content:center;text-align:center;overflow:hidden;line-height:24px">January</div>`);
    await page.addScriptTag({ content: pageScript() });
    const [ label ] = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children;
    });
    assert.deepEqual([ label.x, label.y, label.width, label.lineHeight ], [ 4, 24, 64, 24 ]);
    assert.equal(label.textAlign, 'CENTER');
    assert.equal(label.sizing.horizontal, 'FIXED');
});

test('shadow dividers and rounded collapsed cells retain their visible effects', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Divider" style="width:100px;box-shadow:inset 0 1px grey"><span>Group</span></div>
        <table style="border-collapse:collapse"><tbody><tr>
            <td data-figma-component="Collapsed" style="width:40px;height:40px;background:blue;box-shadow:0 0 4px black"></td>
        </tr></tbody></table>
        <table style="border-collapse:collapse"><tbody><tr>
            <td data-figma-component="Rounded" style="width:40px;height:40px;overflow:hidden;border-radius:20px;
                background:blue;box-shadow:0 1px 3px 1px black,inset 0 0 0 1px white"></td>
        </tr></tbody></table>
        <table><tbody><tr>
            <td data-figma-component="Separate" style="width:40px;height:40px;background:blue;box-shadow:0 0 4px black"></td>
        </tr></tbody></table>`);
    await page.addScriptTag({ content: pageScript() });
    const sets = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets;
    });
    const [ divider, collapsed, rounded, separate ] = sets.map(({ variants }) => variants[0].node);
    const [ line, caption ] = divider.children;
    assert.deepEqual([ line.type, line.y, line.width, line.height, caption.characters ], [ 'SVG', 0, 100, 1, 'Group' ]);
    assert.equal(divider.effects.length, 0);
    assert.equal(collapsed.fills.length, 1);
    assert.equal(collapsed.effects.length, 0);
    assert.equal(rounded.clip, true);
    assert.deepEqual(rounded.radius, {});
    assert.equal(rounded.effects.length, 0);
    const [ cell ] = rounded.children;
    assert.deepEqual([ cell.x, cell.y, cell.width, cell.height ], [ 0, 0, rounded.width, rounded.height ]);
    assert.equal(cell.radius.topLeft.value, 20);
    assert.equal(cell.fills.length, 1);
    assert.deepEqual(cell.effects.map(({ type }) => type), [ 'DROP_SHADOW', 'INNER_SHADOW' ]);
    assert.equal(separate.effects[0].type, 'DROP_SHADOW');
});

test('long single-line input text hugs its natural width inside the clipped control', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Input">
            <input style="width: 100px; padding: 8px; overflow: hidden; font: 16px Arial"
                value="01 Days : 01 Hours : 05 Mins">
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const input = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children[0];
    });
    assert.equal(input.clip, true);
    assert.equal(input.children[0].characters, '01 Days : 01 Hours : 05 Mins');
    assert.deepEqual(input.children[0].sizing, { horizontal: 'HUG', vertical: 'HUG' });
});

test('single-line inputs with ellipsis export editable single-line truncation', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Input" style="display:flex;width:100px">
            <input style="width:100%;padding:8px;overflow:hidden;text-overflow:ellipsis;font:16px Arial"
                value="Automatic Width">
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const input = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles).componentSets[0].variants[0].node.children[0];
    }, declared);
    assert.equal(input.clip, true);
    assert.equal(input.children[0].characters, 'Automatic Width');
    assert.equal(input.children[0].textTruncation, 'ENDING');
    assert.deepEqual(input.children[0].sizing, { horizontal: 'FILL', vertical: 'HUG' });
});

test('clipped text-only elements retain their clipping frame', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Panel">
            <div data-figma-name="Text Area" style="width: 100px; height: 30px; overflow: hidden">
                Long text that wraps over several lines and extends past the frame.
            </div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    for (const measured of [ false, true ]) {
        const area = await page.evaluate((measured) => {
            window.__fk.prepare({});
            window.__fk.normalize({});
            return window.__fk.extract({}, { measured }).componentSets[0].variants[0].node.children[0];
        }, measured);
        assert.equal(area.type, 'FRAME');
        assert.equal(area.clip, true);
        assert.equal(area.width, 100);
        assert.equal(area.height, 30);
        assert.equal(area.children[0].type, 'TEXT');
        assert.match(area.children[0].characters, /Long text/);
        assert.equal(area.children[0].sizing.horizontal, 'FIXED');
    }
});

test('text-only component parts keep editable text and instance overrides inside the master', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Tick Label" data-figma-component-part=".label">
            <span class="label" data-figma-text="Label">3</span>
        </div>
        <div data-figma-component="Slider">
            <span data-figma-instance="Tick Label" data-figma-instance-part=".label">
                <span class="label">8</span>
            </span>
            <span>Unrelated label</span>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const extracted = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets;
    });
    const { componentSets: [ label, slider ] } = compose(extracted.map((set) => ({ template: { page: 'Slider' }, set })));
    const [ master ] = label.variants;
    assert.equal(master.node.type, 'FRAME');
    assert.equal(master.node.children[0].type, 'TEXT');
    assert.equal(master.node.children[0].characters, '3');
    assert.deepEqual(master.bindings, [ { path: [ 0 ], field: 'characters', name: 'Label' } ]);
    const [ { children: [ tick, ordinary ] } ] = slider.variants.map(({ node }) => node);
    const [ instance ] = tick.children;
    assert.equal(instance.type, 'INSTANCE');
    assert.equal(instance.set, 'Tick Label');
    assert.deepEqual(instance.overrides.filter(({ props }) => 'characters' in props)
        .map(({ path, props }) => [ path, props.characters ]), [ [ [ 0 ], '8' ] ]);
    assert.equal(ordinary.type, 'TEXT');
});

test('SVG labels retain resolved typography and browser baseline positions', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>.labels { font: 500 16px Arial; } .centered { dominant-baseline: middle; }</style>
        <div data-figma-component="Plot">
            <svg class="labels" width="160" height="128" viewBox="0 0 160 128">
                <text x="8" y="12" dominant-baseline="hanging" fill="#222">Treemap</text>
                <text x="8" y="48" class="centered" style="font-size:14px;font-style:italic" transform="translate(2 3)">Funnel</text>
                <text x="8" y="84">Alphabetic</text>
                <text x="8" y="108" dominant-baseline="hanging"><tspan style="font-weight:700">Rich label</tspan></text>
            </svg>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const result = await page.evaluate(() => {
        const source = document.querySelector('svg');
        const glyphs = (element) => [ ...element.querySelectorAll('text') ].map((text) => {
            const { x, y, width, height } = text.getBBox();
            return [ x, y, width, height ];
        });
        window.__fk.prepare({});
        window.__fk.normalize({});
        const sourceTops = glyphs(source);
        const sourceStyles = [ ...source.querySelectorAll('text') ].map((text) => text.getAttribute('style'));
        const [{ svg, svgPaints }] = window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children;
        const sourceRestored = [ ...source.querySelectorAll('text') ].map((text) => text.getAttribute('style'));
        const output = document.importNode(new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement, true);
        document.body.append(output);
        return {
            before: sourceTops,
            after: glyphs(output),
            labels: [ ...output.querySelectorAll('text') ].map((text) => ({
                y: Number(text.getAttribute('y')),
                baseline: text.getAttribute('dominant-baseline'),
                font: [ 'font-family', 'font-size', 'font-weight', 'font-style' ].map((attr) => text.getAttribute(attr)),
                transform: text.getAttribute('transform'),
                text: text.textContent,
            })),
            richWeight: output.querySelector('tspan').getAttribute('font-weight'),
            nativeFont: svgPaints.find(({ marker }) => output.querySelector('text').getAttribute('fill')
                === `#${marker.toString(16).padStart(6, '0')}`)?.font,
            sourceRestored,
            sourceStyles,
        };
    });
    assert.deepEqual(result.sourceRestored, result.sourceStyles);
    assert.deepEqual(result.labels.map(({ baseline }) => baseline), [ 'alphabetic', 'alphabetic', null, 'hanging' ]);
    assert.notEqual(result.labels[0].y, 12);
    assert.notEqual(result.labels[1].y, 48);
    assert.equal(result.labels[2].y, 84);
    assert.equal(result.labels[3].y, 108);
    assert.deepEqual(result.labels[0].font, [ 'Arial', '16', '500', 'normal' ]);
    assert.deepEqual(result.labels[1].font, [ 'Arial', '14', '500', 'italic' ]);
    assert.equal(result.labels[1].transform, 'translate(2 3)');
    assert.equal(result.labels[1].text, 'Funnel');
    assert.equal(result.richWeight, '700');
    assert.deepEqual(result.nativeFont, { family: 'Arial', style: 'Medium', weight: 500 });
    result.before.forEach((rect, index) => {
        rect.forEach((value, coordinate) => assert.ok(Math.abs(value - result.after[index][coordinate]) < 0.02));
    });
});

test('multi-paint SVG specimens retain individual token colors and visible overflow', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>:root { --series-a: #5151ff; --series-b: #f05090; --surface: #fff; }</style>
        <div data-figma-component="Pie">
            <svg width="100" height="100" viewBox="0 0 100 100" style="overflow:visible">
                <path data-figma-fill="--series-a" fill="var(--series-a)" d="M50 50L50 0L100 50Z"/>
                <path data-figma-fill="--series-b" fill="var(--series-b)" d="M50 50L100 50L50 110Z"/>
                <path data-figma-fill="--surface" fill="var(--surface)" opacity=".3" d="M50 50L100 50L50 110Z"/>
                <path fill="rgba(1, 2, 3, 0.5)" fill-opacity=".4" d="M0 0L1 0L0 1Z"/>
                <text data-figma-fill="--series-a" fill="var(--series-a)"><tspan>1</tspan><tspan>0</tspan><tspan fill="var(--series-b)">5</tspan></text>
                <line x1="0" y1="0" x2="10" y2="10" stroke="var(--series-b)"/>
            </svg>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const node = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children[0];
    });
    assert.equal(node.type, 'SVG');
    assert.equal(node.svgClip, false);
    assert.equal(node.color, null);
    assert.deepEqual(node.svgPaints.map(({ marker, color }) => [ marker, color.token ]), [
        [ 1, '--series-a' ], [ 2, '--series-b' ], [ 3, '--surface' ], [ 4, null ],
        [ 5, '--series-a' ], [ 6, '--series-b' ], [ 7, '--series-b' ],
    ]);
    assert.ok(Math.abs(node.svgPaints[3].color.value.a - 0.5) < 0.003);
    assert.match(node.svg, /fill="#000001"/);
    assert.match(node.svg, /opacity="0?\.3"/);
    assert.equal(node.svgPaints[3].color.opacity, 0.4);
    assert.match(node.svg, /fill-opacity="1"/);
    assert.match(node.svg, /L50 110/);
    const spans = await page.evaluate((svg) => [ ...new DOMParser().parseFromString(svg, 'image/svg+xml').querySelectorAll('tspan') ]
        .map((span) => span.getAttribute('fill')), node.svg);
    assert.deepEqual(spans, [ '#000005', '#000005', '#000006' ]);
});

test('SVG paint opacity is included in token bindings without duplicating imported opacity', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>:root { --kendo-color-series-a: #5151ff; }</style>
        <div data-figma-component="Area"><svg width="30" height="30">
            <path data-figma-fill="--kendo-color-series-a" fill="var(--kendo-color-series-a)" fill-opacity=".3" d="M0 0L30 0L0 30Z"/>
            <path fill="none" stroke="rgba(20, 40, 60, .5)" stroke-opacity=".4" d="M0 0L30 30"/>
            <text fill="var(--kendo-color-series-a)"><tspan fill-opacity=".3">A</tspan><tspan fill-opacity=".8">B</tspan></text>
        </svg></div>`);
    await page.addScriptTag({ content: pageScript() });
    const result = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true });
    });
    const svg = result.componentSets[0].variants[0].node.children[0];
    assert.deepEqual(svg.svgPaints.map((entry) => entry.color.opacity), [ 0.3, 0.4, 0.3, 0.8 ]);
    assert.deepEqual(await page.evaluate((markup) => {
        const doc = new DOMParser().parseFromString(markup, 'image/svg+xml');
        return [ doc.querySelector('path').getAttribute('fill-opacity'),
            doc.querySelectorAll('path')[1].getAttribute('stroke-opacity'),
            ...[ ...doc.querySelectorAll('tspan') ].map((span) => span.getAttribute('fill-opacity')) ];
    }, svg.svg), [ '1', '1', '1', '1' ]);
    const library = {
        variables: [{ name: 'color/series-a', value: { r: 81 / 255, g: 81 / 255, b: 1, a: 1 }, scopes: [] }],
        effectStyles: [],
    };
    bindLibrary([ { result } ], library);
    assert.equal(svg.svgPaints[0].color.variable, 'color/_series-a-30');
    assert.equal(library.variables.find((variable) => variable.name === 'color/_series-a-30').value.a, 0.3);
    assert.equal(svg.svgPaints[1].color.token, null);
    assert.equal(svg.svgPaints[1].color.opacity, 0.4);
    assert.equal(svg.svgPaints[2].color.variable, 'color/_series-a-30');
    assert.equal(svg.svgPaints[3].color.variable, 'color/_series-a-80');
});

test('SVG paints with the same RGB but different alpha remain distinct', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Chart"><svg width="30" height="30">
            <line x1="0" y1="0" x2="30" y2="0" stroke="rgba(20, 40, 60, .08)"/>
            <text x="0" y="20" fill="rgb(20, 40, 60)">5</text>
        </svg></div>`);
    await page.addScriptTag({ content: pageScript() });
    const svg = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children[0];
    });
    assert.equal(svg.color, null);
    assert.equal(svg.svgPaints.length, 2);
    assert.ok(svg.svgPaints[0].color.value.a < 0.1);
    assert.equal(svg.svgPaints[1].color.value.a, 1);
});

test('single-color SVG strokes retain chart-scoped token aliases instead of inherited text color', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            :root { --kendo-color-on-app-surface: #202020; --kendo-color-series-b: #a040d0; }
            .chart { color: var(--kendo-color-on-app-surface); --kendo-chart-series-2: var(--kendo-color-series-b); }
            .override { --kendo-chart-series-2: red; }
            .literal-stroke { stroke: #202020; }
        </style>
        <div class="chart" data-figma-component="Series">
            <svg width="30" height="30"><polyline fill="none" stroke="var(--kendo-chart-series-2)" points="0,0 30,30"/></svg>
        </div>
        <div class="chart override" data-figma-component="Override">
            <svg width="30" height="30"><polyline fill="none" stroke="var(--kendo-chart-series-2)" points="0,0 30,30"/></svg>
        </div>
        <div class="chart" data-figma-component="Icon">
            <svg width="30" height="30"><path fill="none" stroke="currentColor" d="M0 0L30 30"/></svg>
        </div>
        <div class="chart" data-figma-component="Translucent Icon">
            <svg width="30" height="30"><path fill="none" stroke="currentColor" stroke-opacity=".3" d="M0 0L30 30"/></svg>
        </div>
        <div class="chart" data-figma-component="Literal">
            <svg width="30" height="30"><path class="literal-stroke" fill="none" d="M0 0L30 30"/></svg>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const sets = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles, { measured: true }).componentSets;
    }, declared);
    const svg = (name) => sets.find((set) => set.name === name).variants[0].node.children[0];
    assert.equal(svg('Series').color, null);
    assert.equal(svg('Series').svgPaints[0].color.token, '--kendo-color-series-b');
    assert.equal(svg('Override').svgPaints[0].color.token, '--kendo-chart-series-2');
    assert.equal(svg('Icon').svgPaints, undefined);
    assert.equal(svg('Icon').color.token, '--kendo-color-on-app-surface');
    assert.equal(svg('Translucent Icon').svgPaints[0].color.token, '--kendo-color-on-app-surface');
    assert.equal(svg('Translucent Icon').svgPaints[0].color.opacity, 0.3);
    assert.equal(svg('Literal').color, null);
    assert.equal(svg('Literal').svgPaints[0].color.token, null);
});

test('SVG aliases respect cascade and the element where inherited custom properties resolve', () => {
    const style = (...cssProperties) => ({ inlineStyle: { cssProperties } });
    const decl = (name, value, important = false) => ({ name, value, important });
    const resolved = resolveDeclared({
        ...style(decl('--alias', 'var(--kendo-color-series-c)')),
        inherited: [
            style(decl('stroke', 'var(--series)'), decl('--series', 'var(--alias)')),
            style(decl('--alias', 'var(--kendo-color-series-a)'),
                decl('--alias', 'var(--kendo-color-series-b)', true),
                decl('--alias', 'var(--kendo-color-series-c)')),
        ],
    });
    assert.equal(resolved.stroke.token, '--kendo-color-series-b');
    const unresolved = resolveDeclared({
        ...style(decl('stroke', 'var(--series)'), decl('--series', 'var(--kendo-color-series-b, red)')),
    });
    assert.equal(unresolved.stroke.token, '--series');
    const cyclic = resolveDeclared({
        ...style(decl('stroke', 'var(--series)'), decl('--series', 'var(--alias)'), decl('--alias', 'var(--series)')),
    });
    assert.equal(cyclic.stroke.token, '--series');
});

test('icons painted through a currentColor alias retain native instances with contextual color overrides', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            :root {
                --icon-color: currentColor;
                --kendo-color-on-surface: #202020;
                --kendo-color-on-primary: #fff;
                color: var(--kendo-color-on-surface);
            }
            .icon { fill: var(--icon-color); }
            .icon path[fill=none] { stroke: var(--icon-color); }
            .avatar { color: var(--kendo-color-on-primary); }
        </style>
        <svg class="icon" width="24" height="24" data-figma-component="User"><path fill="none" d="M1 1L20 20"/></svg>
        <div class="avatar" data-figma-component="Avatar">
            <svg class="icon" width="24" height="24" data-figma-instance="User"><path fill="none" d="M1 1L20 20"/></svg>
        </div>
        <svg class="icon" style="--icon-color: #202020" width="24" height="24" data-figma-component="Fixed color">
            <path fill="none" d="M1 1L20 20"/>
        </svg>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const sets = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles).componentSets;
    }, declared);
    const get = (name) => sets.find((set) => set.name === name).variants[0].node;
    assert.equal(get('User').svgPaints, undefined);
    assert.equal(get('User').color.token, '--kendo-color-on-surface');
    assert.ok(get('Fixed color').svgPaints.length > 0);
    const kit = compose(sets.map((set) => ({ template: { page: 'Icons' }, set })));
    const [ instance ] = kit.componentSets.find((set) => set.name === 'Avatar').variants[0].node.children;
    assert.equal(instance.set, 'User');
    assert.equal(instance.overrides.find(({ path }) => path.length === 0).props.color.token, '--kendo-color-on-primary');
});

test('hidden SVG foreign objects are omitted and hidden paint identities are optional', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Chart"><svg width="30" height="30">
            <path fill="red" d="M0 0L10 0L0 10Z"/>
            <path fill="blue" style="visibility:hidden" d="M0 0L20 0L0 20Z"/>
            <foreignObject width="10" height="10" style="display:none">
                <div xmlns="http://www.w3.org/1999/xhtml"><svg><path stroke="red" d="M0 0L1 1"/></svg></div>
            </foreignObject>
        </svg></div>`);
    await page.addScriptTag({ content: pageScript() });
    const svg = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children[0];
    });
    assert.equal(svg.svgPaints.length, 2);
    assert.equal(svg.svgPaints[0].optional, undefined);
    assert.equal(svg.svgPaints[1].optional, true);
    assert.match(svg.svg, /visibility="hidden"/);
    assert.doesNotMatch(svg.svg, /foreignObject/);
    await page.locator('foreignObject').evaluate((element) => { element.style.display = 'block'; });
    await assert.rejects(page.evaluate(() => window.__fk.extract({}, { measured: true })), /visible foreignObject/);
});

test('public specimens link to an authored base and explicitly supply hidden state layers', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .control { position: relative; width: 40px; height: 24px; }
            .indicator { position: absolute; width: 16px; height: 16px; }
        </style>
        <div class="control" data-figma-component="_Base Control" data-figma-variant="Size=Small">
            <span data-figma-name="Label">Base</span>
        </div>
        <div class="control" data-figma-component="Control" data-figma-variant="State=Normal"
            data-figma-instance="_Base Control" data-figma-instance-variant="Size=Small">
            <span data-figma-name="Label">Base</span>
        </div>
        <div class="control" data-figma-component="Control" data-figma-variant="State=Active"
            data-figma-instance="_Base Control" data-figma-instance-variant="Size=Small" data-figma-instance-add-state-layers>
            <span data-figma-name="Label">Active</span>
            <span class="indicator" data-figma-name="Indicator"></span>
        </div>
        <section data-figma-component="Group">
            <div class="control" style="display:flex;height:auto;padding:6px 0"
                data-figma-instance="Control" data-figma-instance-variant="State=Active">
                <span data-figma-name="Label">Active</span>
                <span class="indicator" data-figma-name="Indicator"></span>
            </div>
        </section>`);
    await page.addScriptTag({ content: pageScript() });
    const entries = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}).componentSets.map((set) => ({ set, template: {} }));
    });
    const { componentSets } = compose(entries);
    const [ base, control, group ] = componentSets;
    const baseLayers = base.variants[0].node.children;
    assert.equal(baseLayers[0].characters, 'Base');
    assert.equal(baseLayers[1].name, 'Indicator');
    assert.equal(baseLayers[1].visible, false);
    for (const { node } of control.variants) {
        const [ instance ] = node.children;
        assert.equal(instance.type, 'INSTANCE');
        assert.equal(instance.set, '_Base Control');
        assert.deepEqual(instance.variant, [ [ 'Size', 'Small' ] ]);
    }
    assert.deepEqual(control.variants[0].node.children[0].overrides, []);
    assert.deepEqual(control.variants[1].node.children[0].overrides, [
        { path: [ 0 ], props: { characters: 'Active' } },
        { path: [ 1 ], props: { visible: true } },
    ]);
    const [ row ] = group.variants[0].node.children;
    assert.equal(row.set, 'Control');
    assert.equal(row.sizing.vertical, 'FIXED');
    assert.ok(row.height > control.variants[1].node.height);

    const active = entries.find(({ set }) => set.name === 'Control').set.variants[1];
    delete active.addsInstanceLayers;
    assert.throws(() => compose(entries), /"Indicator#1".*doesn't exist in the component/);
});

test('visibility properties bind to component descendants, not the component root', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="Tabs" data-figma-variant="Position=Top">
            <span data-figma-bool="Show Pin Button">Pin</span>
        </div>
        <div data-figma-component="Tabs" data-figma-variant="Position=Left"
            data-figma-bool="Scrollable">
            <span data-figma-bool="Show Pin Button">Pin</span>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const entries = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}).componentSets.map((set) => ({ set, template: {} }));
    });
    assert.throws(() => compose(entries), /Tabs \[Position=Left\]: visibility property "Scrollable" must target a descendant/);

    entries[0].set.variants[1].node.boolProperty = null;
    const { componentSets: [ tabs ] } = compose(entries);
    assert.deepEqual(tabs.properties, [ { name: 'Show Pin Button', type: 'BOOLEAN', defaultValue: true } ]);
    for (const { bindings } of tabs.variants) {
        assert.deepEqual(bindings, [ { path: [ 0 ], field: 'visible', name: 'Show Pin Button' } ]);
    }
});

test('a measured specimen can override a native auto-layout instance without replacing its alignment', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>.button { display: flex; justify-content: center; align-items: center; gap: 4px; }</style>
        <div class="button" data-figma-component="Button"><span data-figma-name="Label">Button</span></div>
        <div data-figma-component="Checkpoint">
            <div class="button" data-figma-instance="Button"><span data-figma-name="Label">Start Over</span></div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    const entries = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        const [ button ] = window.__fk.extract({}).componentSets;
        const [ , checkpoint ] = window.__fk.extract({}, { measured: true }).componentSets;
        return [ button, checkpoint ].map((set) => ({ set, template: {} }));
    });
    const { componentSets: [ button, checkpoint ] } = compose(entries);
    assert.equal(button.variants[0].node.layout.primaryAlign, 'CENTER');
    const [ instance ] = checkpoint.variants[0].node.children;
    assert.equal(instance.type, 'INSTANCE');
    assert.ok(instance.overrides.every(({ props }) => !('layout' in props)));
    assert.ok(instance.overrides.some(({ props }) => props.characters === 'Start Over'));
});

test('nested overrides address the native base tree, including layers hidden by the public variant', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <div data-figma-component="_Base Chip">
            <svg data-figma-name="Leading Icon" width="16" height="16"><path d="M1 1L8 8" /></svg>
            <div data-figma-name="Content">
                <svg data-figma-name="Inline Icon" width="16" height="16"><path d="M1 1L8 8" /></svg>
                <span data-figma-name="Label">Chip</span>
            </div>
        </div>
        <div data-figma-component="Chip" data-figma-instance="_Base Chip">
            <div data-figma-name="Content"><span data-figma-name="Label">Chip</span></div>
        </div>
        <section data-figma-component="ChipList">
            <div data-figma-instance="Chip">
                <div data-figma-name="Content"><span data-figma-name="Label">Single Select</span></div>
            </div>
        </section>`);
    await page.addScriptTag({ content: pageScript() });
    const entries = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}).componentSets.map((set) => ({ set, template: {} }));
    });
    const { componentSets: [ base, chip, list ] } = compose(entries);
    const [ chipBase ] = chip.variants[0].node.children;
    assert.deepEqual(chipBase.overrides.filter(({ props }) => props.visible === false).map(({ path }) => path), [
        [ 0 ], [ 1, 0 ],
    ]);
    const [ instance ] = list.variants[0].node.children;
    const textOverrides = instance.overrides.filter(({ props }) => 'characters' in props);
    assert.deepEqual(textOverrides, [ { path: [ 0, 1, 1 ], props: { characters: 'Single Select' } } ]);
    const [ { node } ] = base.variants;
    const label = textOverrides[0].path.slice(1).reduce((parent, index) => parent.children[index], node);
    assert.equal(label.type, 'TEXT');
    assert.equal(label.name, 'Label');
});

test('a clipped base keeps its content clip while the focused variant owns the outside ring', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .chip { display: inline-flex; height: 24px; overflow: hidden; border-radius: 6px; }
            .focus { outline: 1px solid red; outline-offset: 1px; }
        </style>
        <div class="chip" data-figma-component="_Base Chip" style="width: 120px">
            <span data-figma-name="Label">Chip</span>
        </div>
        <div class="chip" data-figma-component="Chip" data-figma-variant="State=Normal"
            data-figma-instance="_Base Chip" style="width: 80px">
            <span data-figma-name="Label">Chip</span>
        </div>
        <div class="chip focus" data-figma-component="Chip" data-figma-variant="State=Focus"
            data-figma-instance="_Base Chip" data-figma-instance-add-state-layers style="width: 80px">
            <span data-figma-name="Label">Chip</span>
        </div>
        <section data-figma-component="ChipList">
            <div class="chip focus" data-figma-instance="Chip" data-figma-instance-variant="State=Focus" style="width: 80px">
                <span data-figma-name="Label">List item</span>
            </div>
        </section>`);
    await page.addScriptTag({ content: pageScript() });
    const entries = await page.evaluate(() => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        return window.__fk.extract({}).componentSets.map((set) => ({ set, template: {} }));
    });
    const { componentSets: sets } = compose(entries);
    const base = sets.find(({ name }) => name === '_Base Chip').variants[0].node;
    assert.equal(base.clip, true);
    assert.deepEqual(base.children.map(({ name }) => name), [ 'Label' ]);
    const [ normal, focus ] = sets.find(({ name }) => name === 'Chip').variants.map(({ node }) => node);
    assert.equal(normal.children.length, 1);
    assert.ok(!focus.clip);
    const [ content, ring ] = focus.children;
    assert.equal(content.set, '_Base Chip');
    assert.equal(ring.set, '_Focus Ring');
    assert.equal(ring.visible, true);
    assert.equal(ring.absolute, true);
    assert.equal(ring.constraints, 'STRETCH');
    assert.deepEqual([ ring.x, ring.y, ring.width, ring.height ], [ -2, -2, 84, 28 ]);
    const [ listItem ] = sets.find(({ name }) => name === 'ChipList').variants[0].node.children;
    assert.deepEqual(listItem.overrides, [ { path: [ 0, 0 ], props: { characters: 'List item' } } ]);
});

test('standalone clipped specimens keep outside rings visible and instance overrides aligned', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .panel { width: 200px; height: 60px; overflow: hidden; border: 1px solid black; border-radius: 12px; }
            .focus { outline: 1px solid red; outline-offset: 1px; }
            .inset { outline-offset: -2px; }
        </style>
        <div class="panel" data-figma-component="Panel" data-figma-variant="State=Normal">
            <span data-figma-name="Label">Panel</span>
        </div>
        <div class="panel focus" data-figma-component="Panel" data-figma-variant="State=Focus">
            <span data-figma-name="Label">Panel</span>
        </div>
        <div class="panel focus inset" data-figma-component="Panel" data-figma-variant="State=Inset">
            <span data-figma-name="Label">Panel</span>
        </div>
        <section data-figma-component="Group">
            <div class="panel focus" data-figma-instance="Panel" data-figma-instance-variant="State=Focus">
                <span data-figma-name="Label">Changed</span>
            </div>
        </section>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const entries = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles).componentSets.map((set) => ({ set, template: {} }));
    }, declared);
    const { componentSets: sets } = compose(entries);
    const [ normal, focus, inset ] = sets.find(({ name }) => name === 'Panel').variants.map(({ node }) => node);
    assert.equal(normal.clip, true);
    assert.equal(inset.clip, true);
    assert.equal(inset.children.at(-1).name, 'Focus Ring Inset');
    assert.equal(focus.clip, false);
    const [ content, ring ] = focus.children;
    assert.equal(content.clip, true);
    assert.equal(content.name, 'Content');
    assert.deepEqual([ content.x, content.y, content.width, content.height ], [ 0, 0, 202, 62 ]);
    assert.deepEqual(content.strokes, normal.strokes);
    assert.deepEqual(content.radius, normal.radius);
    assert.deepEqual(content.sizing, { horizontal: 'FILL', vertical: 'FILL' });
    assert.equal(ring.set, '_Focus Ring');
    assert.equal(ring.absolute, true);
    assert.equal(ring.constraints, 'STRETCH');
    assert.deepEqual([ ring.x, ring.y, ring.width, ring.height ], [ -2, -2, 206, 66 ]);
    const [ instance ] = sets.find(({ name }) => name === 'Group').variants[0].node.children;
    assert.deepEqual(instance.overrides, [ { path: [ 0, 0 ], props: { characters: 'Changed' } } ]);
});

test('reference boards preserve an outset outline without exposing clipped content', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <main class="layout-page" style="padding: 20px">
            <div style="width: 80px; height: 80px; overflow: hidden; border-radius: 40px;
                outline: 1px solid red; outline-offset: 1px">
                <div style="width: 100px; height: 100px; background: blue"></div>
            </div>
        </main>`);
    await page.addScriptTag({ content: pageScript() });
    const scene = await page.evaluate(() => {
        window.__fk.prepare({ presentation: '.layout-page' });
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true }).presentation;
    });
    const [ tile ] = wrapStandaloneOutlines(scene, true).children;
    assert.deepEqual([ tile.x, tile.y, tile.width, tile.height ], [ 20, 20, 80, 80 ]);
    assert.equal(tile.layout.mode, 'NONE');
    assert.equal(tile.clip, false);
    const [ content, ring ] = tile.children;
    assert.equal(content.clip, true);
    assert.equal(content.children[0].width, 100);
    assert.equal(ring.name, 'Focus Ring');
    assert.deepEqual([ ring.x, ring.y, ring.width, ring.height ], [ -2, -2, 84, 84 ]);
    assert.equal(ring.strokes.weights.top.value, 1);
});

test('opt-in hidden alternatives retain their own bounds without shifting visible layers', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <main class="layout-page">
            <div data-figma-component="Sample" style="display:flex;gap:8px">
                <div data-figma-name="Alternative" data-figma-hidden data-figma-preserve-hidden style="width:16px;height:16px"></div>
                <div data-figma-name="Omitted" data-figma-hidden style="width:16px;height:16px"></div>
                <div data-figma-name="Visible" style="width:24px;height:16px"></div>
            </div>
        </main>`);
    await page.addStyleTag({
        content: await readFile(new URL('../../../packages/html/figma/shared/layout.css', import.meta.url), 'utf8'),
    });
    await page.addScriptTag({ content: pageScript() });
    const { node, display } = await page.evaluate(() => {
        window.__fk.prepare({});
        const { componentSets } = window.__fk.extract({});
        const alternative = document.querySelector('[data-figma-preserve-hidden]');
        return { node: componentSets[0].variants[0].node, display: getComputedStyle(alternative).display };
    });
    assert.deepEqual(node.children.map(({ name, visible, x, width }) => ({ name, visible, x, width })), [
        { name: 'Alternative', visible: false, x: 0, width: 16 },
        { name: 'Visible', visible: true, x: 0, width: 24 },
    ]);
    assert.equal(display, 'none');
});

test('measured presentation retains editable headers, captions, and authored variant positions', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .set-title { display: flex; gap: 10px; }
            .set-title::before { content: ""; width: 12px; height: 12px; background: purple; }
        </style>
        <main class="layout-page">
            <header data-figma-page-header data-figma-name="_Base Figma Header" style="display:flex;gap:20px">
                <div data-figma-name="Illustration" style="width:60px;height:40px;background:blue"></div>
                <div>
                    <h1>Schedule</h1>
                    <a href="https://example.com/docs"><span>Documentation</span></a>
                    <a href="#" style="text-decoration:none"><span>Folder</span></a>
                    <p>Manage events in different views.</p>
                </div>
            </header>
            <div class="set-title" data-figma-preview-only>Schedule variants</div>
            <div data-figma-set="Schedule" style="display:grid;grid-template-columns:repeat(2, 100px);gap:30px;border:1px dashed purple">
                <div data-figma-name="Day example"><div class="layout-caption">Day view</div>
                    <div data-figma-unwrap style="padding:4px;background:gray">
                        <section data-figma-component="Schedule" data-figma-variant="View=Day"
                            style="display:flex;height:60px;align-items:center">
                            <div style="display:contents"><span>Tuesday</span></div>
                            <div style="margin-left:auto;width:30px;height:12px;overflow:auto"><div style="height:25px"></div></div>
                        </section>
                    </div>
                </div>
                <div data-figma-name="Week example"><div class="layout-caption">Week view</div>
                    <div data-figma-component="Schedule" data-figma-variant="View=Week" data-figma-component-part="section" style="display:contents">
                        <section>Week</section>
                    </div>
                    <div data-figma-name="Open popup" style="position:relative;left:20px;width:30px;height:20px"></div>
                </div>
            </div>
            <header data-figma-page-header><h2>Base components</h2></header>
            <div data-figma-name="Base examples" style="display:grid;grid-template-columns:120px 120px;gap:20px">
                <div style="display:contents"><div data-figma-name="Compact example"><div class="layout-caption">Compact</div>
                    <div data-figma-component="Schedule Base" data-figma-variant="Size=Small" style="width:40px">Small</div>
                </div></div>
                <div data-figma-name="Large example"><div class="layout-caption">Large</div>
                    <div data-figma-component="Schedule Base" data-figma-variant="Size=Large" style="width:80px">Large</div>
                </div>
                <div data-figma-component="Schedule Label" style="width:50px">Label</div>
            </div>
        </main>`);
    const expected = await page.locator('[data-figma-variant="View=Day"] span').evaluate((node) => {
        const origin = node.closest('section').getBoundingClientRect();
        return node.getBoundingClientRect().top - origin.top;
    });
    await page.addScriptTag({ content: pageScript() });
    const { presentation, componentSets } = await page.evaluate(() => {
        window.__fk.prepare({ presentation: '.layout-page' });
        document.querySelector('[data-figma-set]').style.gap = '80px';
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true });
    });

    const [ header, gallery, basesHeader, bases ] = presentation.children;
    assert.equal(header.name, 'Header');
    const [ illustration, copy ] = header.children;
    assert.equal(illustration.width, 60);
    assert.ok(illustration.fills.length);
    const [ title, anchor, placeholder, description ] = copy.children;
    assert.equal(title.characters, 'Schedule');
    assert.equal(anchor.children[0].characters, 'Documentation');
    assert.equal(anchor.children[0].hyperlink, 'https://example.com/docs');
    assert.equal(placeholder.children[0].hyperlink, null);
    assert.equal(placeholder.children[0].textDecoration, 'NONE');
    assert.equal(description.characters, 'Manage events in different views.');
    assert.equal(presentation.children.length, 4);
    assert.equal(gallery.strokes, null);
    assert.equal(await page.locator('.set-title').textContent(), 'Schedule variants');
    assert.equal(await page.locator('.set-title').evaluate((el) => getComputedStyle(el, '::before').content), '""');
    assert.equal(await page.locator('[data-figma-set]').evaluate((el) => getComputedStyle(el).borderTopStyle), 'dashed');
    const [ set, dayCaption, week ] = gallery.children;
    assert.equal(set.type, 'SET');
    assert.deepEqual(set.variants.map(({ x }) => x), [ 5, 131 ]);
    const [ weekCaption, popup ] = week.children;
    assert.deepEqual([ dayCaption.characters, weekCaption.characters ], [ 'Day view', 'Week view' ]);
    assert.equal(dayCaption.type, 'TEXT');
    assert.equal(week.name, 'Week example');
    assert.equal(popup.name, 'Open popup');
    assert.equal(week.x + popup.x, 151);
    assert.equal(basesHeader.children[0].characters, 'Base components');
    const [ baseSet, left, right, label ] = bases.children;
    assert.equal(baseSet.name, 'Schedule Base');
    assert.equal(baseSet.width, 220);
    assert.deepEqual(baseSet.variants.map(({ x }) => x), [ 0, 140 ]);
    assert.deepEqual([ left.characters, right.characters ], [ 'Compact', 'Large' ]);
    assert.equal(label.type, 'SET');
    assert.equal(label.name, 'Schedule Label');
    assert.equal(label.width, 50);
    const specimen = componentSets[0].variants[0].node;
    assert.equal(specimen.layout.mode, 'NONE');
    assert.equal(specimen.children[0].y, expected);
    assert.equal(specimen.children[0].sizing.horizontal, 'HUG');
    assert.equal(specimen.children[1].clip, true);
});

test('an example exports its caption and native set without a caption-named frame covering them', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <main class="layout-page">
            <div data-figma-example data-figma-name="Chart preview" style="margin:12px;padding:16px;width:600px">
                <div data-figma-name="Chart preview">Chart preview</div>
                <div data-figma-component="Chart" data-figma-variant="State=Normal" style="width:240px;height:90px"></div>
                <div data-figma-component="Chart" data-figma-variant="State=Hover" style="width:240px;height:90px"></div>
            </div>
            <div data-figma-example data-figma-name="Painted example" style="background:gray;overflow:hidden">
                <div data-figma-name="Painted caption">Painted caption</div>
            </div>
        </main>`);
    const positions = await page.locator('[data-figma-variant]').evaluateAll((elements) => {
        const origin = document.querySelector('.layout-page').getBoundingClientRect();
        return elements.map((el) => {
            const box = el.getBoundingClientRect();
            return [ box.x - origin.x, box.y - origin.y ];
        });
    });
    await page.addScriptTag({ content: pageScript() });
    const { presentation } = await page.evaluate(() => {
        window.__fk.prepare({ presentation: '.layout-page' });
        window.__fk.normalize({});
        return window.__fk.extract({});
    });

    const [ set, caption, painted ] = presentation.children;
    assert.deepEqual(presentation.children.map(({ type, name }) => [ type, name ]), [
        [ 'SET', 'Chart' ], [ 'TEXT', 'Chart preview' ], [ 'FRAME', 'Painted example' ],
    ]);
    assert.deepEqual(set.variants.map(({ x, y }) => [ set.x + x, set.y + y ]), positions);
    assert.ok(caption.y + caption.height <= set.y);
    assert.equal(caption.sizing.horizontal, 'HUG');
    assert.equal(painted.clip, true);
    assert.equal(painted.fills.length, 1);
});

test('measured overlapping progress labels keep their bounds and vertical text stays editable', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .track { display: grid; width: 22px; height: 324px; overflow: hidden; background: lightgray; }
            .overlay { grid-area: 1 / 1; display: flex; align-items: center; justify-content: center; }
            .fill { grid-area: 1 / 1; height: 50%; align-self: end; overflow: hidden; position: relative; background: blue; }
            .fill .overlay { position: absolute; inset: auto 0 0; height: 324px; color: white; }
            .label { font: 12px/12px Arial; writing-mode: vertical-lr; padding: 8px 0; }
        </style>
        <main class="layout-page">
            <div class="track" data-figma-component="Progress">
                <div class="overlay"><span class="label">50<!-- split glyph run -->%</span></div>
                <div class="fill"><div class="overlay"><span class="label">50%</span></div></div>
            </div>
            <div class="label" style="text-orientation: upright">50%</div>
            <div class="label" style="height: 50px">One Two Three</div>
        </main>`);
    const runs = await page.locator('.track .label').first().evaluate((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        return range.getClientRects().length;
    });
    assert.equal(runs, 2);
    await page.addScriptTag({ content: pageScript() });
    const { componentSets, presentation } = await page.evaluate(() => {
        window.__fk.prepare({ presentation: '.layout-page' });
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true });
    });
    const { node } = componentSets[0].variants[0];
    const [ trackOverlay, fill ] = node.children;
    const [ fillOverlay ] = fill.children;
    assert.deepEqual([ fill.x, fill.y, fill.width, fill.height ], [ 0, 162, 22, 162 ]);
    assert.equal(fill.clip, true);
    assert.equal(fill.layout.mode, 'NONE');
    assert.equal(fillOverlay.y, -162);
    const [ trackLabel, fillLabel ] = [ trackOverlay, fillOverlay ].map((overlay) => overlay.children[0].children[0]);
    for (const label of [ trackLabel, fillLabel ]) {
        assert.equal(label.type, 'TEXT');
        assert.equal(label.characters, '50%');
        assert.equal(label.verticalText, true);
        assert.deepEqual([ label.x, label.y, label.height ], [ 0, 8, 12 ]);
        assert.ok(label.width > label.height);
    }
    assert.notDeepEqual(trackLabel.color, fillLabel.color);
    const [ upright, wrapped ] = presentation.children.slice(1).map((frame) => frame.children[0]);
    assert.equal(upright.verticalText, undefined);
    assert.equal(wrapped.verticalText, undefined);
});

test('collapsed CSS borders export directional triangles without changing ordinary borders', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            :root { --kendo-color-inverse: #123456; }
            .host { position: relative; width: 100px; height: 32px; color: var(--kendo-color-inverse); }
            .arrow { position: absolute; box-sizing: border-box; width: 12px; height: 12px; border: 6px solid transparent; }
            .top { left: 44px; top: -12px; border-bottom-color: currentColor; }
            .bottom { left: 44px; top: 32px; border-top-color: currentColor; }
            .left { left: -12px; top: 10px; border-right-color: currentColor; }
            .right { left: 100px; top: 10px; border-left-color: currentColor; }
            .ordinary { width: 20px; height: 20px; border: 2px solid transparent; border-bottom-color: currentColor; }
        </style>
        <div class="host" data-figma-component="Triangles">
            <div class="arrow top"></div><div class="arrow bottom"></div>
            <div class="arrow left"></div><div class="arrow right"></div>
            <div class="ordinary"></div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const result = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles);
    }, declared);
    const [ top, bottom, left, right, ordinary ] = result.componentSets[0].variants[0].node.children;
    for (const [ node, x, y ] of [ [ top, 44, -12 ], [ bottom, 44, 32 ], [ left, -12, 10 ], [ right, 100, 10 ] ]) {
        assert.deepEqual([ node.type, node.x, node.y, node.width, node.height ], [ 'SVG', x, y, 12, 12 ]);
        assert.equal(node.color.token, '--kendo-color-inverse');
    }
    const coverage = await page.evaluate((svgs) => svgs.map((svg) => {
        const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
        const path = new Path2D(doc.querySelector('path').getAttribute('d'));
        const ctx = document.createElement('canvas').getContext('2d');
        return [ [ 6, 2 ], [ 6, 10 ], [ 2, 6 ], [ 10, 6 ] ].map(([ x, y ]) => ctx.isPointInPath(path, x, y));
    }), [ top.svg, bottom.svg, left.svg, right.svg ]);
    assert.deepEqual(coverage, [
        [ false, true, false, false ], [ true, false, false, false ],
        [ false, false, false, true ], [ false, false, true, false ],
    ]);
    assert.equal(ordinary.type, 'FRAME');
});

test('opposing background fades preserve their transparent end and bind the authored color', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            :root { --kendo-color-border: #336699; }
            .line { width:80px; height:1px; }
            .start { background:linear-gradient(to right, transparent, var(--kendo-color-border)); }
            .end { background-image:linear-gradient(to left, transparent, var(--kendo-color-border)); }
        </style>
        <div data-figma-component="Divider">
            <div class="line start"></div>
            <div class="line end"></div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const result = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles, { measured: true });
    }, declared);
    const color = { r: 0.2, g: 0.4, b: 0.6, a: 1 };
    const library = { variables: [ { name: 'color/border', value: color } ], effectStyles: [] };
    bindLibrary([ { result } ], library);
    const [ start, end ] = result.componentSets[0].variants[0].node.children;
    const transparent = { token: null, value: { ...color, a: 0 } };
    const bound = { token: '--kendo-color-border', value: color, opacity: 1, variable: 'color/border' };
    assert.deepEqual(start.fills, [ { type: 'GRADIENT_LINEAR', stops: [ transparent, bound ] } ]);
    assert.deepEqual(end.fills, [ { type: 'GRADIENT_LINEAR', stops: [ bound, transparent ] } ]);
    assert.equal(start.height, 1);
    assert.equal(end.height, 1);
});

test('attachment strip pseudo-elements keep the directed gradient and its percentage stops', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            :root { --kendo-color-app-surface: white; }
            .strip { position:relative; width:80px; height:40px; overflow:auto }
            .strip::after { content:""; position:absolute; right:0; width:15px; height:30px; z-index:3; }
            .start::after { background:linear-gradient(90deg, transparent 0%, var(--kendo-color-app-surface) 100%); }
            .end::after { background:linear-gradient(270deg, transparent 25%, var(--kendo-color-app-surface) 100%); }
        </style>
        <div data-figma-component="Attachment strip">
            <div class="strip start"><span>File</span></div>
            <div class="strip end"><span>File</span></div>
        </div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const [ start, end ] = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles, { measured: true }).componentSets[0].variants[0].node.children;
    }, declared);
    const white = { r: 1, g: 1, b: 1, a: 1 };
    const clear = { token: null, value: { ...white, a: 0 } };
    const opaque = { token: '--kendo-color-app-surface', value: white };
    const [ startFade, endFade ] = [ start, end ].map((strip) => strip.children.at(-1));
    assert.deepEqual([ startFade.name, startFade.x, startFade.width, startFade.height ], [ 'after', 65, 15, 30 ]);
    assert.deepEqual(startFade.fills, [ { type: 'GRADIENT_LINEAR', stops: [ { ...clear, position: 0 }, { ...opaque, position: 1 } ] } ]);
    assert.deepEqual(endFade.fills, [ { type: 'GRADIENT_LINEAR', stops: [ { ...opaque, position: 0 }, { ...clear, position: 0.75 } ] } ]);
});

test('layered gradients and inline image underlays preserve color picker paints', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            .canvas { width:80px;height:40px;background:linear-gradient(transparent, black), linear-gradient(to right, white, transparent) red; }
            .rail { width:10px;height:80px;background:linear-gradient(to top, red, yellow, blue); }
            .alpha, .none { width:10px;height:80px;position:relative; }
            .alpha { background:linear-gradient(to top, transparent, blue); }
            .alpha::before, .none::before { content:"";position:absolute;inset:0;z-index:-1; }
            .alpha::before { background:var(--tile) center repeat; }
            .none::before { background:white var(--slash) 0 0 / 100% 100%; }
        </style>
        <div data-figma-component="Colors">
            <div class="canvas"></div><div class="rail"></div><div class="alpha"></div><div class="none"></div>
        </div>`);
    await page.evaluate(() => {
        const canvas = document.createElement('canvas');
        canvas.width = canvas.height = 10;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#aaa';
        ctx.fillRect(0, 0, 5, 5);
        document.documentElement.style.setProperty('--tile', `url("${canvas.toDataURL()}")`);
        const svg = '<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"><path stroke="red" d="M0 0L10 10"/></svg>';
        document.documentElement.style.setProperty('--slash', `url("data:image/svg+xml,${encodeURIComponent(svg)}")`);
    });
    await page.addScriptTag({ content: pageScript() });
    const [ canvas, rail, alpha, none ] = await page.evaluate(async () => {
        window.__fk.prepare({});
        window.__fk.normalize({});
        await window.__fk.loadPaints();
        return window.__fk.extract({}, { measured: true }).componentSets[0].variants[0].node.children;
    });
    const [ red, horizontal, vertical ] = canvas.fills;
    assert.equal(red.value.r, 1);
    assert.equal(horizontal.stops[0].value.r, 1);
    assert.equal(horizontal.stops[1].value.a, 0);
    assert.equal(vertical.stops[0].value.a, 0);
    assert.equal(vertical.stops[1].value.r, 0);
    assert.deepEqual(vertical.transform, [ [ 0, 1, 0 ], [ -1, 0, 1 ] ]);
    assert.deepEqual(rail.fills[0].stops.map(({ value }) => [ value.r, value.g, value.b ]), [ [ 0, 0, 1 ], [ 1, 1, 0 ], [ 1, 0, 0 ] ]);
    assert.deepEqual(alpha.fills.map(({ type }) => type), [ 'IMAGE', 'GRADIENT_LINEAR' ]);
    assert.equal(alpha.fills[0].mode, 'TILE');
    assert.equal(alpha.children.length, 0);
    assert.match(none.fills[1].src, /^data:image\/png;base64,/);
    assert.equal(none.fills[1].mode, 'STRETCH');
});

test('a set of compound parts is painted above the backing specimen frames', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <main class="layout-page">
            <div data-figma-set="Part">
                <div data-figma-component="Part" data-figma-component-part="span" data-figma-variant="Value=A" style="background:white"><span>A</span></div>
                <div data-figma-component="Part" data-figma-component-part="span" data-figma-variant="Value=B" style="background:white"><span>B</span></div>
            </div>
        </main>`);
    await page.addScriptTag({ content: pageScript() });
    const { presentation, componentSets } = await page.evaluate(() => {
        window.__fk.prepare({ presentation: '.layout-page' });
        window.__fk.normalize({});
        return window.__fk.extract({}, { measured: true });
    });
    const [ first, second, set ] = presentation.children[0].children;
    assert.equal(first.fills.length, 1);
    assert.equal(second.fills.length, 1);
    assert.equal(set.type, 'SET');
    assert.deepEqual(componentSets[0].variants.map(({ node }) => node.children[0].characters), [ 'A', 'B' ]);
});

test('a tiled stripe background becomes a clipped, token-bound vector beneath the content', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <style>
            :root { --kendo-color-base-emphasis: #123456; }
            .track { position: relative; width: 65px; height: 22px; background-color: #eee; border-radius: 6px; overflow: hidden; }
            .striped {
                background-image: linear-gradient(45deg, color-mix(in srgb, var(--kendo-color-base-emphasis) 55%, transparent) 25%,
                    transparent 25%, transparent 50%, color-mix(in srgb, var(--kendo-color-base-emphasis) 55%, transparent) 50%,
                    color-mix(in srgb, var(--kendo-color-base-emphasis) 55%, transparent) 75%, transparent 75%, transparent);
                background-size: 22px 22px;
            }
        </style>
        <div class="track striped" data-figma-component="Striped"><span>Content</span></div>
        <div class="track" data-figma-component="Solid"></div>`);
    await page.addScriptTag({ content: pageScript() });
    await page.evaluate(() => window.__fk.prepare({}));
    const declared = await collectDeclared(page);
    const result = await page.evaluate((styles) => {
        window.__fk.normalize(styles);
        return window.__fk.extract(styles);
    }, declared);
    const [ striped, solid ] = result.componentSets.map((set) => set.variants[0].node);
    assert.equal(striped.clip, true);
    assert.deepEqual(striped.fills, solid.fills);
    assert.deepEqual(striped.radius, solid.radius);
    assert.equal(solid.children.length, 0);
    assert.deepEqual(striped.children.map(({ name }) => name), [ 'Stripes', 'span' ]);
    const [ stripes ] = striped.children;
    assert.deepEqual([ stripes.type, stripes.absolute, stripes.width, stripes.height ], [ 'SVG', true, 65, 22 ]);
    const painted = await page.evaluate((svg) => {
        const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');
        const path = new Path2D(doc.querySelector('path').getAttribute('d'));
        const ctx = document.createElement('canvas').getContext('2d');
        return [ [ 7, 4 ], [ 7, 15 ], [ 29, 4 ], [ 29, 15 ], [ 62, 4 ], [ 62, 15 ], [ 65.5, 15 ] ]
            .map(([ x, y ]) => ctx.isPointInPath(path, x, y));
    }, stripes.svg);
    assert.deepEqual(painted, [ true, false, true, false, false, true, false ]);
    const library = {
        variables: [{ name: 'color/base-emphasis', value: { r: 18 / 255, g: 52 / 255, b: 86 / 255, a: 1 } }],
        effectStyles: [],
    };
    bindLibrary([ { result } ], library);
    assert.equal(stripes.color.variable, 'color/_base-emphasis-55');
    assert.equal(library.variables[1].value.a, 0.55);
});

test('vacated presentation wrappers lose their empty boxes but keep positioned content and paint', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <main class="layout-page">
            <div data-figma-set="Sample">
                <div data-figma-name="Caption group" style="margin-left:12px;padding:8px">
                    <div data-figma-name="Heading" style="display:flex">
                        <span data-figma-name="Caption">Sample caption</span>
                    </div>
                    <div data-figma-name="Wide example" style="width:800px;padding:4px">
                        <div data-figma-name="State">Normal</div>
                        <div style="width:40px;height:20px" data-figma-component="Sample" data-figma-variant="Kind=First"></div>
                    </div>
                </div>
                <div style="background:red">
                    <div data-figma-component="Sample" data-figma-variant="Kind=Second" style="height:20px"></div>
                </div>
                <div style="overflow:hidden">
                    <div data-figma-name="Clipped content">Clipped content</div>
                    <div data-figma-component="Sample" data-figma-variant="Kind=Third" style="height:20px"></div>
                </div>
                <div data-figma-name="Open popup" style="width:90px;height:30px;background:blue"></div>
            </div>
        </main>`);
    await page.addScriptTag({ content: pageScript() });
    const { presentation } = await page.evaluate(() => {
        window.__fk.prepare({ presentation: '.layout-page' });
        window.__fk.normalize({});
        return window.__fk.extract({});
    });
    const [ gallery ] = presentation.children;
    const [ set, heading, state, surface, clipped, popup ] = gallery.children;
    assert.equal(gallery.children.length, 6);
    assert.equal(set.type, 'SET');
    assert.equal(set.variants[0].x, 24);
    assert.equal(heading.name, 'Heading');
    assert.equal(heading.x, 20);
    assert.equal(heading.children[0].characters, 'Sample caption');
    assert.deepEqual([ state.type, state.characters, state.x ], [ 'TEXT', 'Normal', 24 ]);
    assert.equal(state.sizing.horizontal, 'HUG');
    assert.ok(state.y + state.height <= set.variants[0].y);
    assert.equal(surface.fills.length, 1);
    assert.deepEqual(surface.children, []);
    assert.equal(clipped.clip, true);
    assert.equal(clipped.children[0].name, 'Clipped content');
    assert.equal(popup.name, 'Open popup');
    assert.equal(popup.fills.length, 1);
});

test('spec metadata supplies master variants and nested references without making masters instances', async (t) => {
    const browser = await chromium.launch();
    t.after(() => browser.close());
    const page = await browser.newPage();
    await page.setContent(`
        <main class="layout-page">
            <section data-figma-set="List Item" data-figma-spec="List" data-figma-spec-variant="Size=Small">
                <ul>
                    <li data-figma-component="List Item" data-figma-spec="List Item" data-figma-spec-parent="List"
                        data-figma-spec-variant="State=Normal" data-figma-spec-reuse><span>Master</span></li>
                </ul>
            </section>
            <section data-figma-component="Popup List" data-figma-spec="Popup" data-figma-variant="Grouping=true">
                <div data-figma-spec="List" data-figma-spec-variant="Size=Large">
                    <div data-figma-spec="List" data-figma-spec-variant="Size=Small">
                        <ul>
                            <li data-figma-spec="List Item" data-figma-spec-parent="List"
                                data-figma-spec-variant="State=Normal" data-figma-spec-reuse><span>Nested row</span></li>
                            <li data-figma-spec="List Item" data-figma-spec-parent="List"
                                data-figma-spec-variant="State=Normal"><span>Custom row</span></li>
                        </ul>
                    </div>
                </div>
                <button class="k-toolbar-button k-button" data-figma-spec="Button">Today</button>
            </section>
        </main>`);
    await page.addScriptTag({ content: pageScript() });
    const { presentation, componentSets } = await page.evaluate(() => {
        window.__fk.prepare({ presentation: '.layout-page' });
        return window.__fk.extract({});
    });

    const [ listItem, popup ] = componentSets;
    const [ master ] = listItem.variants;
    const expected = [[ 'Size', 'Small' ], [ 'State', 'Normal' ]];
    assert.deepEqual(master.variant, expected);
    assert.equal(master.node.specRef, undefined);
    assert.deepEqual(presentation.children[0].children[0].variants[0].variant, expected);

    const [ popupVariant ] = popup.variants;
    assert.deepEqual(popupVariant.variant, [[ 'Grouping', 'true' ]]);
    const [ list, button ] = popupVariant.node.children;
    const [ nested, custom ] = list.children[0].children[0].children;
    assert.deepEqual(nested.specRef, { set: 'List Item', variant: expected });
    assert.equal(custom.specRef, undefined);
    assert.equal(button.name, 'Button');
    assert.equal(button.specRef, undefined);
});
