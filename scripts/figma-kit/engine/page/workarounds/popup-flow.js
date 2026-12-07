(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'popup-flow',
    title: 'Popup flowed in place',
    order: 70,
    kind: 'runtime',
    layer: true,
    css: 'A popup\'s animation container (`.k-animation-container`) and the FAB\'s item popup (`.k-fab-popup`) are absolutely positioned, anchored to their trigger.',
    figma: 'The container is flowed in place (`position: relative; overflow: visible`; `static` for the FAB popup), so the popup follows its trigger in the component.',
    why: 'Figma has no anchored positioning. A floating popup would overlap its siblings and take no part in the layout.',
    limits: 'Flowed popups always follow their trigger. Use data-figma-preserve-popup-position on a measured specimen to keep its native animation container anchored out of flow.',

    prepare({ root }, api) {
        root.querySelectorAll('.k-fab-popup').forEach((el) => {
            if ([ 'absolute', 'fixed' ].includes(getComputedStyle(el).position)) {
                el.style.setProperty('position', 'static');
                api.applied(el, 'absolutely positioned FAB popup → in flow');
            }
        });
        // The container around the root too, when the root is the popup itself (the Popup template).
        const around = root.parentElement && root.parentElement.closest('.k-animation-container');
        [ ...(around ? [ around ] : []), ...root.querySelectorAll('.k-animation-container') ].forEach((el) => {
            if (el.closest('[data-figma-preserve-popup-position]')) {
                return;
            }
            const floating = [ 'absolute', 'fixed' ].includes(getComputedStyle(el).position);
            el.style.setProperty('position', 'relative');
            el.style.setProperty('overflow', 'visible');
            if (floating) {
                api.applied(el, 'absolutely positioned popup container → in flow');
            }
            // In CSS the popup's block margin (`margin-block: spacing-0.5`) collapses out of its wrapper and is part of
            // the container's box. The wrapper takes it over, so the `margin` workaround turns it into space.
            const inner = el.querySelector(':scope > .k-child-animation-container');
            const popup = inner && inner.querySelector(':scope > .k-popup');
            if (popup) {
                const margins = [ 'top', 'bottom' ].map((side) => [ side, api.px(getComputedStyle(popup).getPropertyValue(`margin-${side}`)) ]);
                if (margins.some(([ , px ]) => px > 0)) {
                    margins.forEach(([ side, px ]) => {
                        popup.style.setProperty(`margin-${side}`, '0px', 'important');
                        inner.style.setProperty(`margin-${side}`, `${px}px`, 'important');
                    });
                    el.style.setProperty('display', 'flex');
                    el.style.setProperty('flex-direction', 'column');
                    el.style.setProperty('align-items', 'flex-start');
                    api.applied(popup, `block margin (${margins.map(([ side, px ]) => `${side} ${px}px`).join(', ')}) → moved to the popup wrapper`);
                }
            }
        });
    },
});
