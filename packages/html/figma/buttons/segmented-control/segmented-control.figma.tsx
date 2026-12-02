import { useLayoutEffect, useRef, useState } from 'react';
import { SegmentedControl, SegmentedControlButton } from '../../../src/segmented-control';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const sizes = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
] as const;

const contents = [
    { label: 'Icon & Text', icon: true, text: true },
    { label: 'Text Only', icon: false, text: true },
    { label: 'Icon Only', icon: true, text: false },
] as const;

const states = [
    { value: 'Normal', label: 'Normal', props: {} },
    { value: 'Hover', label: 'Hover', props: { hover: true } },
    { value: 'Focus', label: 'Focus', props: { focus: true } },
    { value: 'Selected', label: 'Selected', props: { selected: true } },
    { value: 'Hover Focus', label: 'Hover-Focus', props: { hover: true, focus: true } },
    { value: 'Selected Focus', label: 'Selected-Focus', props: { selected: true, focus: true } },
    { value: 'Disabled', label: 'Disabled', props: { disabled: true } },
] as const;

const containerStates = states.slice(0, 4);

// The native specs expose control/button identities and string text, not the old `Icon`/`sparkles` and `_Base Button Label` leaf annotations.
// The hidden `Number`/`Show Number` branch and thumb `data-figma-unwrap` are likewise unsupported and intentionally omitted.

