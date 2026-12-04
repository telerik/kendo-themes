import assert from 'node:assert/strict';
import { test } from 'node:test';
import { applyOverride, applySvgPaints, assemblePresentation, layoutGrid, loadFonts, writeKit } from './writer.mjs';

const container = (type) => ({
    type,
    children: [],
    appendChild(node) { this.children.push(node); },
    resize(width, height) { this.width = width; this.height = height; },
    resizeWithoutConstraints(width, height) { this.resize(width, height); },
    setPluginData() {},
});

const frame = (name, [ x, y, width, height ], children = []) => ({
    name, type: 'FRAME', x, y, width, height, children, opacity: 1, visible: true, fills: [],
    layout: { mode: 'NONE' }, radius: Object.fromEntries(
        [ 'topLeft', 'topRight', 'bottomRight', 'bottomLeft' ].map((corner) => [ corner, { value: 0 } ])),
});

test('measured overrides keep the native instance auto-layout settings', async () => {
    const instance = {
        layoutMode: 'HORIZONTAL',
        primaryAxisAlignItems: 'CENTER',
        counterAxisAlignItems: 'CENTER',
        itemSpacing: 4,
    };
    const ctx = { vars: new Map() };
    await applyOverride(instance, { layout: { mode: 'NONE' }, visible: false }, ctx);
    assert.deepEqual(instance, {
        layoutMode: 'HORIZONTAL',
        primaryAxisAlignItems: 'CENTER',
        counterAxisAlignItems: 'CENTER',
        itemSpacing: 4,
        visible: false,
    });
    await applyOverride(instance, {
        layout: { mode: 'HORIZONTAL', primaryAlign: 'MAX', counterAlign: 'MIN', gap: { value: 8 } },
    }, ctx);
    assert.deepEqual([ instance.primaryAxisAlignItems, instance.counterAxisAlignItems, instance.itemSpacing ], [ 'MAX', 'MIN', 8 ]);
});

test('gradient fills use native stops with the color variable alias', async (t) => {
    globalThis.figma = {
        variables: { createVariableAlias: ({ id }) => ({ type: 'VARIABLE_ALIAS', id }) },
    };
    t.after(() => { delete globalThis.figma; });
    const target = {};
    const ctx = { vars: new Map([ [ 'color/border', { id: 'VariableID:1' } ] ]) };
    const color = { r: 0.2, g: 0.4, b: 0.6, a: 1 };
    const transparent = { ...color, a: 0 };
    await applyOverride(target, {
        fills: [ { type: 'GRADIENT_LINEAR', stops: [ { value: transparent }, { value: color, variable: 'color/border' } ] } ],
    }, ctx);
    assert.deepEqual(target.fills, [ {
        type: 'GRADIENT_LINEAR',
        gradientTransform: [ [ 1, 0, 0 ], [ 0, 1, 0 ] ],
        gradientStops: [
            { position: 0, color: transparent },
            { position: 1, color, boundVariables: { color: { type: 'VARIABLE_ALIAS', id: 'VariableID:1' } } },
        ],
    } ]);
});

test('a tiled image and a multi-stop vertical gradient retain their native geometry', async (t) => {
    globalThis.figma = {
        base64Decode: (value) => value,
        createImage: (bytes) => ({ hash: `hash:${bytes}` }),
    };
    t.after(() => { delete globalThis.figma; });
    const target = {};
    const transform = [ [ 0, 1, 0 ], [ -1, 0, 1 ] ];
    const colors = [ { r: 1, g: 0, b: 0, a: 1 }, { r: 0, g: 1, b: 0, a: 1 }, { r: 0, g: 0, b: 1, a: 1 } ];
    const positions = [ 0, 0.25, 1 ];
    await applyOverride(target, {
        fills: [
            { type: 'IMAGE', src: 'data:image/png;base64,tile', mode: 'TILE', scalingFactor: 1.2 },
            { type: 'GRADIENT_LINEAR', transform, stops: colors.map((value, i) => ({ value, position: positions[i] })) },
        ],
    }, { vars: new Map() });
    assert.deepEqual(target.fills, [
        { type: 'IMAGE', imageHash: 'hash:tile', scaleMode: 'TILE', scalingFactor: 1.2 },
        {
            type: 'GRADIENT_LINEAR', gradientTransform: transform,
            gradientStops: colors.map((color, i) => ({ color, position: positions[i] })),
        },
    ]);
});

