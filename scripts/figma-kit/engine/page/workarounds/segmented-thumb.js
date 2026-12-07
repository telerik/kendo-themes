(window.__fkWorkarounds = window.__fkWorkarounds || []).push({
    id: 'segmented-thumb',
    title: 'Segmented control thumb',
    order: 80,
    kind: 'runtime',
    layer: true,
    css: 'The segmented control\'s runtime slides a thumb over the selected segment. The spec only takes its geometry as a prop, and the thumb animates there with a transition.',
    figma: 'The thumb is placed over the selected segment (`left` / `width` measured from the DOM, `transition: none`). Without a selected segment it is hidden. When a single segment is the component (the container only gives CSS context), the thumb moves inside the selected segment, behind its content, and fills it.',
    why: 'Figma has no runtime. The state "selected" has to be frozen into static geometry.',
    limits: 'Measured in the template\'s render, so it assumes the segments don\'t change size afterwards. Mark the control with `data-figma-static-thumb` to keep its authored thumb geometry instead.',

    prepare({ root }, api) {
        const staticControl = '.k-segmented-control[data-figma-static-thumb]';
        const authoredThumb = '.k-segmented-control-thumb';
        if (root.matches('.k-segmented-control-button')) {
            const control = root.closest('.k-segmented-control');
            const own = !control?.matches(staticControl) && control?.querySelector(authoredThumb);
            if (!own) {
                return;
            }
            if (!root.classList.contains('k-selected')) {
                own.remove();
                api.applied(root, 'segment is not selected → thumb dropped');
                return;
            }
            own.style.transition = 'none';
            own.style.inset = '0';
            own.style.width = '100%';
            own.style.height = '100%';
            // Keeps the thumb behind the segment's content when rendered (layers paint in DOM order in Figma).
            root.style.isolation = 'isolate';
            own.style.zIndex = '-1';
            root.insertBefore(own, root.firstChild);
            api.applied(own, 'thumb moved inside the selected segment, filling it');
            return;
        }
        const thumbs = [ ...root.querySelectorAll(authoredThumb) ];
        const thumb = thumbs.find((candidate) => !candidate.closest(staticControl));
        thumbs.filter((candidate) => candidate.closest(staticControl) && candidate.getBoundingClientRect().width === 0)
            .forEach((candidate) => { candidate.style.display = 'none'; });
        if (!thumb) {
            return;
        }
        const selected = thumb.parentElement.querySelector('.k-segmented-control-button.k-selected');
        if (!selected) {
            thumb.style.display = 'none';
            api.applied(thumb, 'no selected segment → thumb hidden');
            return;
        }
        thumb.style.transition = 'none';
        thumb.style.left = `${selected.offsetLeft}px`;
        thumb.style.width = `${selected.offsetWidth}px`;
        api.applied(thumb, `thumb placed over the selected segment (left ${selected.offsetLeft}px, width ${selected.offsetWidth}px)`);
    },
});
