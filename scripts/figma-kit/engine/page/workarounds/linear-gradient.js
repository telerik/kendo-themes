(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'linear-gradient',
    title: 'Axis-aligned background gradients',
    kind: 'Native paint conversion',
    css: 'One or more horizontal or vertical `linear-gradient()` backgrounds at their default size and position.',
    figma: 'Editable gradient fills in CSS stacking order. Authored two-stop fade tokens still bind to their corresponding stops.',
    why: 'A gradient-only background has no solid color for the extractor to pick up, leaving the layer invisible.',
    limits: 'Two or more unpositioned color stops per gradient; tiled and diagonal gradients are handled separately.',

    backgroundPaint({ r, el, cs }, api) {
        const layers = api.splitTopLevel(cs.backgroundImage, /,/);
        const matches = layers.map((layer) => /^linear-gradient\((?:to (left|right|top|bottom),\s*)?(.+)\)$/.exec(layer));
        if (matches.some((match) => !match)
            || api.splitTopLevel(cs.backgroundSize, /,/).some((size) => size !== 'auto')
            || api.splitTopLevel(cs.backgroundPosition, /,/).some((position) => position !== '0% 0%')) {
            return null;
        }
        const gradients = matches.map(([, direction = 'bottom', list ]) => {
            const colors = api.splitTopLevel(list, /,/);
            if (colors.length < 2 || colors.some((color) => !CSS.supports('color', color))) {
                return null;
            }
            if (direction === 'left' || direction === 'top') {
                colors.reverse();
            }
            const declared = layers.length === 1 ? r.decl['background-image']?.gradientStops : null;
            const stops = colors.map((color, i) => r.color('background-image', color, true, declared?.[i] ?? null));
            if (stops.some((stop) => !stop)) {
                return null;
            }
            // A transparent endpoint must fade to the adjacent color, not through transparent black.
            if (stops.length === 2) {
                stops.forEach((stop, i) => {
                    if (!stop.token && stop.value.a === 0) {
                        stop.value = { ...stops[1 - i].value, a: 0 };
                    }
                });
            }
            return {
                type: 'GRADIENT_LINEAR', stops,
                ...([ 'top', 'bottom' ].includes(direction) ? { transform: [ [ 0, 1, 0 ], [ -1, 0, 1 ] ] } : {}),
            };
        });
        if (gradients.some((gradient) => !gradient)) {
            return null;
        }
        api.applied(el, `${gradients.length} axis-aligned CSS gradient(s) → native fills`);
        return gradients.reverse();
    },
});
