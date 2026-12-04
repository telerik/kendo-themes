// Clip a tile polygon to one side of the diagonal x - y = limit.
function clipStripe(points, limit, sign) {
    return points.flatMap(([ x, y ], index) => {
        const [ nextX, nextY ] = points[(index + 1) % points.length];
        const a = sign * (x - y - limit);
        const b = sign * (nextX - nextY - limit);
        const segment = a >= 0 ? [ [ x, y ] ] : [];
        if ((a < 0 && b > 0) || (a > 0 && b < 0)) {
            const t = a / (a - b);
            segment.push([ x + (nextX - x) * t, y + (nextY - y) * t ]);
        }
        return segment;
    });
}

(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'striped-background',
    title: 'Tiled stripe background',
    css: 'The 45° hard-stop `striped-gradient()` pattern, repeated in square tiles.',
    figma: 'An editable `Stripes` vector under the content, above the solid track fill. The color follows the declared theme token (including the alpha of a `color-mix`).',
    why: 'Figma cannot repeat a gradient tile as CSS does. Repeating vector paths preserve the painted shape and keep the stripe color bindable.',
    limits: 'Only square, top-left-aligned tiles on a clipped, borderless frame are mapped. The vector represents the source at rest; Figma does not replay the CSS animation or retile on resize.',

    backgroundImage({ r, el, cs, frame }, api) {
        const gradient = /^linear-gradient\(45deg,\s*(.+)\)$/.exec(cs.backgroundImage);
        const size = /^([\d.]+)px \1px$/.exec(cs.backgroundSize);
        if (!gradient || !size || cs.backgroundRepeat !== 'repeat' || !/^0(?:%|px) 0(?:%|px)$/.test(cs.backgroundPosition)
            || !frame.clip || frame.strokes) {
            return null;
        }
        const stops = api.splitTopLevel(gradient[1], /,/);
        const paint = /^(.*) 25%$/.exec(stops[0] || '')?.[1];
        const clear = /^(.*) 25%$/.exec(stops[1] || '')?.[1];
        if (!paint || !clear || api.toRGBA(clear)?.a !== 0 || stops.length !== 7
            || stops[2] !== `${clear} 50%` || stops[3] !== `${paint} 50%`
            || stops[4] !== `${paint} 75%` || stops[5] !== `${clear} 75%` || stops[6] !== clear) {
            return null;
        }
        const tile = Number(size[1]);
        const { width, height } = frame;
        if (tile <= 0 || width <= 0 || height <= 0) {
            return null;
        }
        const color = r.color('background-image', paint, true, r.decl['background-image']?.stripeColor ?? null);
        if (!color || !color.value.a) {
            return null;
        }
        const paths = [];
        for (let y = 0; y < height; y += tile) {
            for (let x = 0; x < width; x += tile) {
                const w = Math.min(tile, width - x);
                const h = Math.min(tile, height - y);
                const box = [ [ 0, 0 ], [ w, 0 ], [ w, h ], [ 0, h ] ];
                // In a square tile a 45° gradient spans x - y from -tile to tile.
                const bands = [ clipStripe(box, -tile / 2, -1), clipStripe(clipStripe(box, 0, 1), tile / 2, -1) ];
                for (const points of bands) {
                    if (points.length >= 3) {
                        paths.push(`M${points.map(([ u, v ]) => `${api.round(x + u)},${api.round(y + v)}`).join('L')}Z`);
                    }
                }
            }
        }
        if (!paths.length) {
            return null;
        }
        api.applied(el, `tiled ${tile}px stripes → static vector`);
        return {
            type: 'SVG', name: 'Stripes', x: 0, y: 0, width, height, absolute: true, visible: true, opacity: 1,
            sizing: { horizontal: 'FIXED', vertical: 'FIXED' },
            svg: `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><path d="${paths.join('')}"/></svg>`,
            color,
        };
    },
});
