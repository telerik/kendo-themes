(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'pseudo-element',
    title: 'Pseudo-elements',
    order: 10,
    css: '`::before` / `::after` with generated `content`',
    figma: 'A real child layer, named `before` / `after`, with the pseudo-element\'s computed styles. A native input with generated content becomes a computed-style span only during normalization, so it can hold those layers.',
    why: 'Figma has no pseudo-elements; anything the theme draws with them must exist as a layer to be extracted.',
    limits: 'Only pseudo-elements with generated `content` are materialized. Declared tokens are read from their matched CSS rules. Native-input proxies exist only in the normalized snapshot, never in the template. An element marked `data-figma-no-pseudo` keeps no pseudo-elements.',

    /** Runs first: the other workarounds see the materialized spans. */
    normalize({ elements, declared }, api) {
        const hosts = [];
        elements.forEach((el, index) => {
            if (el.hasAttribute('data-figma-no-pseudo')) {
                el.setAttribute('data-fk-nopseudo', '');
                return;
            }
            const pseudos = [ '::before', '::after' ].flatMap((pseudo) => {
                const cs = getComputedStyle(el, pseudo);
                return cs.content !== 'none' && cs.content !== 'normal' && cs.display !== 'none'
                    ? [ { pseudo, styles: Object.fromEntries([ ...cs ].map((name) => [ name, cs.getPropertyValue(name) ])) } ] : [];
            });
            let host = el;
            if (pseudos.length && el instanceof HTMLInputElement) {
                host = document.createElement('span');
                [ ...el.attributes ].forEach((attr) => host.setAttribute(attr.name, attr.value));
                const cs = getComputedStyle(el);
                [ ...cs ].forEach((name) => host.style.setProperty(name, cs.getPropertyValue(name)));
                el.replaceWith(host);
                elements[index] = host;
                api.applied(host, 'native input → computed-style frame for generated content');
            }
            pseudos.forEach((entry) => hosts.push({ el: host, ...entry }));
        });
        hosts.forEach(({ el, pseudo, styles }) => {
            const span = document.createElement('span');
            Object.entries(styles).forEach(([ name, value ]) => span.style.setProperty(name, value));
            const text = /^"(.*)"$/.exec(styles.content);
            if (text && text[1]) {
                span.textContent = text[1];
            }
            const id = `${el.getAttribute('data-fk-id')}${pseudo}`;
            span.setAttribute('data-fk-id', id);
            span.setAttribute('data-fk-pseudo', pseudo);
            span.setAttribute('data-figma-name', pseudo.replace('::', ''));
            api.synthDeclared[id] = declared[id] || {};
            if (pseudo === '::before') {
                el.prepend(span);
            } else {
                el.append(span);
            }
            el.setAttribute('data-fk-nopseudo', '');
            api.applied(el, `${pseudo} → real <span>`);
        });
        const style = document.createElement('style');
        style.textContent = '[data-fk-nopseudo]::before, [data-fk-nopseudo]::after { display: none !important; }';
        document.head.appendChild(style);
    },
});
