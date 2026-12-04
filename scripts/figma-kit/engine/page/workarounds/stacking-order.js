(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'stacking-order',
    title: 'Sibling stacking order',
    order: 90,
    css: 'Flex and grid items can change order; positioned descendants can paint in an ancestor stacking context.',
    figma: 'Auto layout follows CSS flex order. Measured layers are sorted by stack level, then CSS order. A positioned child can be lifted past a non-stacking wrapper without changing its measured position.',
    why: 'Figma paints layers in tree order and has neither CSS order nor descendant z-index.',
    limits: 'Lifts one level in measured frames, only to clear an earlier overlapping layer at the same or a lower positive stack level. A clipped wrapper is bypassed only if the child already clips inside it.',

    children({ el, children, measured, lift }, api) {
        const parentDisplay = getComputedStyle(el).display;
        const ordered = /^(inline-)?flex$/.test(parentDisplay) || measured && /^(inline-)?grid$/.test(parentDisplay);
        const items = ordered ? [ ...children ].sort((a, b) => getComputedStyle(a).order - getComputedStyle(b).order) : children;
        if (!measured) {
            if (items.some((child, index) => child !== children[index])) {
                api.applied(el, 'CSS flex order → auto-layout layer order');
            }
            return items;
        }
        const zIndex = (child) => {
            const cs = getComputedStyle(child);
            const applicable = cs.position !== 'static' || ordered;
            return applicable && cs.zIndex !== 'auto' ? Number(cs.zIndex) || 0 : 0;
        };
        const overlaps = (a, b) => a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top;
        const clips = (style) => [ style.overflowX, style.overflowY ].some((value) => value !== 'visible');
        const protectedLayer = '[data-figma-component], [data-figma-instance], [data-figma-slot], [data-figma-unwrap]';
        const stack = [];
        const blockers = [];
        const add = (child, level) => {
            stack.push({ child, level });
            if (level > 0) {
                blockers.push({ level, rect: child.getBoundingClientRect() });
            }
        };
        for (const child of items) {
            const level = zIndex(child);
            add(child, level);
            if (level || !blockers.length || child.matches(protectedLayer)) {
                continue;
            }
            const cs = getComputedStyle(child);
            if (![ 'relative', 'static' ].includes(cs.position) || cs.opacity !== '1' || cs.isolation !== 'auto'
                || cs.transform !== 'none' || cs.filter !== 'none' || cs.backdropFilter !== 'none' || cs.mixBlendMode !== 'normal'
                || cs.clipPath !== 'none' || cs.maskImage !== 'none' || cs.contain !== 'none' || cs.willChange !== 'auto'
                || [ cs.translate, cs.rotate, cs.scale, cs.perspective ].some((value) => value !== 'none')
                || cs.containerType !== 'normal' || cs.display === 'contents') {
                continue;
            }
            const bounds = child.getBoundingClientRect();
            for (const nested of child.children) {
                const nestedStyle = getComputedStyle(nested);
                const z = Number(nestedStyle.zIndex);
                if (nestedStyle.position === 'static' || z <= 0 || !Number.isFinite(z)) {
                    continue;
                }
                const rect = nested.getBoundingClientRect();
                if (!blockers.some((entry) => entry.level <= z && overlaps(rect, entry.rect))) {
                    continue;
                }
                const edges = [ 'Top', 'Right', 'Bottom', 'Left' ];
                const safelyClipped = [ nestedStyle.overflowX, nestedStyle.overflowY ].every((value) => value !== 'visible')
                    && cs.borderRadius === '0px' && edges.every((edge) => cs[`border${edge}Width`] === '0px')
                    && rect.left >= bounds.left - 0.01 && rect.right <= bounds.right + 0.01
                    && rect.top >= bounds.top - 0.01 && rect.bottom <= bounds.bottom + 0.01;
                if ((!clips(cs) || safelyClipped) && !nested.matches(protectedLayer) && lift(nested)) {
                    add(nested, z);
                }
            }
        }
        const sorted = stack.sort((a, b) => a.level - b.level).map(({ child }) => child);
        if (sorted.some((child, index) => child !== children[index])) {
            api.applied(el, 'CSS stacking order → measured layer order');
        }
        return sorted;
    },
});
