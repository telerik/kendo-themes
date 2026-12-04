import { useLayoutEffect, useRef, useState } from 'react';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';
import { renderSmartBox, smartBoxViews } from './smart-box-examples';
import './smart-box.css';

function positionSegmentedThumbs(root: HTMLElement) {
    const originals = new Map<HTMLElement, Map<string, { value: string; priority: string }>>();
    const writtenStyles = new Map<HTMLElement, string | null>();

    function write(node: HTMLElement, values: Record<string, string>) {
        let properties = originals.get(node);
        if (!properties) {
            properties = new Map();
            originals.set(node, properties);
        }

        for (const [property, value] of Object.entries(values)) {
            if (!properties.has(property)) {
                properties.set(property, {
                    value: node.style.getPropertyValue(property),
                    priority: node.style.getPropertyPriority(property),
                });
            }
            if (node.style.getPropertyValue(property) !== value) {
                node.style.setProperty(property, value);
            }
        }
        writtenStyles.set(node, node.getAttribute('style'));
    }

    function pixels(value: string) {
        const result = parseFloat(value);
        if (!Number.isFinite(result)) {
            throw new Error(`SmartBox positioning requires a resolved pixel length, got "${value}"`);
        }
        return result;
    }

    function coordinates(container: HTMLElement, node: HTMLElement) {
        const style = getComputedStyle(container);
        const bounds = container.getBoundingClientRect();
        const box = node.getBoundingClientRect();
        const borderBox = style.boxSizing === 'border-box';
        const width = pixels(style.width) + (borderBox ? 0
            : pixels(style.paddingLeft) + pixels(style.paddingRight) + pixels(style.borderLeftWidth) + pixels(style.borderRightWidth));
        const scaleX = bounds.width / width;
        if (!Number.isFinite(scaleX) || scaleX <= 0) {
            throw new Error('SmartBox positioning needs a measurable, positive-width segmented control');
        }
        return {
            x: (box.left - bounds.left) / scaleX - pixels(style.borderLeftWidth) + container.scrollLeft,
            width: box.width / scaleX,
        };
    }

    function position() {
        root.querySelectorAll<HTMLElement>('.k-segmented-control').forEach((control) => {
            if (!control.getClientRects().length) {
                return;
            }

            const thumb = control.querySelector<HTMLElement>(':scope > .k-segmented-control-thumb');
            const selected = control.querySelector<HTMLElement>(':scope > .k-segmented-control-button.k-selected');
            if (!thumb) {
                throw new Error('A SmartBox SegmentedControl requires its native thumb');
            }
            if (!selected) {
                write(thumb, { display: 'none' });
                return;
            }
            write(thumb, { display: '' });
            if (thumb.offsetParent !== control) {
                throw new Error('A SmartBox segmented thumb must be positioned inside its control');
            }

            const box = coordinates(control, selected);
            write(thumb, { transition: 'none', left: `${box.x}px`, width: `${box.width}px` });
        });
    }

    function restore() {
        originals.forEach((properties, node) => properties.forEach(({ value, priority }, property) =>
            node.style.setProperty(property, value, priority)));
    }

    return { position, restore, writtenStyles };
}

