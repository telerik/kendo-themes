(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'border-sides',
    title: 'Transparent border sides',
    order: 22,
    css: 'A box with borders of different colors where some sides are transparent (e.g. a flat input: `border-width: 1px 0`, transparent top, colored bottom), kept for layout.',
    figma: 'The transparent sides lose their border and gain the same amount of padding (raw), so the box keeps its size and the one stroke color is the visible side\'s.',
    why: 'A Figma stroke has one color for all its sides, and the extraction took the first side\'s: the visible bottom border came out transparent.',
    limits: 'Only transparent (alpha 0) sides are folded in. Visible sides with different colors are left alone: they keep the first side\'s color.',

    normalize({ elements }, api) {
        const sides = [ 'top', 'right', 'bottom', 'left' ];
        const cap = (s) => s[0].toUpperCase() + s.slice(1);
        elements.forEach((el) => {
            const cs = getComputedStyle(el);
            const active = sides.filter((s) => cs[`border${cap(s)}Style`] !== 'none' && api.px(cs[`border${cap(s)}Width`]) > 0);
            const transparent = active.filter((s) => (api.toRGBA(cs[`border${cap(s)}Color`])?.a ?? 1) === 0);
            if (!transparent.length || transparent.length === active.length) {
                return;
            }
            transparent.forEach((side) => {
                const width = api.px(cs[`border${cap(side)}Width`]);
                const padded = `${api.round(api.px(cs.getPropertyValue(`padding-${side}`)) + width, 3)}px`;
                el.style.setProperty(`border-${side}-style`, 'none', 'important');
                el.style.setProperty(`padding-${side}`, padded, 'important');
                api.rawDeclared(el, `padding-${side}`, padded);
            });
            api.applied(el, `transparent border ${transparent.join(', ')} → padding (the visible side keeps its color)`);
        });
    },
});
