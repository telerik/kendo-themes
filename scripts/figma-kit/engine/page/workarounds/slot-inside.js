(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'slot-inside',
    title: 'Slot around a component\'s children (`data-figma-slot-inside`)',
    order: 3,
    css: 'A container lays out its children itself (`.k-chip-list`, `.k-segmented-control`: flex with a gap). The kit puts them in a slot layer (`ChipList Slot`) inside the component.',
    figma: 'The children move into a new frame named after the attribute, with the container\'s flex layout and its gap (token kept). The frame is the slot (`data-figma-slot`); the container keeps its padding, fill and border and holds only the slot.',
    why: 'A slot is a layer of its own in Figma. A wrapper in the template markup would break the theme\'s child selectors (`.k-chip-list > .k-chip`) and lose the container\'s gap.',
    limits: 'The children\'s computed styles are pinned inline to preserve styles from direct-child selectors. The slot hugs its content unless an in-flow child grows to fill the parent.',

    normalize({ declared }, api) {
        document.querySelectorAll('[data-figma-slot-inside]').forEach((el, n) => {
            const name = el.getAttribute('data-figma-slot-inside');
            const cs = getComputedStyle(el);
            const children = [ ...el.children ];
            const grows = cs.display.includes('flex') && children.some((child) => {
                const style = getComputedStyle(child);
                return Number(style.flexGrow) > 0 && ![ 'absolute', 'fixed' ].includes(style.position)
                    && ![ 'none', 'contents' ].includes(style.display);
            });
            const subtree = children.flatMap((c) => [ c, ...c.querySelectorAll('*') ]).filter((e) => !e.closest('svg') || e.tagName.toLowerCase() === 'svg');
            const before = subtree.map((e) => {
                const ecs = getComputedStyle(e);
                return Object.fromEntries([ ...ecs ].map((prop) => [ prop, ecs.getPropertyValue(prop) ]));
            });
            const slot = document.createElement('div');
            const id = `slot-inside-${n}`;
            slot.setAttribute('data-fk-id', id);
            slot.setAttribute('data-figma-name', name);
            slot.setAttribute('data-figma-slot', name);
            const layout = [ 'flex-direction', 'flex-wrap', 'align-items', 'justify-content', 'row-gap', 'column-gap' ];
            slot.style.setProperty('display', 'flex');
            if (grows) {
                slot.style.setProperty('flex-grow', '1');
            }
            layout.forEach((prop) => slot.style.setProperty(prop, cs.getPropertyValue(prop)));
            // The slot takes the container's gap with its token; the container has one child left.
            const decl = declared[el.getAttribute('data-fk-id')] || {};
            api.synthDeclared[id] = Object.fromEntries([ 'row-gap', 'column-gap' ].filter((prop) => decl[prop]).map((prop) => [ prop, decl[prop] ]));
            [ 'row-gap', 'column-gap' ].forEach((prop) => {
                el.style.setProperty(prop, '0px', 'important');
                api.rawDeclared(el, prop, '0px');
            });
            children.forEach((c) => slot.appendChild(c));
            el.appendChild(slot);
            subtree.forEach((e, i) => {
                const after = getComputedStyle(e);
                Object.entries(before[i]).forEach(([ prop, value ]) => {
                    if (after.getPropertyValue(prop) !== value) {
                        e.style.setProperty(prop, value, 'important');
                    }
                });
            });
            api.applied(el, `${children.length} children → slot "${name}"${decl['column-gap'] && decl['column-gap'].token ? ` (gap ${decl['column-gap'].token})` : ''}`);
        });
    },
});