test('a stretched CSS background uses the full-image crop transform accepted by Figma', async (t) => {
    globalThis.figma = {
        base64Decode: (value) => value,
        createImage: (bytes) => ({ hash: `hash:${bytes}` }),
    };
    t.after(() => { delete globalThis.figma; });
    const target = {};
    await applyOverride(target, {
        fills: [
            { value: { r: 1, g: 1, b: 1, a: 1 } },
            { type: 'IMAGE', src: 'data:image/png;base64,slash', mode: 'STRETCH' },
        ],
    }, { vars: new Map() });
    assert.deepEqual(target.fills[1], {
        type: 'IMAGE', imageHash: 'hash:slash', scaleMode: 'CROP', imageTransform: [ [ 1, 0, 0 ], [ 0, 1, 0 ] ],
    });
});

test('an unavailable CSS code font falls back to another monospace font before writing', async (t) => {
    const attempted = [];
    globalThis.figma = {
        loadFontAsync: async ({ family }) => {
            attempted.push(family);
            if (family !== 'Menlo') {
                throw new Error('Font not available');
            }
        },
    };
    t.after(() => { delete globalThis.figma; });
    const font = { family: 'SFMono-Regular', style: 'Regular', monospaceFallbacks: [ 'SFMono-Regular', 'Menlo' ] };
    const sets = [ { variants: [ { node: { type: 'TEXT', font } } ] } ];
    const { loaded, missing } = await loadFonts(sets, new Map());
    assert.deepEqual(attempted, [ 'SFMono-Regular', 'Menlo' ]);
    assert.deepEqual([ ...loaded.values() ], [ { family: 'Menlo', style: 'Regular' } ]);
    assert.deepEqual(missing, [ 'SFMono-Regular|Regular' ]);

    globalThis.figma.loadFontAsync = async ({ family }) => {
        if (family !== 'Inter') {
            throw new Error('Font not available');
        }
    };
    await assert.rejects(loadFonts(sets, new Map()), /No available monospace font/);
});

test('SVG marker paints bind their own tokens without losing imported opacity', (t) => {
    const mixed = Symbol('mixed');
    globalThis.figma = {
        mixed,
        variables: { setBoundVariableForPaint: (paint, field, variable) => ({ ...paint, boundVariables: { [field]: variable.name } }) },
    };
    t.after(() => { delete globalThis.figma; });
    const vector = (marker, opacity = 1) => ({
        type: 'VECTOR',
        fills: [ { type: 'SOLID', color: { r: 0, g: 0, b: marker / 255 }, opacity } ],
        strokes: [],
    });
    const text = {
        type: 'TEXT', fills: mixed, strokes: [],
        segments: [ { start: 0, end: 1, fills: vector(1).fills }, { start: 1, end: 2, fills: vector(2).fills } ],
        getStyledTextSegments: () => text.segments,
        setRangeFills(start, end, fills) { this.segments.find((segment) => segment.start === start && segment.end === end).fills = fills; },
    };
    const children = [ vector(1), vector(2, 0.3), vector(2, 0.3), text ];
    const root = { findAll: (predicate) => children.filter(predicate) };
    const color = (token, r) => ({ value: { r, g: 0, b: 0, a: 1 }, token });
    applySvgPaints(root, [ { marker: 1, color: color('--a', 0.2) }, { marker: 2, color: color('--b', 0.8) } ], {
        vars: new Map([ [ '--a', { name: 'series/a' } ], [ '--b', { name: 'series/b' } ] ]),
    });
    assert.deepEqual(children.slice(0, 3).map(({ fills }) => fills[0].boundVariables.color), [ 'series/a', 'series/b', 'series/b' ]);
    assert.deepEqual(children.slice(0, 3).map(({ fills }) => fills[0].opacity), [ 1, 0.3, 0.3 ]);
    assert.deepEqual(text.segments.map(({ fills }) => fills[0].boundVariables.color), [ 'series/a', 'series/b' ]);
    assert.doesNotThrow(() => applySvgPaints(root, [ { marker: 3, color: color('--a', 0.2), optional: true } ], { vars: new Map() }));
    assert.throws(() => applySvgPaints(root, [ { marker: 3, color: color('--a', 0.2) } ], { vars: new Map() }), /did not preserve 1/);
});

