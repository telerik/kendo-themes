(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'negative-margin',
    title: 'Negative margins',
    order: 20,
    css: 'A negative margin offset by padding on the same side (e.g. `.k-chip-label`: `padding-block: .5em`, `margin-block: -.5em`), which enlarges the hit area without moving the layout.',
    figma: 'Both cancelled: the padding is reduced and the margin raised by the same amount. Uniformly overlapping painted edges become a negative auto layout gap instead.',
    why: 'Figma auto layout has no margins, so the padding would otherwise inflate the layer.',
    limits: 'Component-root margins lie outside the exported box and are not cancelled against its internal padding. Items that overlap their neighbour by one uniform amount on a painted edge (the button group\'s joined borders) are not cancelled but become a negative gap on the parent (all items must overlap equally, no margin on the opposite side). The reduced padding is a raw value (it no longer equals its token). A negative margin without matching padding is taken off the parent\'s padding (also raw) when the item is the first or last one along the main axis, and left alone otherwise. What is left of a negative margin on the first or last flex item (e.g. `.k-menu-button-arrow`: `padding: 0 6px; margin: 0 -10px 0 -6px`) is taken off the parent\'s padding, also raw; a middle item keeps it. An empty zero-size item whose negative margin undoes the parent\'s gap (the toolbar\'s `::before`) is removed. Mark a measured subtree with `data-figma-preserve-negative-margins` when the browser boxes already have the desired positions.',

    normalize({ elements }, api) {
        const preservesMargins = (el) => el.closest('[data-figma-preserve-negative-margins]');
        // The part of a negative margin that padding didn't absorb pulls the item's edge into the parent's padding,
        // which only an outer item along the main axis can do. Returns whether it was taken off.
        const takeFromParent = (el, side, amount, api) => {
            const parent = el.parentElement;
            const pcs = parent && getComputedStyle(parent);
            if (!pcs || ![ 'flex', 'inline-flex' ].includes(pcs.display) || pcs.flexDirection.endsWith('reverse')) {
                return false;
            }
            const row = pcs.flexDirection === 'row';
            const [ first, last ] = row ? [ 'left', 'right' ] : [ 'top', 'bottom' ];
            const flowing = [ ...parent.children ].filter((c) => ![ 'absolute', 'fixed' ].includes(getComputedStyle(c).position) && getComputedStyle(c).display !== 'none');
            const outer = (side === first && flowing[0] === el) || (side === last && flowing[flowing.length - 1] === el);
            const padding = api.px(pcs.getPropertyValue(`padding-${side}`));
            if (!outer || padding < amount) {
                return false;
            }
            const reduced = `${api.round(padding - amount, 3)}px`;
            parent.style.setProperty(`padding-${side}`, reduced, 'important');
            api.rawDeclared(parent, `padding-${side}`, reduced);
            return true;
        };

        // An empty zero-size flex item whose negative margins undo the parent's gap (a `::before` with `margin-left: -8px`
        // next to `gap: 8px`) takes no space at all, so it can go.
        const spaceless = (el, cs) => {
            const parent = el.parentElement;
            const pcs = parent && getComputedStyle(parent);
            if (!pcs || ![ 'flex', 'inline-flex' ].includes(pcs.display) || el.children.length || el.textContent.trim() || cs.position === 'absolute') {
                return false;
            }
            const row = pcs.flexDirection.startsWith('row');
            const size = api.px(row ? cs.width : cs.height);
            const margin = row ? api.px(cs.marginLeft) + api.px(cs.marginRight) : api.px(cs.marginTop) + api.px(cs.marginBottom);
            const gap = api.px(row ? pcs.columnGap : pcs.rowGap);
            return size === 0 && margin < 0 && Math.abs(size + margin + gap) < 0.01;
        };

        // Items that overlap their neighbour by the same amount along a flex parent's main axis, and paint the
        // overlapping edge (`.k-button-group`: `margin-left: -1px` joins the borders), become a negative gap
        // on the parent: padding can't stand in, because it would move the painted edge.
        const overlapped = new Set();
        const paintsEdge = (cs, side) => cs.getPropertyValue(`border-${side}-style`) !== 'none' && api.px(cs.getPropertyValue(`border-${side}-width`)) > 0
            || (api.toRGBA(cs.backgroundColor)?.a || 0) > 0;
        [ ...new Set(elements.map((el) => el.parentElement).filter(Boolean)) ].forEach((parent) => {
            if (preservesMargins(parent)) {
                return;
            }
            const pcs = getComputedStyle(parent);
            if (![ 'flex', 'inline-flex' ].includes(pcs.display) || pcs.flexDirection.endsWith('reverse') || pcs.flexWrap !== 'nowrap') {
                return;
            }
            const row = pcs.flexDirection === 'row';
            const lead = row ? 'left' : 'top';
            const trail = row ? 'right' : 'bottom';
            const flowing = [ ...parent.children ].filter((c) => ![ 'absolute', 'fixed' ].includes(getComputedStyle(c).position) && getComputedStyle(c).display !== 'none');
            const rest = flowing.slice(1);
            const margins = rest.map((c) => api.px(getComputedStyle(c).getPropertyValue(`margin-${lead}`)));
            const clean = flowing.every((c) => api.px(getComputedStyle(c).getPropertyValue(`margin-${trail}`)) === 0) && api.px(getComputedStyle(flowing[0] || parent).getPropertyValue(`margin-${lead}`)) === 0;
            if (flowing.length < 2 || !clean || margins[0] >= 0 || margins.some((m) => m !== margins[0]) || !rest.every((c) => paintsEdge(getComputedStyle(c), lead))) {
                return;
            }
            const gap = api.px(row ? pcs.columnGap : pcs.rowGap);
            parent.setAttribute('data-fk-gap', String(api.round(gap + margins[0], 3)));
            rest.forEach((c) => overlapped.add(c));
            api.applied(parent, `items overlap by ${api.round(-margins[0], 2)}px on painted edges → gap ${api.round(gap + margins[0], 2)}px`);
        });

        // `elements` was listed before the pseudo-elements became spans, so add those.
        [ ...new Set([ ...elements, ...document.querySelectorAll('[data-fk-pseudo]') ]) ].forEach((el) => {
            if (overlapped.has(el) || el.hasAttribute('data-figma-component') || preservesMargins(el)) {
                return;
            }
            const cs = getComputedStyle(el);
            if (spaceless(el, cs)) {
                el.style.setProperty('display', 'none', 'important');
                api.applied(el, 'empty item whose negative margin undoes the parent\'s gap → removed');
                return;
            }
            const cancelled = [];
            [ 'top', 'right', 'bottom', 'left' ].forEach((side) => {
                const margin = api.px(cs.getPropertyValue(`margin-${side}`));
                const padding = api.px(cs.getPropertyValue(`padding-${side}`));
                if (margin >= 0) {
                    return;
                }
                // No padding to offset it: on an outer item the whole margin comes off the parent's padding.
                if (padding <= 0) {
                    if (takeFromParent(el, side, -margin, api)) {
                        el.style.setProperty(`margin-${side}`, '0px', 'important');
                        cancelled.push(`${side} ${api.round(-margin, 2)}px off the parent's padding`);
                    }
                    return;
                }
                const amount = Math.min(padding, -margin);
                const reduced = `${api.round(padding - amount, 3)}px`;
                el.style.setProperty(`padding-${side}`, reduced, 'important');
                api.rawDeclared(el, `padding-${side}`, reduced);
                const left = api.round(margin + amount, 3);
                el.style.setProperty(`margin-${side}`, `${left}px`, 'important');
                cancelled.push(`${side} ${api.round(amount, 2)}px`);
                if (left < 0 && takeFromParent(el, side, -left, api)) {
                    el.style.setProperty(`margin-${side}`, '0px', 'important');
                    cancelled.push(`${side} ${api.round(-left, 2)}px off the parent's padding`);
                }
            });
            if (cancelled.length) {
                api.applied(el, `negative margin offset by padding (${cancelled.join(', ')}) → both cancelled`);
            }
        });
    },
});
