(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'svg-text',
    title: 'SVG font and text baseline',
    css: 'Chart labels can inherit their fonts from CSS and use hanging or centered baselines.',
    figma: 'Copy the resolved font to SVG attributes and express simple labels using an alphabetic baseline at the browser-measured position.',
    why: 'Figma can ignore the original baseline, default to a smaller font when no size attribute is present, and import numeric font weights as Regular.',
    limits: 'Baseline conversion applies to single-run text with a single y coordinate; text paths and per-character coordinates keep their SVG markup. Non-Regular start-aligned labels with a fill marker also receive the native font style, without changing centered or end-aligned anchoring.',

    svgElement({ source, target, style }, api) {
        if (source.localName !== 'text' && source.localName !== 'tspan') {
            return undefined;
        }
        target.setAttribute('font-family', style.fontFamily);
        target.setAttribute('font-size', String(api.px(style.fontSize)));
        target.setAttribute('font-weight', style.fontWeight);
        target.setAttribute('font-style', style.fontStyle);

        const baseline = style.dominantBaseline;
        if (source.localName !== 'text' || source.childElementCount || !source.textContent.trim()
            || [ 'auto', 'alphabetic' ].includes(baseline) || style.display === 'none'
            || [ source.x, source.y, source.dx, source.dy, source.rotate ].some(({ baseVal }) => baseVal.numberOfItems > 1)) {
            return undefined;
        }
        const y = source.y.baseVal.numberOfItems ? source.y.baseVal.getItem(0).value : 0;
        const originalTop = source.getBBox().y;
        const previous = source.getAttribute('style');
        let alphabeticTop;
        try {
            source.setAttribute('style', `${source.style.cssText} dominant-baseline: alphabetic !important;`);
            alphabeticTop = source.getBBox().y;
        } finally {
            if (previous === null) {
                source.removeAttribute('style');
            } else {
                source.setAttribute('style', previous);
            }
        }
        target.setAttribute('y', String(api.round(y + originalTop - alphabeticTop, 3)));
        target.setAttribute('dominant-baseline', 'alphabetic');
        api.applied(source, `${baseline} baseline to measured alphabetic baseline`);
        const font = api.fontOf(style);
        return style.textAnchor === 'start' && font.style !== 'Regular' ? { font } : undefined;
    },
});