test('SVG labels use the native style loaded for their own fill marker', async (t) => {
    const attempted = [];
    globalThis.figma = { loadFontAsync: async (font) => { attempted.push(font); } };
    t.after(() => { delete globalThis.figma; });
    const medium = { family: 'Inter', style: 'Medium', weight: 500 };
    const color = { value: { r: 0.2, g: 0.3, b: 0.4, a: 1 } };
    const svgPaints = [ { marker: 1, color, font: medium }, { marker: 2, color } ];
    const presentations = [ { node: { type: 'SVG', svgPaints } } ];
    const { loaded } = await loadFonts([], presentations);
    const regular = { family: 'Inter', style: 'Regular' };
    const text = (marker) => ({
        type: 'TEXT', fontName: regular, fills: [ { type: 'SOLID', color: { r: 0, g: 0, b: marker / 255 } } ],
    });
    const children = [ text(1), text(2) ];
    applySvgPaints({ findAll: (predicate) => children.filter(predicate) }, svgPaints, { fonts: loaded, vars: new Map() });
    assert.deepEqual(attempted, [ { family: 'Inter', style: 'Medium' } ]);
    assert.deepEqual(children.map(({ fontName }) => fontName), [ attempted[0], regular ]);
    assert.deepEqual(children.map(({ fills }) => fills[0].color), [ { r: 0.2, g: 0.3, b: 0.4 }, { r: 0.2, g: 0.3, b: 0.4 } ]);
});

test('SVG raw paint opacity multiplies its alpha, and bound mixes retain their variable', (t) => {
    globalThis.figma = {
        variables: { setBoundVariableForPaint: (paint, field, variable) => ({ ...paint, boundVariables: { [field]: variable.name } }) },
    };
    t.after(() => { delete globalThis.figma; });
    const children = [ 1, 2 ].map((marker) => ({
        type: 'VECTOR',
        fills: [ { type: 'SOLID', color: { r: 0, g: 0, b: marker / 255 }, opacity: 1 } ],
        strokes: [],
    }));
    applySvgPaints({ findAll: (predicate) => children.filter(predicate) }, [
        { marker: 1, color: { value: { r: 1, g: 0, b: 0, a: 0.5 }, token: null, opacity: 0.4 } },
        { marker: 2, color: { value: { r: 0, g: 0, b: 1, a: 1 }, token: '--kendo-color-series-a', variable: 'color/_series-a-30', opacity: 1 } },
    ], { vars: new Map([ [ 'color/_series-a-30', { name: 'color/_series-a-30' } ] ]) });
    assert.equal(children[0].fills[0].opacity, 0.2);
    assert.equal(children[1].fills[0].boundVariables.color, 'color/_series-a-30');
    assert.equal(children[1].fills[0].opacity, 1);
});

test('review grid reserves the measured width of each column heading', async (t) => {
    const headings = { 'Long heading': 180, Short: 30, 'Last heading': 150 };
    globalThis.figma = {
        createText: () => ({ get width() { return headings[this.characters]; }, setPluginData() {} }),
        loadFontAsync: async () => {},
        variables: { setBoundVariableForPaint: (paint) => paint },
    };
    t.after(() => { delete globalThis.figma; });
    const set = {
        columns: 'Choice',
        variants: [ 'Normal', 'Hover' ].flatMap((state) =>
            Object.keys(headings).map((choice) => ({ variant: [ [ 'Choice', choice ], [ 'State', state ] ] }))),
    };
    const components = set.variants.map(() => ({ width: 100, height: 32 }));
    const componentSet = {
        type: 'COMPONENT_SET',
        resizeWithoutConstraints(width) { this.width = width; },
    };
    const labels = await layoutGrid(componentSet, set, components, {
        chromeFonts: new Map(),
        vars: { get: () => ({}) },
    });

    assert.deepEqual(labels.map((label) => label.node.characters), Object.keys(headings));
    labels.forEach((label, i) => {
        assert.equal(label.x, components[i].x);
        assert.equal(label.x, components[i + labels.length].x);
        const next = labels[i + 1];
        if (next) {
            assert.ok(next.x >= label.x + Math.max(label.node.width, components[i].width) + 24);
        } else {
            assert.ok(componentSet.width >= label.x + label.node.width + 32);
        }
    });
});

