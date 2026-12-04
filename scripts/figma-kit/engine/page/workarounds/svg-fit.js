(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'svg-fit',
    title: 'Stretched SVG',
    order: 50,
    css: 'An `<svg>` whose box is stretched by flex (or sized by CSS) while its `viewBox` is drawn fitted (`preserveAspectRatio: meet`).',
    figma: 'The drawn box: the viewBox scaled to fit, centered in the original box. The serialized SVG viewport uses that same fitted size.',
    why: 'Library icon instances in Figma are exactly the drawn size; a stretched box would distort them.',
    limits: 'Skipped for `preserveAspectRatio="none"` and when the difference is under 0.5px.',

    geometry({ el, rect, common }, api) {
        const vb = el.viewBox && el.viewBox.baseVal;
        const aspect = el.getAttribute('preserveAspectRatio') || '';
        if (!vb || !vb.width || !vb.height || aspect.startsWith('none')) {
            return {};
        }
        const scale = Math.min(rect.width / vb.width, rect.height / vb.height);
        const width = api.round(vb.width * scale, 2);
        const height = api.round(vb.height * scale, 2);
        if (Math.abs(width - rect.width) < 0.5 && Math.abs(height - rect.height) < 0.5) {
            return {};
        }
        api.applied(el, 'stretched <svg> box → drawn (viewBox meet) box', el.getAttribute('data-figma-name') || 'svg');
        return {
            width,
            height,
            x: api.round(common.x + (rect.width - width) / 2, 2),
            y: api.round(common.y + (rect.height - height) / 2, 2),
        };
    },
});
