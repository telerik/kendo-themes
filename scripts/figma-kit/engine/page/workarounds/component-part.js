(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'component-part',
    title: 'Exporting a compound component part',
    order: 1,
    layer: true,
    css: 'A real compound spec renders several parts inside the CSS context that styles them.',
    figma: 'A template can export one descendant as its component root with data-figma-component-part, or reference a component on a descendant with data-figma-instance-part. The source wrapper stays as CSS context. A presented set of parts is drawn above its context frames.',
    why: 'Reimplementing the part bypasses the spec, while exporting a wrapper with hidden siblings can crop margins or introduce unwanted instance layers.',
    limits: 'The selector must match exactly one descendant. Only the corresponding export annotations move; native markup, styles and state forwarding are unchanged.',

    transfer(root, selector, attributes, api) {
        const matches = root.querySelectorAll(selector);
        if (matches.length !== 1) {
            throw new Error(`Component part "${selector}" must match exactly one descendant, got ${matches.length}`);
        }
        const [ part ] = matches;
        attributes.forEach((attribute) => {
            if (root.hasAttribute(attribute)) {
                part.setAttribute(attribute, root.getAttribute(attribute));
                root.removeAttribute(attribute);
            }
        });
        api.applied(part, `exported part → ${selector}`, root.className);
    },

    prepare({ root }, api) {
        const selector = root.getAttribute('data-figma-component-part');
        if (selector) {
            this.transfer(root, selector, [ 'data-figma-component', 'data-figma-variant' ], api);
            root.querySelector(selector).setAttribute('data-fk-component-part', '');
        }
        root.querySelectorAll('[data-figma-instance-part]').forEach((instance) => {
            this.transfer(instance, instance.getAttribute('data-figma-instance-part'), [
                'data-figma-name', 'data-figma-instance', 'data-figma-instance-variant', 'data-figma-instance-external',
                'data-figma-instance-key', 'data-figma-swap', 'data-figma-expose',
            ], api);
        });
    },
});
