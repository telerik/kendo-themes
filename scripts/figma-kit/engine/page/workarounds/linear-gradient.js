(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'linear-gradient',
    title: 'Horizontal background fades',
    kind: 'Native paint conversion',
    css: '`linear-gradient(to left/right, color, color)` at the default background size and position, including a transparent endpoint.',
    figma: 'An editable horizontal gradient fill with two stops. Authored color tokens bind to their corresponding stops.',
    why: 'A gradient-only background has no solid color for the extractor to pick up, leaving the layer invisible.',
    limits: 'A single CSS gradient with two unpositioned stops. Tiled gradients are handled separately.',

    backgroundPaint({ r, el, cs }, api) {
        const match = /^linear-gradient\(to (left|right),\s*(.+)\)$/.exec(cs.backgroundImage);
        if (!match || cs.backgroundSize !== 'auto' || cs.backgroundPosition !== '0% 0%') {
            return null;
        }
        const colors = api.splitTopLevel(match[2], /,/);
        if (colors.length !== 2 || colors.some((color) => api.splitTopLevel(color).length !== 1)) {
            return null;
        }
        if (match[1] === 'left') {
            colors.reverse();
        }
        const declared = r.decl['background-image']?.gradientStops;
        const stops = colors.map((color, i) => r.color('background-image', color, true, declared?.[i] ?? null));
        if (stops.some((stop) => !stop)) {
            return null;
        }
        // Match CSS's premultiplied transparent endpoint rather than fading through black.
        stops.forEach((stop, i) => {
            if (!stop.token && stop.value.a === 0) {
                stop.value = { ...stops[1 - i].value, a: 0 };
            }
        });
        api.applied(el, `linear-gradient(to ${match[1]}) → native fill`);
        return [ { type: 'GRADIENT_LINEAR', stops } ];
    },
});
