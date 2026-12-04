(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'block-flow',
    title: 'Non-collapsing block flow (`data-figma-block-flow`)',
    order: 2,
    css: 'A padded block container stacks block children, whose margins do not collapse into the container or each other.',
    figma: 'A vertical auto layout, retaining the source padding and child margins. The margin workaround then maps those margins to Figma.',
    why: 'Figma has no CSS block flow. Making the source a flex box in the template changes its CSS before extraction; this conversion belongs in normalization instead.',
    limits: 'Explicitly annotated block containers only. Both block edges must contain margins with padding or a border; negative and collapsing sibling margins, floats and mixed inline/block content are rejected.',

    normalize({ elements }, api) {
        elements.filter((el) => el.hasAttribute('data-figma-block-flow')).forEach((el) => {
            const cs = getComputedStyle(el);
            const children = [ ...el.children ].filter((child) => {
                const style = getComputedStyle(child);
                return style.display !== 'none' && ![ 'absolute', 'fixed' ].includes(style.position);
            });
            const styles = children.map((child) => getComputedStyle(child));
            const contains = (side) => api.px(cs.getPropertyValue(`padding-${side}`)) + api.px(cs.getPropertyValue(`border-${side}-width`)) > 0;
            const mixedText = [ ...el.childNodes ].some((node) => node.nodeType === Node.TEXT_NODE && node.textContent.trim());
            const unsupported = cs.display !== 'block' || !contains('top') || !contains('bottom') || mixedText
                || styles.some((style) => style.display !== 'block' || style.float !== 'none' || style.clear !== 'none' || api.px(style.marginTop) < 0 || api.px(style.marginBottom) < 0)
                || styles.some((style, index) => index > 0 && api.px(styles[index - 1].marginBottom) > 0 && api.px(style.marginTop) > 0);
            if (unsupported) {
                throw new Error(`data-figma-block-flow on "${el.getAttribute('data-figma-name') || el.className}" requires non-collapsing block children.`);
            }
            el.style.setProperty('display', 'flex', 'important');
            el.style.setProperty('flex-direction', 'column', 'important');
            api.applied(el, `${children.length} non-collapsing block children → vertical auto layout`);
        });
    },
});
