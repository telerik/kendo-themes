(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'translucency',
    title: 'Translucency',
    order: 60,
    css: 'A background declared through `--kendo-translucency-base` (`k-translucency-bg()`), usually with `backdrop-filter: k-translucency-blur(n)`.',
    figma: [
        'A `Translucency` layer (blur) holding a `Tint` whose opacity is bound to the translucency knob.',
        'Both are absolute, stretched and inset by the border width, with the inner radius:',
        '- `Translucency`: an unbound hairline fill (alpha 0.0001) and the backdrop blur as a plain background blur, 2 × CSS.',
        '- `Tint`: the base color at 100%, its layer opacity bound to the library variable `translucency/opacity` (`--kendo-translucency-opacity`).',
        'The host has no fill and keeps its `Elevation/N` style; the shadow is cast from the Translucency layer\'s hairline fill.',
    ].join('\n'),
    why: 'Figma can bind a layer\'s opacity but not a paint\'s, a layer\'s opacity also fades its own blur, and an opaque fill hides the blur. So tint and blur can\'t share a layer, and one knob (`kendo-translucency-opacity`) drives every translucent surface (D16, F18).',
    limits: [
        'The knob is a library variable computed from `--kendo-translucency-base` (100% − base); the theme has no such token.',
        'The blur has no variable (the theme has no blur token).',
        'The hairline fill must stay unbound: a bound paint\'s opacity follows the variable\'s alpha.',
        'An empty, transparent, negative-z-index pseudo-element covering the surface can supply its blur instead of the host. Its DOM stays unchanged; extraction folds that blur into Translucency and omits the redundant layer.',
    ].join('\n'),

    normalize({ elements, declared }, api) {
        elements.forEach((el) => {
            const background = declared[el.getAttribute('data-fk-id')]?.['background-color']?.value || '';
            const cs = getComputedStyle(el);
            if (!background.includes('--kendo-translucency-base') || api.blurOf(cs)) {
                return;
            }
            const rect = el.getBoundingClientRect();
            const left = api.px(cs.borderLeftWidth);
            const top = api.px(cs.borderTopWidth);
            const width = rect.width - left - api.px(cs.borderRightWidth);
            const height = rect.height - top - api.px(cs.borderBottomWidth);
            const candidates = [ ...el.children ].filter((child) => {
                const style = getComputedStyle(child);
                const box = child.getBoundingClientRect();
                return child.hasAttribute('data-fk-pseudo') && !child.children.length && !child.textContent.trim()
                    && style.position === 'absolute' && Number(style.zIndex) < 0 && style.opacity === '1' && api.blurOf(style) > 0
                    && (api.toRGBA(style.backgroundColor)?.a || 0) === 0 && style.backgroundImage === 'none' && style.boxShadow === 'none'
                    && [ 'top', 'right', 'bottom', 'left' ].every((side) => api.px(style.getPropertyValue(`border-${side}-width`)) === 0)
                    && Math.abs(box.left - rect.left - left) < 0.05 && Math.abs(box.top - rect.top - top) < 0.05
                    && Math.abs(box.width - width) < 0.05 && Math.abs(box.height - height) < 0.05;
            });
            if (candidates.length === 1) {
                const [ pseudo ] = candidates;
                const blur = api.blurOf(getComputedStyle(pseudo));
                el.setAttribute('data-fk-backdrop-blur', String(blur));
                pseudo.setAttribute('data-figma-unwrap', '');
                api.applied(el, `covering pseudo-element blur(${blur}px) → Translucency blur (source DOM unchanged)`);
            }
        });
    },

    /** Figma needs a fill above 0% to render a background blur or cast a shadow; this one is invisible. */
    HAIRLINE_ALPHA: 0.0001,

    surface({ r, el, cs, rect, bg }, api) {
        const declared = r.decl['background-color'] ? r.decl['background-color'].value : '';
        if (!bg || !declared.includes('--kendo-translucency-base')) {
            return null;
        }
        const { px, round } = api;
        const baseToken = (/var\((--kendo-color-[\w-]+)/.exec(declared) || [])[1] || null;
        const opaque = { ...bg.value, a: 1 };
        const base = baseToken && api.roundColor(api.toRGBA(`var(${baseToken})`));
        const matches = base && [ 'r', 'g', 'b' ].every((k) => Math.abs(base[k] - opaque[k]) < 1.5 / 255);
        if (!matches) {
            r.raw('background-color', `${declared} (Translucency base)`);
        }
        const border = (side) => (cs[`border${side}Style`] === 'none' ? 0 : px(cs[`border${side}Width`]));
        const [ top, right, bottom, left ] = [ 'Top', 'Right', 'Bottom', 'Left' ].map(border);
        const inner = (prop, a, b) => {
            const value = Math.max(0, px(cs[prop]) - Math.max(a, b));
            if (value) {
                r.raw(`${prop} (Translucency, inner)`, `${value}px`);
            }
            return { value, token: null };
        };
        const blur = api.blurOf(cs) || Number(el.getAttribute('data-fk-backdrop-blur'));
        if (blur) {
            r.raw('backdrop-filter (Translucency)', `blur(${blur}px)`);
        }
        api.applied(el, `translucent background (${Math.round(bg.value.a * 100)}%) + blur(${blur}px) → Translucency layer (blur) holding a Tint (opacity bound to the translucency knob)`);
        const width = round(rect.width - left - right, 2);
        const height = round(rect.height - top - bottom, 2);
        const radius = {
            topLeft: inner('borderTopLeftRadius', top, left),
            topRight: inner('borderTopRightRadius', top, right),
            bottomRight: inner('borderBottomRightRadius', bottom, right),
            bottomLeft: inner('borderBottomLeftRadius', bottom, left),
        };
        const zero = () => ({ value: 0, token: null });
        const layer = (name, props) => ({
            type: 'FRAME',
            name,
            visible: true,
            opacity: 1,
            absolute: true,
            constraints: 'STRETCH',
            textProperty: null,
            boolProperty: null,
            instanceOf: null,
            defines: false,
            swapProperty: null,
            exposed: false,
            strokes: null,
            radius,
            padding: { top: zero(), right: zero(), bottom: zero(), left: zero() },
            layout: { mode: 'NONE' },
            minSize: { width: 0, height: 0 },
            grow: false,
            sizing: { horizontal: 'FIXED', vertical: 'FIXED' },
            width,
            height,
            effects: [],
            children: [],
            ...props,
        });
        return layer('Translucency', {
            x: left,
            y: top,
            fills: [ { value: { ...opaque, a: this.HAIRLINE_ALPHA }, token: null } ],
            effects: blur ? [ { type: 'BACKGROUND_BLUR', radius: blur * 2 } ] : [],
            children: [ layer('Tint', {
                x: 0,
                y: 0,
                fills: [ { value: opaque, token: matches ? baseToken : null } ],
                layerOpacity: { value: round(bg.value.a), token: '--kendo-translucency-opacity' },
            }) ],
        });
    },
});
