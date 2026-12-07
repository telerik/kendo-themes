(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'set-layer-order',
    title: 'Component sets above context',
    order: 95,
    css: 'A specimen has a painted context host behind the component itself.',
    figma: 'When a set is marked `data-figma-set-on-top`, its native set is placed above the retained scene context.',
    why: 'Extracting variants into a Figma set otherwise places the original context over the components.',
    limits: 'Opt-in on the set container; scene layers are retained and only the set moves above them.',

    layers({ el, frame, presentation }, api) {
        if (!presentation || !el.hasAttribute('data-figma-set-on-top')) {
            return;
        }
        const sets = frame.children.filter((child) => child.type === 'SET');
        if (sets.length) {
            frame.children = [ ...frame.children.filter((child) => child.type !== 'SET'), ...sets ];
            api.applied(el, 'component set above retained context');
        }
    },
});