test('the writer places native sets, standalone bases, and rotated layers at their authored positions', async (t) => {
    globalThis.figma = {
        createSection: () => container('SECTION'),
        createFrame: () => container('FRAME'),
        createText: () => container('TEXT'),
        variables: { setBoundVariableForPaint: (paint) => paint },
    };
    t.after(() => { delete globalThis.figma; });
    const components = [ { width: 80, height: 32 }, { width: 80, height: 32 } ];
    const base = { type: 'COMPONENT', width: 40, height: 24 };
    const set = container('COMPONENT_SET');
    const buttonVariants = [
        { variant: [[ 'State', 'Normal' ]], x: 25, y: 41 },
        { variant: [[ 'State', 'Hover' ]], x: 249, y: 41 },
    ];
    const page = container('PAGE');
    const section = await assemblePresentation(page, {
        page: 'Button',
        node: frame('Authored page', [ 0, 0, 600, 800 ], [
            frame('Header', [ 10, 20, 580, 200 ], [{
                type: 'TEXT', name: 'Percentage', characters: '50%', x: 5, y: 8, width: 26.5, height: 12,
                verticalText: true, font: { family: 'Inter', style: 'Regular' }, opacity: 1, visible: true,
                sizing: { horizontal: 'HUG', vertical: 'HUG' },
            }, {
                type: 'TEXT', name: 'Input', characters: 'Automatic Width', x: 40, y: 8, width: 90, height: 24,
                font: { family: 'Inter', style: 'Regular' }, opacity: 1, visible: true,
                sizing: { horizontal: 'FIXED', vertical: 'HUG' }, textTruncation: 'ENDING',
            }, {
                ...frame('Chevron', [ 160, 10, 26, 26 ]),
                rotation: [ [ 0, -1, 26 ], [ 1, 0, 0 ] ],
            }]),
            { type: 'SET', name: 'Button', x: 10, y: 250, width: 580, height: 110, variants: buttonVariants },
            frame('Base gallery', [ 10, 425, 580, 125 ], [
                { type: 'SET', name: '_Base Button', x: 8, y: 45, width: 40, height: 24, variants: [ { variant: [], x: 0, y: 0 } ] },
            ]),
        ]),
    }, [
        { set: { name: '_Base Button' }, node: base, components: [ base ] },
        { set: { name: 'Button' }, node: set, components },
    ], {
        fonts: new Map(),
        vars: { get: (name) => name && {}, mix: () => ({}) },
        component: ({ variant }) => components[variant[0][1] === 'Normal' ? 0 : 1],
    });

    assert.deepEqual(page.children, [ section ]);
    const [ scene ] = section.children;
    const [ header, authoredSet, bases ] = scene.children;
    assert.deepEqual([ header.y, authoredSet.y, bases.y ], [ 20, 250, 425 ]);
    assert.equal(header.children[0].characters, '50%');
    assert.equal(header.children[0].textAutoResize, 'WIDTH_AND_HEIGHT');
    assert.deepEqual(header.children[0].relativeTransform, [ [ 0, -1, 17 ], [ 1, 0, 8 ] ]);
    assert.deepEqual(header.children[2].relativeTransform, [ [ 0, -1, 186 ], [ 1, 0, 10 ] ]);
    assert.deepEqual([ header.children[2].width, header.children[2].height ], [ 26, 26 ]);
    assert.equal(header.children[1].textAutoResize, 'HEIGHT');
    assert.equal(header.children[1].textTruncation, 'ENDING');
    assert.equal(header.children[1].maxLines, 1);
    assert.equal(authoredSet, set);
    assert.deepEqual([ set.x, set.width, set.height ], [ 10, 580, 110 ]);
    assert.deepEqual(components.map(({ x, y }) => [ x, y ]), [ [ 25, 41 ], [ 249, 41 ] ]);
    assert.deepEqual(bases.children, [ base ]);
    assert.deepEqual([ base.x, base.y ], [ 8, 45 ]);
});

