(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'svg-paints',
    title: 'Individual SVG paints and overflow',
    css: 'Inline SVG artwork with independently colored or explicitly annotated paints, and SVG overflow.',
    figma: 'Preserves individual vector paints, their opacity and declared tokens, including scoped aliases to global color tokens, and respects visible SVG overflow.',
    why: 'Figma imports an SVG as a frame of vectors; recoloring the whole frame destroys differently colored shapes.',
    limits: 'Solid paints on basic SVG shapes and text runs are mapped individually. Hidden foreignObjects are omitted; visible foreignObjects and differing individual paints in an instance override fail explicitly. Hidden SVG shapes may be omitted by Figma.',
});
