(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'margin',
    title: 'Margins on flex items',
    order: 25,
    css: 'A positive margin on a flex item (e.g. `.k-chip-content:first-child { margin-inline-start: var(--kendo-spacing-1) }`).',
    figma: 'On a box that draws nothing (no fill, border, shadow or outline), the margin becomes the box\'s own padding on that side, keeping its token. A painted box (or one with a declared size on that axis) is wrapped in a transparent frame named `Margin` whose padding is the margin, with the token kept.',
    why: 'Figma auto layout has no margins, so the space would be lost. On an invisible box, padding takes the same space and renders the same.',
    limits: 'Only flex parents (block-flow margins collapse). The wrapper costs one extra layer, and it takes over the box\'s flex-grow and align-self. Explicit dimensions lost with direct-child selectors are preserved at their measured values. When the side already has padding, the sum is a raw value on an invisible box. `auto` margins are skipped.',

    normalize({ elements, declared }, api) {
        const sides = [ 'top', 'right', 'bottom', 'left' ];
        const painted = (cs) => (api.toRGBA(cs.backgroundColor)?.a || 0) > 0
            || cs.backgroundImage !== 'none'
            || sides.some((s) => cs.getPropertyValue(`border-${s}-style`) !== 'none' && api.px(cs.getPropertyValue(`border-${s}-width`)) > 0)
            || cs.boxShadow !== 'none'
            || (cs.outlineStyle !== 'none' && api.px(cs.outlineWidth) > 0)
            || (cs.backdropFilter && cs.backdropFilter !== 'none');

        elements.forEach((el) => {
            const parent = el.parentElement;
            const cs = getComputedStyle(el);
            if (!parent || cs.position === 'absolute' || cs.position === 'fixed' || cs.display === 'none') {
                return;
            }
            const pd = getComputedStyle(parent).display;
            if (pd !== 'flex' && pd !== 'inline-flex') {
                return;
            }
            const decl = declared[el.getAttribute('data-fk-id')] || {};
            const margins = sides
                .map((side) => ({ side, px: api.px(cs.getPropertyValue(`margin-${side}`)), decl: decl[`margin-${side}`] }))
                .filter((m) => m.px > 0 && !(m.decl && /^auto$/.test(m.decl.value)));
            if (!margins.length) {
                return;
            }
            const sized = (side) => {
                const d = decl[side === 'left' || side === 'right' ? 'width' : 'height'];
                return d && !/^(auto|fit-content|max-content|min-content)$/.test(d.value);
            };
            if (painted(cs) || margins.some((m) => sized(m.side))) {
                const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' };
                // A negative margin on the opposite side (`.k-fab-icon`: -2px start, +2px end) can't be drawn; the axis
                // keeps its net space on the positive side. The element sits off by that amount, but the neighbours don't move.
                const net = (side) => {
                    const m = margins.find((x) => x.side === side);
                    return m ? api.round(Math.max(0, m.px + Math.min(0, api.px(cs.getPropertyValue(`margin-${opposite[side]}`)))), 3) : 0;
                };
                if (sides.every((side) => net(side) === 0)) {
                    api.applied(el, `margins cancel out per axis (${margins.map((m) => `${m.side} ${api.round(m.px, 2)}px`).join(', ')}) → nothing to draw`);
                    return;
                }
                const id = `${el.getAttribute('data-fk-id')}::margin`;
                const wrapper = document.createElement('span');
                wrapper.setAttribute('data-fk-id', id);
                wrapper.setAttribute('data-figma-name', 'Margin');
                // Selectors with `>` stop matching once the box is wrapped; keep what they gave it.
                const before = Object.fromEntries([ ...cs ].map((prop) => [ prop, cs.getPropertyValue(prop) ]));
                Object.assign(wrapper.style, {
                    display: 'flex',
                    // Same direction as the parent, so a box stretched on the cross axis still stretches.
                    flexDirection: getComputedStyle(el.parentElement).flexDirection,
                    boxSizing: 'border-box',
                    margin: '0',
                    flexGrow: cs.flexGrow,
                    flexShrink: cs.flexShrink,
                    alignSelf: cs.alignSelf,
                    order: cs.order,
                });
                const entries = {};
                sides.forEach((side) => {
                    const m = margins.find((x) => x.side === side);
                    const px = net(side);
                    wrapper.style.setProperty(`padding-${side}`, `${px}px`);
                    if (m && m.decl && px === api.round(m.px, 3)) {
                        entries[`padding-${side}`] = m.decl;
                    } else if (m) {
                        entries[`padding-${side}`] = { value: `${px}px`, token: null, alpha: null };
                    }
                });
                api.synthDeclared[id] = entries;
                el.parentElement.insertBefore(wrapper, el);
                wrapper.appendChild(el);
                margins.forEach((m) => el.style.setProperty(`margin-${m.side}`, '0px', 'important'));
                el.style.setProperty('flex-grow', cs.flexGrow === '0' ? '0' : '1', 'important');
                const after = getComputedStyle(el);
                Object.entries(before).forEach(([ prop, value ]) => {
                    if (!/^(margin|flex-grow|width|height|inline-size|block-size)/.test(prop) && after.getPropertyValue(prop) !== value) {
                        el.style.setProperty(prop, value, 'important');
                    }
                });
                [ 'width', 'height' ].forEach((prop) => {
                    if (decl[prop] && after.getPropertyValue(prop) !== before[prop]) {
                        el.style.setProperty(prop, before[prop], 'important');
                    }
                });
                api.applied(el, `margin on a ${painted(cs) ? 'painted' : 'sized'} box (${margins.map((m) => `${m.side} ${api.round(m.px, 2)}px${m.decl && m.decl.token ? ` ${m.decl.token}` : ''}`).join(', ')}) → wrapped in a transparent frame with that padding`);
                return;
            }
            margins.forEach(({ side, px, decl: m }) => {
                const padding = api.px(cs.getPropertyValue(`padding-${side}`));
                const total = `${api.round(padding + px, 3)}px`;
                el.style.setProperty(`padding-${side}`, total, 'important');
                el.style.setProperty(`margin-${side}`, '0px', 'important');
                if (padding === 0 && m) {
                    api.declare(el, `padding-${side}`, m);
                } else {
                    api.rawDeclared(el, `padding-${side}`, total);
                }
            });
            api.applied(el, `margin → padding (${margins.map((m) => `${m.side} ${api.round(m.px, 2)}px${m.decl && m.decl.token ? ` ${m.decl.token}` : ''}`).join(', ')})`);
        });
    },
});
