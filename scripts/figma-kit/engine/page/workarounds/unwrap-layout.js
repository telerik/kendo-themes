(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'unwrap-layout',
    title: 'Layout of unwrapped boxes',
    order: 30,
    css: 'A spec wrapper the kit has no layer for (`data-figma-unwrap`, e.g. `.k-menu-group`) lays out its children itself (`gap: var(--kendo-spacing-0\\.5)`).',
    figma: 'The children are lifted into the parent frame, and the wrapper\'s main-axis gap moves onto the parent, keeping its token.',
    why: 'Without a layer of its own, the wrapper\'s gap (and any other box property) is lost and the children sit closer than in the browser.',
    limits: 'Only a flex wrapper that is its parent\'s single in-flow child, along the parent\'s main axis, with no gap on the parent. Padding, borders and fills on the wrapper are not carried over: those cases are logged and stay lost.',

    normalize({ elements, declared }, api) {
        const sides = [ 'top', 'right', 'bottom', 'left' ];
        elements.filter((el) => el.hasAttribute('data-figma-unwrap')).forEach((el) => {
            const cs = getComputedStyle(el);
            const parent = el.parentElement;
            if (cs.display === 'none' || !parent) {
                return;
            }
            const box = sides.some((s) => api.px(cs.getPropertyValue(`padding-${s}`)) > 0 || api.px(cs.getPropertyValue(`border-${s}-width`)) > 0)
                || (api.toRGBA(cs.backgroundColor)?.a || 0) > 0;
            if (box) {
                api.applied(el, 'unwrapped box has padding, a border or a fill → lost (not carried over)');
            }
            if (cs.display !== 'flex' && cs.display !== 'inline-flex') {
                return;
            }
            const vertical = cs.flexDirection.startsWith('column');
            const prop = vertical ? 'row-gap' : 'column-gap';
            const gap = api.px(cs.getPropertyValue(prop));
            if (gap <= 0 || el.children.length < 2) {
                return;
            }
            const pcs = getComputedStyle(parent);
            const inFlow = [ ...parent.children ].filter((c) => {
                const ccs = getComputedStyle(c);
                return ccs.display !== 'none' && ccs.position !== 'absolute' && ccs.position !== 'fixed';
            });
            const sameAxis = [ 'flex', 'inline-flex' ].includes(pcs.display) && pcs.flexDirection.startsWith('column') === vertical;
            if (!sameAxis || inFlow.length !== 1 || api.px(pcs.getPropertyValue(prop)) > 0) {
                api.applied(el, `gap ${gap}px on an unwrapped box that isn't its parent's only child along the same axis → lost`);
                return;
            }
            parent.style.setProperty(prop, `${gap}px`, 'important');
            const decl = (declared[el.getAttribute('data-fk-id')] || {})[prop];
            if (decl && decl.token) {
                api.declare(parent, prop, decl);
            } else {
                api.rawDeclared(parent, prop, `${gap}px`);
            }
            api.applied(el, `gap ${gap}px${decl && decl.token ? ` ${decl.token}` : ''} → moved to the parent (unwrapped)`);
        });
    },
});
