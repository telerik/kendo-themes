(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'absolute',
    title: 'Out of the component\'s flow (`data-figma-absolute`)',
    order: 80,
    kind: 'runtime',
    layer: true,
    css: 'A template marks an element `data-figma-absolute` (an opened popup below its button). In the theme it floats and is anchored to its trigger; `popup-flow` puts it in the flow first.',
    figma: 'The element keeps the place it has in the flow, but becomes an absolute layer (`layoutPositioning: ABSOLUTE`), so the component hugs the rest (the button) and the popup overflows it, as in the hand-made kit.',
    why: 'The kit draws Expanded variants at the trigger\'s size with the popup hanging below. In flow, the popup would set the component\'s size.',
    limits: 'The offset is fixed at extraction: it doesn\'t follow the trigger if the trigger resizes in Figma.',

    prepare({ root }, api) {
        const els = [ ...root.querySelectorAll('[data-figma-absolute]') ];
        if (!els.length) {
            return;
        }
        if (getComputedStyle(root).position === 'static') {
            root.style.setProperty('position', 'relative');
        }
        // The element and the wrappers around it that have no layer of their own (`data-figma-unwrap`, e.g. the
        // popup's animation containers) leave the flow together, top-down, each at the place it had.
        els.forEach((el) => {
            const chain = [ el ];
            while (chain[0].parentElement !== root && chain[0].parentElement.hasAttribute('data-figma-unwrap')) {
                chain.unshift(chain[0].parentElement);
            }
            // Everything is measured before anything moves: taking the first node out of the flow can reflow the
            // root itself (variants in a wrapping row on the layer page).
            let positioned = chain[0].parentElement;
            while (positioned !== root && getComputedStyle(positioned).position === 'static') {
                positioned = positioned.parentElement;
            }
            // Each node's containing block: the nearest positioned ancestor for the first, the previous node after it.
            const blocks = chain.map((node, i) => (i ? chain[i - 1] : positioned));
            const rects = chain.map((node) => node.getBoundingClientRect());
            const boxes = blocks.map((block) => {
                const r = block.getBoundingClientRect();
                return { left: r.left + block.clientLeft, top: r.top + block.clientTop };
            });
            chain.forEach((node, i) => {
                node.style.setProperty('position', 'absolute', 'important');
                node.style.setProperty('margin', '0', 'important');
                node.style.setProperty('right', 'auto', 'important');
                node.style.setProperty('bottom', 'auto', 'important');
                node.style.setProperty('left', `${rects[i].left - boxes[i].left}px`, 'important');
                node.style.setProperty('top', `${rects[i].top - boxes[i].top}px`, 'important');
            });
            const box = root.getBoundingClientRect();
            api.applied(el, `out of the flow at (${Math.round(rects.at(-1).left - box.left)}, ${Math.round(rects.at(-1).top - box.top)})`);
        });
    },
});
