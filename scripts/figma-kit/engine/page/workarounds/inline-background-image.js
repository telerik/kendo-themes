(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'inline-background-image',
    title: 'Inline background images',
    kind: 'Native paint conversion',
    css: 'A single embedded CSS background image used as a repeating tile or stretched to the box.',
    figma: 'An image paint at the CSS tile scale, or a stretched paint. An aligned, full-size negative-z pseudo-element contributes its paints below the host paints.',
    why: 'Transparency patterns and no-color marks are visible CSS backgrounds, not solid fills or DOM images.',
    limits: 'PNG tiles at natural size or contain, top-left or centered; full-box PNG or SVG at top-left. Only embedded images are decoded.',

    url(cs) {
        return /^url\("(data:image\/(?:png;base64|svg\+xml[^,]*),.*)"\)$/.exec(cs.backgroundImage)?.[1];
    },

    async loadPaints({ elements }) {
        this.images = new Map();
        const urls = new Set(elements.map((el) => this.url(getComputedStyle(el))).filter(Boolean));
        await Promise.all([ ...urls ].map(async (url) => {
            const image = new Image();
            image.src = url;
            await image.decode();
            let src = url;
            if (url.startsWith('data:image/svg+xml')) {
                const canvas = document.createElement('canvas');
                canvas.width = image.naturalWidth;
                canvas.height = image.naturalHeight;
                canvas.getContext('2d').drawImage(image, 0, 0);
                src = canvas.toDataURL('image/png');
            }
            this.images.set(url, { src, image, width: image.naturalWidth, height: image.naturalHeight });
        }));
    },

    backgroundPaint({ el, cs, rect }, api) {
        const image = this.images?.get(this.url(cs));
        if (!image) {
            return null;
        }
        const atOrigin = /^0(?:px|%) 0(?:px|%)$/.test(cs.backgroundPosition);
        const { src, width, height } = image;
        if (atOrigin && cs.backgroundSize === '100% 100%') {
            api.applied(el, 'stretched inline background → image paint');
            return [ { type: 'IMAGE', src, mode: 'STRETCH' } ];
        }
        if (cs.backgroundRepeat !== 'repeat' || ![ 'auto', 'contain' ].includes(cs.backgroundSize)) {
            return null;
        }
        const scalingFactor = cs.backgroundSize === 'contain' ? Math.min(rect.width / width, rect.height / height) : 1;
        if (scalingFactor <= 0 || !atOrigin && cs.backgroundPosition !== '50% 50%') {
            return null;
        }
        let tile = src;
        if (!atOrigin) {
            const phase = (size, dimension) => ((size / scalingFactor - dimension) / 2 % dimension + dimension) % dimension;
            const x = phase(rect.width, width);
            const y = phase(rect.height, height);
            if (x || y) {
                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const context = canvas.getContext('2d');
                for (const left of [ x - width, x ]) {
                    for (const top of [ y - height, y ]) {
                        context.drawImage(image.image, left, top);
                    }
                }
                tile = canvas.toDataURL('image/png');
            }
        }
        api.applied(el, 'repeating inline background → tiled image paint');
        return [ { type: 'IMAGE', src: tile, mode: 'TILE', scalingFactor } ];
    },

    layers({ el, frame, cs }, api) {
        if (cs.zIndex !== 'auto' || cs.isolation === 'isolate' || cs.opacity !== '1' || cs.transform !== 'none') {
            return;
        }
        const underlay = [ ...el.children ].find((child) =>
            child.getAttribute('data-fk-pseudo') === '::before' && Number(getComputedStyle(child).zIndex) < 0);
        const node = underlay && frame.children.find((child) => child.name === 'before' && child.fills?.some((fill) => fill.type === 'IMAGE'));
        if (node?.visible && node.opacity === 1 && !node.children.length && !node.effects.length && !node.strokes
            && node.x === 0 && node.y === 0 && node.width === frame.width && node.height === frame.height
            && Object.keys(frame.radius).every((corner) => node.radius[corner].value === frame.radius[corner].value)) {
            frame.fills.unshift(...node.fills);
            frame.children.splice(frame.children.indexOf(node), 1);
            api.applied(el, 'negative-z image pseudo-element → background underlay');
        }
    },
});
