(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'svg-mask',
    title: 'SVG image masks',
    order: 11,
    css: 'A solid background painted through a non-repeating inline SVG alpha mask, including a native control\'s materialized indicator.',
    figma: 'The mask becomes an SVG layer painted with the background color and its declared token. Different mask geometries get distinct stable layer names, so base variants can toggle them without overriding vector paths.',
    why: 'Figma cannot draw CSS masks. Reading the authored SVG preserves the real indicator instead of substituting a library icon or rebuilding a control in its template.',
    limits: 'A single data:image/svg+xml mask, alpha or match-source mode, auto size, top-left position and opaque basic SVG shapes. Repeats, luminance masks, gradients, external resources and partial shape opacity fail explicitly rather than silently produce a different indicator.',

    normalize({ declared }, api) {
        document.querySelectorAll('[data-fk-id]').forEach((el) => {
            if (el.closest('svg') || getComputedStyle(el).display === 'none') {
                return;
            }
            const cs = getComputedStyle(el);
            if (cs.maskImage === 'none') {
                return;
            }
            const url = /^url\((?:"([^"]+)"|'([^']+)'|([^)]*))\)$/.exec(cs.maskImage);
            const match = /^(data:image\/svg\+xml(?:;charset=[^;,]+)?(;base64)?),([\s\S]+)$/.exec(url && (url[1] || url[2] || url[3]) || '');
            if (!match || cs.maskRepeat !== 'no-repeat' || cs.maskSize !== 'auto' || cs.maskPosition !== '0% 0%'
                || ![ 'alpha', 'match-source' ].includes(cs.maskMode) || cs.backgroundImage !== 'none') {
                throw new Error(`Unsupported CSS mask on ${el.getAttribute('data-fk-id')}: ${cs.maskImage}`);
            }
            const data = match[3];
            const source = match[2] ? atob(data) : decodeURIComponent(data);
            const doc = new DOMParser().parseFromString(source, 'image/svg+xml');
            const svg = doc.documentElement;
            const allowed = new Set([ 'svg', 'g', 'path', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon' ]);
            if (svg.localName !== 'svg' || doc.querySelector('parsererror')) {
                throw new Error('CSS mask is not valid SVG');
            }
            [ svg, ...svg.querySelectorAll('*') ].forEach((shape) => {
                if (!allowed.has(shape.localName) || [ ...shape.attributes ].some((attr) => /^on/i.test(attr.name) || /href$/i.test(attr.name) || /url\s*\(/i.test(attr.value))) {
                    throw new Error(`Unsupported element or resource in SVG mask: ${shape.localName}`);
                }
                [ 'opacity', 'fill-opacity', 'stroke-opacity' ].forEach((prop) => {
                    const value = shape.style.getPropertyValue(prop) || shape.getAttribute(prop);
                    if (value !== null && value !== '' && Number(value) !== 1) {
                        throw new Error(`Unsupported ${prop} in SVG mask: ${value}`);
                    }
                });
                [ 'fill', 'stroke' ].forEach((prop) => {
                    const paint = shape.style.getPropertyValue(prop) || shape.getAttribute(prop);
                    if (paint && paint !== 'none') {
                        if (!CSS.supports('color', paint) || api.toRGBA(paint)?.a !== 1) {
                            throw new Error(`Unsupported paint in SVG mask: ${paint}`);
                        }
                        shape.setAttribute(prop, 'currentColor');
                        shape.style.removeProperty(prop);
                    }
                });
            });
            svg.setAttribute('fill', svg.getAttribute('fill') || 'currentColor');
            const shapeKey = [ ...svg.outerHTML ].reduce((hash, char) => (Math.imul(hash, 31) + char.charCodeAt(0)) >>> 0, 0).toString(36);
            const styles = Object.fromEntries([ ...cs ].map((name) => [ name, cs.getPropertyValue(name) ]));
            [ ...el.attributes ].forEach((attr) => svg.setAttribute(attr.name, attr.value));
            Object.entries(styles).forEach(([ name, value ]) => svg.style.setProperty(name, value));
            svg.style.setProperty('fill', svg.getAttribute('fill'));
            svg.style.setProperty('stroke', svg.getAttribute('stroke') || 'none');
            svg.style.setProperty('mask-image', 'none');
            svg.style.setProperty('background-color', 'transparent');
            svg.style.setProperty('color', styles['background-color']);
            svg.setAttribute('data-figma-name', `${el.getAttribute('data-figma-name') || 'Mask'} ${shapeKey}`);
            const id = el.getAttribute('data-fk-id');
            const decl = declared[id] || api.synthDeclared[id] || {};
            const background = decl['background-color'];
            const color = background?.value.toLowerCase() === 'currentcolor' ? decl.color : background;
            api.declare(svg, 'color', color || { value: styles['background-color'], token: null, alpha: null });
            api.rawDeclared(svg, 'background-color', 'transparent');
            el.replaceWith(svg);
            api.applied(svg, 'SVG alpha mask → vector in the declared background color', svg.getAttribute('class') || svg.getAttribute('data-figma-name'));
        });
    },
});