test('resizing an auto-layout child preserves its position in a free-positioned parent', async (t) => {
    const makeNode = (type) => ({
        ...container(type),
        width: 100,
        height: 100,
        x: 0,
        y: 0,
        layoutMode: 'NONE',
        appendChild(node) { this.children.push(node); node.parent = this; },
        resize(width, height) {
            if (this.parent?.layoutMode === 'NONE') {
                this.x -= (width - this.width) / 2;
                this.y -= (height - this.height) / 2;
            }
            this.width = width;
            this.height = height;
        },
    });
    globalThis.figma = {
        createSection: () => makeNode('SECTION'),
        createFrame: () => makeNode('FRAME'),
        variables: { setBoundVariableForPaint: (paint) => paint },
    };
    t.after(() => { delete globalThis.figma; });
    const input = {
        ...frame('Input', [ 10, 6, 209, 38 ]),
        layout: { mode: 'HORIZONTAL', wrap: false, primaryAlign: 'MIN', counterAlign: 'MIN', gap: { value: 0 } },
        padding: Object.fromEntries([ 'top', 'right', 'bottom', 'left' ].map((side) => [ side, { value: 0 } ])),
        sizing: { horizontal: 'FIXED', vertical: 'FIXED' },
    };
    const page = makeNode('PAGE');
    const section = await assemblePresentation(page, {
        page: 'Filtering',
        node: frame('Filter', [ 0, 0, 229, 50 ], [ input ]),
    }, [], {
        fonts: new Map(),
        vars: { get: (name) => name && {}, mix: () => ({}) },
        styles: { effect: new Map() },
    });
    const result = section.children[0].children[0];
    assert.deepEqual([ result.x, result.y, result.width, result.height ], [ 10, 6, 209, 38 ]);
});

test('stretch constraints keep their insets without reflecting through a temporary fill collapse', async (t) => {
    const makeNode = (type) => ({
        ...container(type),
        width: 100,
        height: 100,
        layoutMode: 'NONE',
        set layoutSizingVertical(value) {
            if (value === 'FILL') {
                this.resize(this.width, 1);
            }
        },
        resize(width, height) {
            const delta = height - this.height;
            this.width = width;
            this.height = height;
            for (const child of this.children) {
                if (child.constraints?.vertical === 'STRETCH') {
                    if (child.height + delta < 0) {
                        child.reflected = true;
                    }
                    child.resize(child.width, Math.abs(child.height + delta));
                }
            }
            if (this.name === 'Dialog') {
                this.children[0].resize(318, 118);
            }
        },
    });
    globalThis.figma = {
        createSection: () => makeNode('SECTION'),
        createFrame: () => makeNode('FRAME'),
        variables: { setBoundVariableForPaint: (paint) => paint },
    };
    t.after(() => { delete globalThis.figma; });
    const content = {
        ...frame('Content', [ 1, 50, 318, 120 ], [
            {
                ...frame('Message host', [ 16, 8, 286, 104 ], [
                    { ...frame('Background', [ 0, 0, 286, 104 ]), constraints: 'STRETCH' },
                ]),
                sizing: { horizontal: 'FILL', vertical: 'FILL' },
            },
            frame('Fixed neighbor', [ 4, 6, 12, 14 ]),
        ]),
        sizing: { horizontal: 'FILL', vertical: 'FILL' },
    };
    const dialog = {
        ...frame('Dialog', [ 0, 0, 320, 248 ], [ content ]),
        layout: { mode: 'VERTICAL', wrap: false, primaryAlign: 'MIN', counterAlign: 'MIN', gap: { value: 0 } },
        padding: Object.fromEntries([ 'top', 'right', 'bottom', 'left' ].map((side) => [ side, { value: 0 } ])),
        sizing: { horizontal: 'FIXED', vertical: 'FIXED' },
    };
    const section = await assemblePresentation(makeNode('PAGE'), { page: 'Dialog', node: dialog }, [], {
        fonts: new Map(),
        vars: { get: (name) => name && {}, mix: () => ({}) },
        styles: { effect: new Map() },
    });
    const [ body ] = section.children[0].children;
    const [ host, neighbor ] = body.children;
    const [ background ] = host.children;
    assert.ok(!host.reflected);
    assert.deepEqual([ host.x, host.y, host.width, host.height ], [ 16, 8, 286, 102 ]);
    assert.deepEqual([ background.x, background.y, background.width, background.height ], [ 0, 0, 286, 102 ]);
    assert.deepEqual(neighbor.constraints, undefined);
    assert.deepEqual([ neighbor.x, neighbor.y, neighbor.width, neighbor.height ], [ 4, 6, 12, 14 ]);
    body.resize(318, 138);
    assert.deepEqual([ host.height, background.height, neighbor.height ], [ 122, 122, 14 ]);
});