export default function SegmentedControlFigmaPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        function requirePage(page: HTMLDivElement | null): HTMLDivElement {
            if (!page) {
                throw new Error('SegmentedControl positioning requires its mounted page');
            }
            return page;
        }
        function requireWindow(window: Window | null): Window {
            if (!window) {
                throw new Error('SegmentedControl positioning requires a browser window');
            }
            return window;
        }

        const root = requirePage(pageRef.current);
        const doc = root.ownerDocument;
        const browser = requireWindow(doc.defaultView);

        let disposed = false;
        let failed = false;
        let positioned = false;
        let frame: number | undefined;
        const originalStyles = new Map<HTMLElement, Map<string, { value: string; priority: string }>>();
        const writtenStyles = new Map<HTMLElement, string | null>();
        root.dataset.figmaReady = 'pending';

        // AutoKit starts capture after the browser thumb settles, then moves it into the exported segment.
        const capturing = () => doc.documentElement.hasAttribute('data-fk-capture');

        function write(node: HTMLElement, values: Record<string, string>) {
            let originals = originalStyles.get(node);
            if (!originals) {
                originals = new Map();
                originalStyles.set(node, originals);
            }
            for (const [property, value] of Object.entries(values)) {
                if (!originals.has(property)) {
                    originals.set(property, {
                        value: node.style.getPropertyValue(property),
                        priority: node.style.getPropertyPriority(property),
                    });
                }
                const current = node.style.getPropertyValue(property);
                if (value === '') {
                    if (current) {
                        node.style.removeProperty(property);
                    }
                } else if (current !== value) {
                    node.style.setProperty(property, value);
                }
            }
            writtenStyles.set(node, node.getAttribute('style'));
        }

        function pixels(value: string) {
            const result = parseFloat(value);
            if (!Number.isFinite(result)) {
                throw new Error(`SegmentedControl positioning requires a resolved pixel length, got "${value}"`);
            }
            return result;
        }

        function positionThumbs() {
            const controls = [...root.querySelectorAll<HTMLElement>('.k-segmented-control')];
            if (controls.length !== 66) {
                throw new Error(`SegmentedControl page requires 66 native controls; found ${controls.length}`);
            }

            controls.forEach(control => {
                if (!control.getClientRects().length) {
                    throw new Error('SegmentedControl examples must remain measurable in the page');
                }
                const thumb = control.querySelector<HTMLElement>(':scope > .k-segmented-control-thumb');
                const selected = control.querySelector<HTMLElement>(':scope > .k-segmented-control-button.k-selected');
                if (!thumb) {
                    throw new Error('A SegmentedControl requires its native thumb');
                }
                if (!selected) {
                    write(thumb, { display: 'none' });
                    return;
                }
                write(thumb, { display: '' });
                if (thumb.offsetParent !== control) {
                    throw new Error('A SegmentedControl thumb must be positioned inside its native group');
                }

                const style = getComputedStyle(control);
                const bounds = control.getBoundingClientRect();
                const borderBox = style.boxSizing === 'border-box';
                const width = pixels(style.width) + (borderBox ? 0
                    : pixels(style.paddingLeft) + pixels(style.paddingRight) +
                        pixels(style.borderLeftWidth) + pixels(style.borderRightWidth));
                const scaleX = bounds.width / width;
                if (!Number.isFinite(scaleX) || scaleX <= 0) {
                    throw new Error('SegmentedControl thumb positioning needs a measurable, positive-size group');
                }
                const selectedBounds = selected.getBoundingClientRect();
                const left = (selectedBounds.left - bounds.left) / scaleX -
                    pixels(style.borderLeftWidth) + control.scrollLeft;
                const thumbWidth = selectedBounds.width / scaleX;
                if (![left, thumbWidth].every(Number.isFinite) || thumbWidth <= 0) {
                    throw new Error('SegmentedControl thumb positioning needs finite coordinates and positive width');
                }
                write(thumb, { transition: 'none', left: `${left}px`, width: `${thumbWidth}px` });
            });
        }

        function fail(error: unknown) {
            if (!disposed) {
                failed = true;
                root.dataset.figmaReady = 'error';
                setPositioningError(error instanceof Error ? error : new Error(String(error)));
            }
        }

        function position() {
            const pendingStyles = [...doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]')]
                .some(link => !link.disabled && (!link.media || browser.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || capturing() || pendingStyles || doc.fonts.status !== 'loaded' ||
                !root.getBoundingClientRect().width) {
                return;
            }
            try {
                positionThumbs();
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
            if (disposed || failed || capturing()) {
                return;
            }
            root.dataset.figmaReady = positioned ? 'false' : 'pending';
            if (frame === undefined) {
                frame = browser.requestAnimationFrame(() => {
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
            observed.forEach(node => {
                if (!targets.has(node)) {
                    resize.unobserve(node);
                    observed.delete(node);
                }
            });
            targets.forEach(node => {
                if (!observed.has(node)) {
                    resize.observe(node);
                    observed.add(node);
                }
            });
        }

        const mutation = new MutationObserver(records => {
            if (capturing() || records.every(record => record.type === 'attributes' && record.attributeName === 'style' &&
                record.target instanceof HTMLElement &&
                writtenStyles.get(record.target) === record.target.getAttribute('style'))) {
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
            attributeFilter: ['class', 'style', 'dir'],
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
            fail(new Error('SegmentedControl positioning could not load its fonts'));
        }
        function stylesheetError(event: Event) {
            if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`SegmentedControl positioning could not load stylesheet: ${event.target.href}`));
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
                browser.cancelAnimationFrame(frame);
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
            originalStyles.forEach((properties, node) => properties.forEach(({ value, priority }, property) => {
                if (value) {
                    node.style.setProperty(property, value, priority);
                } else {
                    node.style.removeProperty(property);
                }
            }));
            root.dataset.figmaReady = 'false';
        };
    }, []);

    if (positioningError) {
        throw positioningError;
    }

    return (
        <Page ref={pageRef} name="SegmentedControl page" gap={96} data-figma-ready="pending">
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
                    <h1>SegmentedControl</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/buttons/segmentedcontrol">
                        Documentation
                    </a>
                    <p>
                        A SegmentedControl is a UI component that presents a small set of mutually exclusive options,
                        allowing users to select exactly one option at a time.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="Segment" layout="row" gap={48}>
                {sizes.map(({ value: size, label: sizeLabel }) => (
                    <Column key={size} name={`${sizeLabel} Segment variants`} gap={24}>
                        <LayoutGrid columns={3} gap={24}>
                            {contents.map(({ label: content, icon, text }) => (
                                <Example
                                    key={`${size}-${content}`}
                                    label={`${sizeLabel} - Solid / ${content}`}
                                    gap={16}
                                >
                                    <Column gap={12}>
                                        {states.map(({ value: state, label, props: stateProps }) => (
                                            <Example key={`${size}-${content}-${state}`} label={label}>
                                                <SegmentedControl size={size} data-figma-unwrap="">
                                                    <SegmentedControlButton
                                                        {...stateProps}
                                                        data-figma-component="Segment"
                                                        data-figma-variant={`Size=${sizeLabel}, Content=${content}, State=${state}`}
                                                        icon={icon ? 'sparkles' : undefined}
                                                        aria-label={content === 'Icon Only' ? 'Sparkles' : undefined}
                                                        text={text ? (state === 'Focus' ? 'Focus' : 'Label') : undefined}
                                                    />
                                                </SegmentedControl>
                                            </Example>
                                        ))}
                                    </Column>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Column>
                ))}
            </ComponentSet>

            <ComponentSet name="SegmentedControl" layout="row" gap={32}>
                {sizes.map(({ value: size, label: sizeLabel }) => (
                    <Example key={`container-${size}`} label={sizeLabel}>
                        <SegmentedControl
                            data-figma-component="SegmentedControl"
                            data-figma-variant={`SegmentedControl=${sizeLabel}`}
                            data-figma-slot-inside="SegmentedControl Slot"
                            size={size}
                        >
                            {containerStates.map(({ value: state, props: stateProps }) => (
                                <SegmentedControlButton
                                    key={`${size}-${state}`}
                                    {...stateProps}
                                    icon="sparkles"
                                    data-figma-name="Segment"
                                    data-figma-instance="Segment"
                                    data-figma-instance-variant={`Size=${sizeLabel}, Content=Icon & Text, State=${state}`}
                                    text={state}
                                />
                            ))}
                        </SegmentedControl>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
