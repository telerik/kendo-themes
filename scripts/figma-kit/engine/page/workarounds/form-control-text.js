(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'form-control-text',
    title: 'Text of form controls',
    order: 5,
    css: 'The text an `<input>` or `<textarea>` shows: its `value`, or its `placeholder` in the `::placeholder` color when empty.',
    figma: 'A sibling `<span>` with the control\'s computed styles and that text takes its place; the control itself is hidden. Single-line values remain unwrapped and use editable Figma ellipsis when requested by CSS, otherwise they are clipped. Its `data-figma-*` annotations (name, text property) move to the span.',
    why: 'A form control has no text content or children, so extraction found no text at all: the field rendered empty in Figma.',
    limits: 'Text-like types only (not checkbox, radio, file, color, range…); `password` is skipped. A placeholder color is raw (the `::placeholder` rule is not read for tokens); the value keeps the control\'s own tokens. Multi-line wrapping of a `textarea` follows its computed width.',

    normalize({ elements, declared }, api) {
        const TYPES = new Set([ 'text', 'search', 'email', 'url', 'tel', 'number', '' ]);
        elements.forEach((el) => {
            const tag = el.tagName.toLowerCase();
            if (tag !== 'input' && tag !== 'textarea') {
                return;
            }
            if (tag === 'input' && !TYPES.has((el.getAttribute('type') || '').toLowerCase())) {
                return;
            }
            const cs = getComputedStyle(el);
            if (cs.display === 'none') {
                return;
            }
            const empty = !el.value;
            const text = empty ? el.getAttribute('placeholder') || '' : el.value;
            if (!text) {
                return;
            }
            const id = `${el.getAttribute('data-fk-id')}::text`;
            const span = document.createElement('span');
            span.setAttribute('data-fk-id', id);
            if (tag === 'input') {
                span.setAttribute('data-fk-single-line-control', '');
            }
            [ ...el.attributes ].filter((a) => a.name.startsWith('data-figma-')).forEach((a) => {
                span.setAttribute(a.name, a.value);
                el.removeAttribute(a.name);
            });
            span.className = el.className;
            [ ...cs ].filter((prop) => !prop.startsWith('outline') && prop !== 'box-shadow').forEach((prop) => {
                span.style.setProperty(prop, cs.getPropertyValue(prop));
            });
            span.style.setProperty('white-space', tag === 'textarea' ? 'pre-wrap' : 'pre');
            span.textContent = text;
            api.synthDeclared[id] = { ...(declared[el.getAttribute('data-fk-id')] || {}) };
            if (empty) {
                const placeholder = getComputedStyle(el, '::placeholder').color;
                span.style.setProperty('color', placeholder);
                api.synthDeclared[id].color = { value: placeholder, token: null, alpha: null };
            }
            el.parentNode.insertBefore(span, el);
            el.style.setProperty('display', 'none', 'important');
            api.applied(el, `${empty ? 'placeholder' : 'value'} "${text}" → text`, tag);
        });
    },
});