test('a reference board can be written without a component set gallery', async (t) => {
    const page = container('PAGE');
    page.appendChild = (node) => {
        node.parent = page;
        page.children.push(node);
    };
    let viewport;
    globalThis.figma = {
        createFrame: () => container('FRAME'),
        createSection: () => container('SECTION'),
        setCurrentPageAsync: async () => {},
        viewport: { scrollAndZoomIntoView(nodes) { viewport = nodes; } },
        variables: {
            createVariableCollection: () => ({ modes: [ { modeId: 'default' } ], renameMode() {} }),
            createVariable: (name) => ({ name, setValueForMode() {}, setVariableCodeSyntax() {} }),
            setBoundVariableForPaint: (paint) => paint,
        },
    };
    t.after(() => { delete globalThis.figma; });
    await writeKit({
        meta: { generator: 'AutoKit', theme: 'meridian' },
        library: {
            variables: [ '--kendo-color-app-surface', '--kendo-color-border-alt' ].map((token) => ({ name: token, token })),
            effectStyles: [],
        },
        componentSets: [],
        presentations: [ { page: 'Styles overview', node: frame('Styles page', [ 0, 0, 240, 450 ], [
            frame('Typography board', [ 12, 24, 200, 400 ]),
        ]) } ],
    }, { pages: new Map([ [ 'Styles overview', page ] ]) }, () => {});
    assert.deepEqual(page.children.map(({ name, type }) => [ name, type ]), [ [ 'Styles overview', 'SECTION' ] ]);
    assert.equal(page.children[0].children[0].children[0].name, 'Typography board');
    assert.deepEqual(viewport, page.children);
});

test('the writer puts the purple dashed outline on the named native set without adding a title layer', async (t) => {
    const page = container('PAGE');
    const componentSet = container('COMPONENT_SET');
    globalThis.figma = {
        createComponent: () => container('COMPONENT'),
        createFrame: () => container('FRAME'),
        createSection: () => container('SECTION'),
        combineAsVariants: () => componentSet,
        setCurrentPageAsync: async () => {},
        viewport: { scrollAndZoomIntoView() {} },
        variables: {
            createVariableCollection: () => ({ modes: [ { modeId: 'default' } ], renameMode() {} }),
            createVariable: (name) => ({ name, setValueForMode() {}, setVariableCodeSyntax() {} }),
            setBoundVariableForPaint: (paint) => paint,
        },
    };
    t.after(() => { delete globalThis.figma; });
    const variants = [ 'Normal', 'Hover' ].map((state, i) => ({
        variant: [[ 'State', state ]], x: 20 + 60 * i, y: 20,
        node: frame('Button', [ 0, 0, 40, 24 ]), bindings: [], exposed: [],
    }));
    await writeKit({
        meta: { generator: 'AutoKit', theme: 'meridian' },
        library: { variables: [ '--kendo-color-app-surface', '--kendo-color-border-alt' ].map((token) => ({ name: token, token })), effectStyles: [] },
        componentSets: [ { page: 'Buttons', name: 'Button', variants, properties: [] } ],
        presentations: [ { page: 'Buttons', node: frame('Page', [ 0, 0, 150, 80 ], [
            { type: 'SET', name: 'Button', x: 10, y: 10, width: 130, height: 60, variants },
        ]) } ],
    }, { pages: new Map([ [ 'Buttons', page ] ]) }, () => {});
    const section = page.children.find((node) => node.type === 'SECTION');
    assert.deepEqual(section.children[0].children, [ componentSet ]);
    assert.equal(componentSet.name, 'Button');
    assert.deepEqual(componentSet.dashPattern, [ 10, 5 ]);
    assert.equal(componentSet.strokeWeight, 1);
    assert.deepEqual(componentSet.strokes, [ { type: 'SOLID', color: { r: 0.592, g: 0.278, b: 1 } } ]);
});
