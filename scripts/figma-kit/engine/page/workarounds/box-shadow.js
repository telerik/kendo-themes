(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'box-shadow',
    title: 'Shadows without a Figma silhouette',
    css: 'An edge fade uses a blurred, zero-height pseudo-element; a separator can be an inset shadow on an unfilled box. Chromium skips shadows on square empty collapsed table cells but paints rounded shadows within the cell bounds.',
    figma: 'Edge fades become editable vertical gradients and inset separators become editable lines. Square empty collapsed cells omit the unpainted shadow; rounded cells put the native shadow and its shape inside a rectangular clip.',
    why: 'Native Figma shadows on a frame are calculated from its silhouette, not the CSS border box.',
    limits: 'Measured, straight top/bottom fades and single, sharp, vertical inset shadows only. Fade stops approximate the browser blur.',

    layers({ el, cs, frame, measured }, api) {
        if (!frame.effects.length) {
            return;
        }
        const table = cs.display === 'table-cell' && el.closest('table');
        if (table && !el.children.length && !el.textContent.trim() && getComputedStyle(table).borderCollapse === 'collapse') {
            if (Object.values(frame.radius).some(({ value }) => value > 0)) {
                const { width, height, clip, fills, strokes, radius, effects, effectToken, children } = frame;
                Object.assign(frame, {
                    clip: true, fills: [], strokes: null, radius: {}, effects: [], effectToken: null,
                    children: [ {
                        type: 'FRAME', name: 'Rounded cell', x: 0, y: 0, width, height, opacity: 1, visible: true,
                        layout: { mode: 'NONE' }, clip, fills, strokes, radius, effects, effectToken, children,
                    } ],
                });
                api.applied(el, 'clipped rounded cell shadow to the cell bounds');
                return;
            }
            frame.effects = frame.effects.filter(({ type }) => type !== 'DROP_SHADOW' && type !== 'INNER_SHADOW');
            api.applied(el, 'suppressed shadow on empty collapsed cell');
            return;
        }
        if (!measured || frame.effects.length !== 1 || frame.fills.length || frame.strokes
            || Object.values(frame.radius).some(({ value }) => value > 0)) {
            return;
        }
        const [ shadow ] = frame.effects;
        const { type, color, offset, radius, spread } = shadow;
        if (type === 'INNER_SHADOW' && !radius && !spread && !offset.x && offset.y) {
            const { width } = frame;
            const height = Math.min(Math.abs(offset.y), frame.height);
            if (width <= 0 || height <= 0) {
                return;
            }
            frame.effects = [];
            frame.children.unshift({
                type: 'SVG', name: 'Inset shadow', x: 0, y: offset.y > 0 ? 0 : frame.height - height,
                width, height, absolute: true, visible: true, opacity: 1,
                sizing: { horizontal: 'FIXED', vertical: 'FIXED' },
                svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path d="M0 0H${width}V${height}H0Z"/></svg>`,
                color: { value: color, token: null },
            });
            api.applied(el, 'sharp inset shadow → visible edge line');
            return;
        }
        if (type !== 'DROP_SHADOW' || !el.hasAttribute('data-fk-pseudo') || !frame.absolute || frame.height !== 0
            || offset.x || offset.y || radius <= 0 || spread <= 0) {
            return;
        }
        const parent = el.parentElement;
        const parentRect = parent.getBoundingClientRect();
        const parentStyle = getComputedStyle(parent);
        const fromTop = Math.abs(frame.y) < 0.1;
        const fromBottom = Math.abs(frame.y - parentRect.height) < 0.1;
        if (parentRect.height <= 0 || ![ 'hidden', 'clip', 'auto', 'scroll' ].includes(parentStyle.overflowY)
            || frame.x > 0 || frame.x + frame.width < parentRect.width || (!fromTop && !fromBottom)) {
            return;
        }
        const extent = Math.min(parentRect.height, spread + 1.5 * radius);
        const stops = Array.from({ length: 13 }, (_, index) => {
            const step = (fromTop ? index : 12 - index) / 12;
            const distance = step * extent;
            // Logistic approximation of the Gaussian tail of the blurred spread.
            const alpha = 1 / (1 + Math.exp(1.7 * (distance - spread) / (radius / 2)));
            return { value: { ...color, a: api.round(color.a * alpha, 4) }, token: null };
        });
        frame.height = api.round(extent, 2);
        if (fromBottom) {
            frame.y = api.round(frame.y - extent, 2);
        }
        frame.effects = [];
        frame.fills = [ { type: 'GRADIENT_LINEAR', stops, transform: [ [ 0, 1, 0 ], [ -1, 0, 1 ] ] } ];
        api.applied(el, 'zero-height clipped shadow → editable edge fade');
    },
});
