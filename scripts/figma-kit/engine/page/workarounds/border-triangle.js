(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'border-triangle',
    title: 'Border triangles',
    order: 21,
    css: 'An empty, square-cornered box with four solid borders, three transparent and one visible, whose borders fill the box.',
    figma: 'An editable vector with the visible border geometry and its declared color token when available.',
    why: 'Figma side strokes are rectangular and cannot reproduce the diagonal joins of a CSS border triangle.',
    limits: 'Only empty, unpainted boxes with a fully collapsed inner area and no shadows are converted. The vector is fixed at the measured size.',

    normalize({ elements, declared }, api) {
        const sides = [ 'top', 'right', 'bottom', 'left' ];
        elements.forEach((el) => {
            if (!el.isConnected || el.closest('svg') || el.children.length || el.textContent.trim()) {
                return;
            }
            const cs = getComputedStyle(el);
            const widths = sides.map((side) => api.px(cs.getPropertyValue(`border-${side}-width`)));
            const colors = sides.map((side) => api.toRGBA(cs.getPropertyValue(`border-${side}-color`)));
            const visible = colors.map((color, i) => color?.a > 0 ? i : -1).filter((i) => i >= 0);
            const rect = el.getBoundingClientRect();
            if (cs.display === 'none' || cs.transform !== 'none' || cs.boxShadow !== 'none'
                || cs.backgroundImage !== 'none' || api.toRGBA(cs.backgroundColor)?.a !== 0
                || sides.some((side, i) => widths[i] <= 0 || !colors[i]
                    || cs.getPropertyValue(`border-${side}-style`) !== 'solid')
                || [ cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius ].some((radius) => api.px(radius) !== 0)
                || visible.length !== 1 || Math.abs(rect.width - widths[1] - widths[3]) > 0.01
                || Math.abs(rect.height - widths[0] - widths[2]) > 0.01) {
                return;
            }
            const [ top, right, bottom, left ] = widths;
            const w = rect.width;
            const h = rect.height;
            const paths = [
                `M0 0H${w}L${w - right} ${top}L${left} ${top}Z`,
                `M${w} 0V${h}L${w - right} ${h - bottom}L${w - right} ${top}Z`,
                `M${w} ${h}H0L${left} ${h - bottom}L${w - right} ${h - bottom}Z`,
                `M0 ${h}V0L${left} ${top}L${left} ${h - bottom}Z`,
            ];
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
            svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
            path.setAttribute('d', paths[visible[0]]);
            path.style.setProperty('fill', 'currentColor');
            svg.appendChild(path);
            const styles = Object.fromEntries([ ...cs ].map((name) => [ name, cs.getPropertyValue(name) ]));
            [ ...el.attributes ].forEach((attr) => svg.setAttribute(attr.name, attr.value));
            Object.entries(styles).forEach(([ name, value ]) => svg.style.setProperty(name, value));
            svg.style.setProperty('border', '0', 'important');
            svg.style.setProperty('padding', '0', 'important');
            svg.style.setProperty('width', `${w}px`, 'important');
            svg.style.setProperty('height', `${h}px`, 'important');
            svg.style.setProperty('color', cs.getPropertyValue(`border-${sides[visible[0]]}-color`), 'important');
            const id = el.getAttribute('data-fk-id');
            const decl = declared[id] || api.synthDeclared[id] || {};
            const border = decl[`border-${sides[visible[0]]}-color`];
            const color = border?.value.toLowerCase() === 'currentcolor' ? decl.color : border;
            api.declare(svg, 'color', color || { value: styles.color, token: null, alpha: null });
            el.replaceWith(svg);
            api.applied(svg, 'CSS border triangle → vector', svg.getAttribute('class') || svg.getAttribute('data-figma-name'));
        });
    },
});
