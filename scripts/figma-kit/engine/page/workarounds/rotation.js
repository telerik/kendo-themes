(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'rotation',
    title: 'Rotated layers in measured specimens',
    order: 56,
    css: 'A two-dimensional CSS transform combining a rotation and optional translation.',
    figma: 'An editable layer with its original box and contents, rotated about the CSS transform origin.',
    why: 'The browser bounding box encloses a rotated layer but does not describe its paint or the orientation of its children.',
    limits: 'Only descendant layers in measured specimens, with unscaled ancestors. Skips scale, skew, reflection, 3D and individual transform properties.',

    measure(el, rotations, api) {
        const svg = el.closest('svg');
        if (el.hasAttribute('data-figma-component') || svg && svg !== el) {
            return undefined;
        }
        const cs = getComputedStyle(el);
        if (!cs.transform.startsWith('matrix(') || [ cs.translate, cs.rotate, cs.scale ].some((value) => value !== 'none')) {
            return undefined;
        }
        const { a, b, c, d, e, f } = new DOMMatrixReadOnly(cs.transform);
        const close = (x, y) => Math.abs(x - y) < 0.000002;
        if (close(a, 1) && close(b, 0) || !close(a * a + b * b, 1) || !close(c, -b) || !close(d, a)) {
            return undefined;
        }
        const [ x, y ] = cs.transformOrigin.split(' ').map(api.px);
        const cosine = a / Math.hypot(a, b);
        const sine = b / Math.hypot(a, b);
        rotations.set(el, [
            [ cosine, -sine, api.round(x - cosine * x + sine * y, 2) ],
            [ sine, cosine, api.round(y - sine * x - cosine * y, 2) ],
        ]);
        const properties = [ 'transform', 'transition-property' ];
        const saved = properties.map((name) => [ name, el.style.getPropertyValue(name), el.style.getPropertyPriority(name) ]);
        el.style.setProperty('transition-property', 'none', 'important');
        el.style.setProperty('transform', `matrix(1, 0, 0, 1, ${e}, ${f})`, 'important');
        api.applied(el, 'CSS rotation → native relative transform');
        return () => {
            saved.forEach(([ name, value, priority ]) => {
                if (value) {
                    el.style.setProperty(name, value, priority);
                } else {
                    el.style.removeProperty(name);
                }
            });
        };
    },
});
