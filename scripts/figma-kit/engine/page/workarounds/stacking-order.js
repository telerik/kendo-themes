(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'stacking-order',
    title: 'Sibling stacking order',
    order: 90,
    css: 'Positioned siblings and flex or grid items with explicit z-index paint in stacking order, not necessarily DOM order.',
    figma: 'Measured sibling layers are ordered by z-index while retaining their browser positions.',
    why: 'Figma paints layers in tree order and has no CSS z-index.',
    limits: 'Measured frames only; sorts direct siblings, not descendants promoted across stacking contexts.',

    children({ el, children, measured }, api) {
        if (!measured) {
            return children;
        }
        const parentDisplay = getComputedStyle(el).display;
        const zIndex = (child) => {
            const cs = getComputedStyle(child);
            const applicable = cs.position !== 'static' || /^(inline-)?(flex|grid)$/.test(parentDisplay);
            return applicable && cs.zIndex !== 'auto' ? Number(cs.zIndex) || 0 : 0;
        };
        const sorted = [ ...children ].sort((a, b) => zIndex(a) - zIndex(b));
        if (sorted.some((child, index) => child !== children[index])) {
            api.applied(el, 'z-index → measured sibling layer order');
        }
        return sorted;
    },
});
