(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'flex-reverse',
    title: 'Reversed flex direction',
    order: 5,
    css: '`flex-direction: row-reverse | column-reverse` draws the children in reverse order (e.g. `.k-fab-item.k-text-left`, `.k-fab-items` in a bottom-positioned FAB).',
    figma: 'The children are reordered in the DOM and the direction becomes `row` / `column`; `justify-content` start and end swap, so the children land where CSS draws them.',
    why: 'Figma auto layout has no reverse direction. Without this, the layers keep source order and the variant looks mirrored. With the real order in the tree, variants that differ only in direction get separate base components (`resolveBaseAxes`).',
    limits: 'Selectors that depend on source order (`:first-child`, `+`) are pinned by restoring the computed styles of the children inline. Layer order (and z-order) follows the visual order, not the markup.',

    normalize({ elements }, api) {
        const flip = { 'flex-start': 'flex-end', 'start': 'end', 'normal': 'flex-end', 'flex-end': 'flex-start', 'end': 'start' };
        elements.forEach((el) => {
            const cs = getComputedStyle(el);
            if (![ 'flex', 'inline-flex' ].includes(cs.display) || !cs.flexDirection.endsWith('-reverse')) {
                return;
            }
            const children = [ ...el.children ];
            const subtree = children.flatMap((c) => [ c, ...c.querySelectorAll('*') ]).filter((e) => !e.closest('svg') || e.tagName.toLowerCase() === 'svg');
            const before = subtree.map((e) => {
                const ecs = getComputedStyle(e);
                return Object.fromEntries([ ...ecs ].map((prop) => [ prop, ecs.getPropertyValue(prop) ]));
            });
            const direction = cs.flexDirection;
            const justify = cs.justifyContent;
            el.style.setProperty('flex-direction', direction.replace('-reverse', ''), 'important');
            el.style.setProperty('justify-content', flip[justify] || justify, 'important');
            children.reverse().forEach((c) => el.appendChild(c));
            subtree.forEach((e, i) => {
                const after = getComputedStyle(e);
                Object.entries(before[i]).forEach(([ prop, value ]) => {
                    if (after.getPropertyValue(prop) !== value) {
                        e.style.setProperty(prop, value, 'important');
                    }
                });
            });
            api.applied(el, `${direction} → ${direction.replace('-reverse', '')} with ${children.length} children reversed${flip[justify] ? `, justify ${justify} → ${flip[justify]}` : ''}`);
        });
    },
});
