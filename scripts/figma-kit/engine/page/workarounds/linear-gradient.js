(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'linear-gradient',
    title: 'Axis-aligned background gradients',
    kind: 'Native paint conversion',
    css: 'One or more horizontal or vertical `linear-gradient()` backgrounds at their default size and position.',
    figma: 'Editable gradient fills in CSS stacking order. Authored two-stop fade tokens still bind to their corresponding stops.',
    why: 'A gradient-only background has no solid color for the extractor to pick up, leaving the layer invisible.',
    limits: 'Axis keywords and the corresponding 0/90/180/270deg angles. Stops must all be unpositioned or all have ascending percentages from 0% to 100%; tiled and diagonal gradients are handled separately.',

    backgroundPaint({ r, el, cs }, api) {
        const layers = api.splitTopLevel(cs.backgroundImage, /,/);
        const matches = layers.map((layer) => /^linear-gradient\((?:(to (?:left|right|top|bottom)|(?:0|90|180|270)deg),\s*)?(.+)\)$/.exec(layer));
        if (matches.some((match) => !match)
            || api.splitTopLevel(cs.backgroundSize, /,/).some((size) => size !== 'auto')
            || api.splitTopLevel(cs.backgroundPosition, /,/).some((position) => position !== '0% 0%')) {
            return null;
        }
        const gradients = matches.map(([, direction = 'to bottom', list ]) => {
            const axis = { '0deg': 'top', '90deg': 'right', '180deg': 'bottom', '270deg': 'left' }[direction] || direction.slice(3);
            const parsed = api.splitTopLevel(list, /,/).map((item) => {
                const match = /^(.*?)\s+([\d.]+)%$/.exec(item);
                return match ? { color: match[1], position: Number(match[2]) / 100 } : { color: item };
            });
            const positioned = parsed.some(({ position }) => position !== undefined);
            if (parsed.length < 2 || parsed.some(({ color, position }, i) => !CSS.supports('color', color)
                || (positioned && !(position >= (parsed[i - 1]?.position ?? 0) && position <= 1)))) {
                return null;
            }
            const declared = layers.length === 1 ? r.decl['background-image']?.gradientStops : null;
            const reverse = axis === 'left' || axis === 'top';
            const stops = parsed.map(({ color, position }, i) => {
                const stop = r.color('background-image', color, true, declared?.[i] ?? null);
                return stop && (positioned ? { ...stop, position: reverse ? 1 - position : position } : stop);
            });
            if (stops.some((stop) => !stop)) {
                return null;
            }
            if (reverse) {
                stops.reverse();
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
                ...([ 'top', 'bottom' ].includes(axis) ? { transform: [ [ 0, 1, 0 ], [ -1, 0, 1 ] ] } : {}),
            };
        });
        if (gradients.some((gradient) => !gradient)) {
            return null;
        }
        api.applied(el, `${gradients.length} axis-aligned CSS gradient(s) → native fills`);
        return gradients.reverse();
    },
});
