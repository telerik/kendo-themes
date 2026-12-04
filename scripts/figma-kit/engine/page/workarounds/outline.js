(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'outline',
    title: 'Outline (focus ring)',
    order: 30,
    css: '`outline` + `outline-offset`, used for focus indication (`focus-indicator($type: "outline")`).',
    figma: [
        'An instance of the private `_Focus Ring` component (page `Utilities`), absolute with STRETCH constraints and normally the last child of the host.',
        'Its box is the host\'s border box grown by `offset + width` on each side, its stroke is the outline (inside: the outline width, and the outline color bound to its declared token), and its radius is the host radius + `offset + width`, as the browser draws it.',
        'The first ring defines the component; every other ring is an instance that overrides size, radius and stroke.',
        'Rings that grow outside the box (offset + width > 0) are named `Focus Ring`, rings inside it `Focus Ring Inset`: an instance can\'t move or resize a nested layer, so unclipped bases keep a separate state layer for each geometry.',
        'When a public variant references a clipped base, an outside ring is an absolute sibling of the clipped instance in the public wrapper. It stretches with the public variant without changing the base\'s clip.',
        'Standalone clipped hosts, including presentation layers, keep their paint and children in a clipped Content frame, with outside rings beside it in an unclipped wrapper.',
    ].join('\n'),
    why: 'Figma has no outline. Faking it with drop shadows needs a fill under the gap (the app surface color), Clip Content and a hairline fill on the host, and is still wrong over any other background. A ring layer keeps the gap truly transparent and inset outlines (negative offset) work the same way.',
    limits: [
        'The radius is derived (host radius + offset + width), so it stays raw.',
        'The width stays raw: `--kendo-focus-outline-width` is only a `var()` fallback, not a `:root` token.',
        'An ancestor clip still applies to the whole host, including its outside ring.',
        'A transparent outline gets no ring: it paints nothing, and a placeholder ring in the base would fix the geometry of the real one.',
    ].join('\n'),

    COMPONENT: '_Focus Ring',
    PAGE: 'Utilities',

    normalize({ elements, declared }, api) {
        elements.forEach((el) => {
            const cs = getComputedStyle(el);
            const width = api.px(cs.outlineWidth);
            // A transparent outline paints nothing (the placeholder some states author), so it gets no ring either.
            const invisible = /^rgba\([^)]*,\s*0\)$/.test(cs.outlineColor) || cs.outlineColor === 'transparent';
            if (cs.display === 'none' || cs.outlineStyle === 'none' || width <= 0 || invisible) {
                return;
            }
            const offset = api.px(cs.outlineOffset);
            const grow = offset + width;
            const border = (side) => (cs[`border${side}Style`] === 'none' ? 0 : api.px(cs[`border${side}Width`]));
            const hostDecl = declared[el.getAttribute('data-fk-id')] || {};
            const id = `${el.getAttribute('data-fk-id')}::focus-ring`;

            const ring = document.createElement('span');
            ring.setAttribute('data-fk-id', id);
            // A ring's geometry can't change inside an instance, so a ring that sits inside the box gets a layer of its own.
            ring.setAttribute('data-figma-name', grow > 0 ? 'Focus Ring' : 'Focus Ring Inset');
            ring.setAttribute('data-figma-define', this.COMPONENT);
            ring.setAttribute('data-figma-define-page', this.PAGE);
            ring.setAttribute('data-fk-constraints', 'STRETCH');
            if (grow > 0) {
                ring.setAttribute('data-fk-outside-outline', '');
            }
            const corner = (c) => `${Math.max(0, api.px(cs[`border${c}Radius`]) + grow)}px`;
            Object.assign(ring.style, {
                position: 'absolute',
                display: 'block',
                boxSizing: 'border-box',
                margin: '0',
                padding: '0',
                top: `${-(border('Top') + grow)}px`,
                right: `${-(border('Right') + grow)}px`,
                bottom: `${-(border('Bottom') + grow)}px`,
                left: `${-(border('Left') + grow)}px`,
                border: `${width}px solid ${cs.outlineColor}`,
                borderTopLeftRadius: corner('TopLeft'),
                borderTopRightRadius: corner('TopRight'),
                borderBottomRightRadius: corner('BottomRight'),
                borderBottomLeftRadius: corner('BottomLeft'),
                background: 'none',
                boxShadow: 'none',
                opacity: '1',
                pointerEvents: 'none',
            });
            api.synthDeclared[id] = Object.fromEntries([ 'top', 'right', 'bottom', 'left' ].flatMap((side) => [
                hostDecl['outline-color'] && [ `border-${side}-color`, hostDecl['outline-color'] ],
                // `--kendo-focus-outline-width` only has a fallback, no `:root` value, so no library variable: raw.
                hostDecl['outline-width'] && [ `border-${side}-width`, { value: hostDecl['outline-width'].value, token: null } ],
            ].filter(Boolean)));
            if (cs.position === 'static') {
                el.style.setProperty('position', 'relative');
            }
            el.style.setProperty('outline', 'none', 'important');
            el.appendChild(ring);
            api.applied(el, `outline ${width}px + offset ${offset}px → Focus Ring instance (stroke ${width}, grown ${grow}px)`);
        });
    },
});
