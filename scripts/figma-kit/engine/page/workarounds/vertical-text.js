(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'vertical-text',
    title: 'Sideways text in vertical writing mode',
    order: 55,
    css: '`writing-mode: vertical-lr` or `vertical-rl` with sideways glyphs (e.g. the percentage in a vertical ProgressBar).',
    figma: 'An editable horizontal text layer rotated a quarter turn clockwise. Its inline start and line box come from the measured browser geometry, so overlapping copies still align across a clip.',
    why: 'Figma text has no CSS writing mode. An unrotated label is wider than the vertical track and gets clipped.',
    limits: 'Single left-to-right lines in measured frames only. Supports `text-orientation: sideways` or ASCII text in `mixed` mode; upright and mixed-script runs are not rotated.',

    geometry({ el, cs, rect, common, textOffset }, api) {
        if (common.type !== 'TEXT' || !textOffset || !cs.writingMode.startsWith('vertical-') || cs.direction !== 'ltr'
            || !(cs.textOrientation === 'sideways' || cs.textOrientation === 'mixed' && /^[\x20-\x7e]+$/.test(common.characters))) {
            return {};
        }
        api.applied(el, 'single sideways line → rotated editable text');
        return {
            verticalText: true,
            x: common.x,
            y: textOffset.y,
            width: rect.height,
            height: rect.width,
            ...(cs.lineHeight === 'normal' ? { lineHeight: rect.width } : {}),
        };
    },
});
