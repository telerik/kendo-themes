(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'backdrop-blur',
    title: 'Backdrop blur',
    order: 40,
    css: '`backdrop-filter: blur(N)` that is not part of the translucency knob (see `translucency`).',
    figma: 'A `BACKGROUND_BLUR` effect of 2 × N (Figma\'s radius is about twice CSS `blur()`). Over an opaque fill it can never show, so it is dropped and the layer can bind a plain `Elevation/*` style.',
    why: 'The theme sets blur per component (`k-translucency-blur(n)`), not as part of elevation, and has no blur token to bind.',
    limits: 'The blur is a plain effect, never bound to a variable. The 2× factor is an approximation.',

    effects({ el, cs, fill, surface }, api) {
        const blur = api.blurOf(cs);
        if (!blur || surface) {
            return [];
        }
        if (fill && fill.value.a >= 1) {
            api.applied(el, `backdrop-filter blur(${blur}px) over an opaque fill, not tied to translucency → dropped`);
            return [];
        }
        api.applied(el, `backdrop-filter blur(${blur}px) → background blur ${blur * 2}`);
        return [ { type: 'BACKGROUND_BLUR', radius: blur * 2 } ];
    },
});