export default function SmartBoxFigmaPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const mountedPage = pageRef.current;
        if (!mountedPage) {
            throw new Error('SmartBox positioning requires its mounted page');
        }
        const root: HTMLDivElement = mountedPage;
        const doc = root.ownerDocument;
        const browserWindow = doc.defaultView;
        if (!browserWindow) {
            throw new Error('SmartBox positioning requires a browser window');
        }
        const view = browserWindow;

        let disposed = false;
        let failed = false;
        let positioned = false;
        let frame: number | undefined;
        root.dataset.figmaReady = 'pending';
        const thumbPositioning = positionSegmentedThumbs(root);

        function fail(error: unknown) {
            if (!disposed) {
                failed = true;
                root.dataset.figmaReady = 'error';
                setPositioningError(error instanceof Error ? error : new Error(String(error)));
            }
        }

        function position() {
            const pendingStyles = [...doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]')]
                .some(link => !link.disabled && (!link.media || view.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || pendingStyles || doc.fonts.status !== 'loaded' || !root.getBoundingClientRect().width) {
                return;
            }

            try {
                thumbPositioning.position();
                if (doc.fonts.status === 'loaded') {
                    positioned = true;
                    root.dataset.figmaReady = 'true';
                } else {
                    root.dataset.figmaReady = positioned ? 'false' : 'pending';
                }
            } catch (error) {
                fail(error);
            }
        }

        function schedule() {
            if (disposed || failed) {
                return;
            }
            root.dataset.figmaReady = positioned ? 'false' : 'pending';
            if (frame === undefined) {
                frame = view.requestAnimationFrame(() => {
                    frame = undefined;
                    position();
                });
            }
        }

        const observed = new Set<Element>();
        const resize = new ResizeObserver(schedule);

        function observeGeometry() {
            const targets = new Set<Element>([
                root,
                ...root.querySelectorAll('.k-segmented-control, .k-segmented-control-button'),
            ]);
            observed.forEach((node) => {
                if (!targets.has(node)) {
                    resize.unobserve(node);
                    observed.delete(node);
                }
            });
            targets.forEach((node) => {
                if (!observed.has(node)) {
                    resize.observe(node);
                    observed.add(node);
                }
            });
        }

        const mutation = new MutationObserver((records) => {
            if (records.every(record => record.type === 'attributes' && record.attributeName === 'style' &&
                record.target instanceof HTMLElement &&
                thumbPositioning.writtenStyles.get(record.target) === record.target.getAttribute('style'))) {
                return;
            }
            observeGeometry();
            schedule();
        });
        mutation.observe(root, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['class', 'style'],
        });

        const theme = new MutationObserver(schedule);
        for (let ancestor = root.parentElement; ancestor; ancestor = ancestor.parentElement) {
            theme.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style', 'dir'] });
        }
        theme.observe(doc.head, { subtree: true, childList: true, characterData: true, attributes: true });

        doc.fonts.addEventListener('loading', schedule);
        doc.fonts.addEventListener('loadingdone', schedule);
        doc.fonts.addEventListener('loadingerror', fontError);
        root.addEventListener('scroll', schedule, true);
        doc.addEventListener('load', schedule, true);
        doc.addEventListener('error', stylesheetError, true);

        function fontError() {
            fail(new Error('SmartBox positioning could not load its fonts'));
        }

        function stylesheetError(event: Event) {
            if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`SmartBox positioning could not load stylesheet: ${event.target.href}`));
            }
        }

        observeGeometry();
        if (doc.fonts.status === 'loaded') {
            position();
        } else {
            void doc.fonts.ready.then(schedule, fail);
        }

        return () => {
            disposed = true;
            if (frame !== undefined) {
                view.cancelAnimationFrame(frame);
            }
            resize.disconnect();
            mutation.disconnect();
            theme.disconnect();
            doc.fonts.removeEventListener('loading', schedule);
            doc.fonts.removeEventListener('loadingdone', schedule);
            doc.fonts.removeEventListener('loadingerror', fontError);
            root.removeEventListener('scroll', schedule, true);
            doc.removeEventListener('load', schedule, true);
            doc.removeEventListener('error', stylesheetError, true);
            thumbPositioning.restore();
            root.dataset.figmaReady = 'false';
        };
    }, []);

    if (positioningError) {
        throw positioningError;
    }

    return (
        <Page ref={pageRef} name="SmartBox page" gap={96} data-figma-ready="pending">
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    style={{
                        width: 497,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1>SmartBox</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/conversational-ui/smart-box/">
                        Documentation
                    </a>
                    <p>
                        The PromptBox component captures, displays, and submits user prompts or messages.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="SmartBox" layout="grid" columns={4} gap={32}>
                {smartBoxViews.map((view) => (
                    <Example key={view.name} label={view.name}>
                        <Frame name={`${view.name} example`} style={{ display: 'block', width: 400 }}>
                            {renderSmartBox(view)}
                        </Frame>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
