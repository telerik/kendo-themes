import { useLayoutEffect, useRef, useState } from 'react';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';
import {
    dateTimePickerFillModes,
    dateTimePickerSizes,
    dateTimePickerStates,
    renderDateTimePickerExample,
    renderDateTimePickerHeaderControl,
    renderDateTimePickerView,
    renderExpandedDateTimePicker,
} from './date-time-picker-examples';

const description = 'The DateTimePicker enables users to select both date and time from a single control, making it ideal for precise scheduling.';

export default function DateTimePickerPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const page = pageRef.current;
        if (!page) {
            throw new Error('DateTimePicker positioning requires its mounted page');
        }
        const doc = page.ownerDocument;
        const browser = doc.defaultView;
        if (!browser) {
            throw new Error('DateTimePicker positioning requires a browser window');
        }
        const pageRoot = page;
        const browserWindow = browser;
        let disposed = false;
        let failed = false;
        let positioned = false;
        let frame: number | undefined;
        const originals = new Map<HTMLElement, Map<string, { value: string; priority: string }>>();
        const writtenStyles = new Map<HTMLElement, string | null>();

        function pixels(value: string, label: string) {
            const result = Number.parseFloat(value);
            if (!Number.isFinite(result)) {
                throw new Error(`DateTimePicker positioning requires a resolved pixel ${label}, got "${value}"`);
            }
            return result;
        }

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

        function coordinates(container: HTMLElement) {
            const style = browserWindow.getComputedStyle(container);
            const bounds = container.getBoundingClientRect();
            const borderBox = style.boxSizing === 'border-box';
            const width = pixels(style.width, 'width') + (borderBox ? 0
                : pixels(style.paddingLeft, 'left padding') + pixels(style.paddingRight, 'right padding') +
                    pixels(style.borderLeftWidth, 'left border') + pixels(style.borderRightWidth, 'right border'));
            const height = pixels(style.height, 'height') + (borderBox ? 0
                : pixels(style.paddingTop, 'top padding') + pixels(style.paddingBottom, 'bottom padding') +
                    pixels(style.borderTopWidth, 'top border') + pixels(style.borderBottomWidth, 'bottom border'));
            const scaleX = bounds.width / width;
            const scaleY = bounds.height / height;
            if (![scaleX, scaleY].every(scale => Number.isFinite(scale) && scale > 0)) {
                throw new Error('DateTimePicker positioning needs a measurable, positive-size context');
            }
            return {
                scaleY,
                local(node: Element) {
                    const box = node.getBoundingClientRect();
                    return {
                        x: (box.left - bounds.left) / scaleX - pixels(style.borderLeftWidth, 'left border'),
                        y: (box.top - bounds.top) / scaleY - pixels(style.borderTopWidth, 'top border'),
                        width: box.width / scaleX,
                        height: box.height / scaleY,
                    };
                },
            };
        }

        function positionPopups() {
            const examples = pageRoot.querySelectorAll<HTMLElement>(
                '[data-figma-component="DateTimePicker / Expanded"]',
            );
            if (examples.length !== 2) {
                throw new Error(`DateTimePicker requires two expanded examples, found ${examples.length}`);
            }

            examples.forEach(example => {
                const anchor = example.querySelector<HTMLElement>(':scope > .k-datetimepicker');
                const popup = example.querySelector<HTMLElement>(':scope > .k-animation-container');
                if (!anchor || !popup) {
                    throw new Error('An expanded DateTimePicker requires its native input and popup');
                }
                if (popup.offsetParent !== example) {
                    throw new Error('A DateTimePicker popup must use its example as the positioning context');
                }
                if (!popup.offsetWidth || !popup.offsetHeight) {
                    throw new Error('An expanded DateTimePicker popup must have measurable dimensions');
                }

                const context = coordinates(example);
                const anchorBox = context.local(anchor);
                write(popup, {
                    left: `${Math.round(anchorBox.x * 100) / 100}px`,
                    top: `${Math.round((anchorBox.y + anchorBox.height) * 100) / 100}px`,
                });

                const popupBox = context.local(popup);
                const popupBottom = popup.getBoundingClientRect().bottom;
                const anchorBottom = anchor.getBoundingClientRect().bottom;
                const flowSpace = (popupBottom - anchorBottom) / context.scaleY;
                if (!Number.isFinite(flowSpace) || flowSpace <= 0) {
                    throw new Error('A DateTimePicker popup must extend below its input');
                }
                write(example, {
                    'min-width': `${Math.round(popupBox.width * 100) / 100}px`,
                    'padding-bottom': `${Math.round(flowSpace * 100) / 100}px`,
                });
            });
        }

        function positionHeaderThumb() {
            const controls = pageRoot.querySelectorAll<HTMLElement>(
                '[data-figma-name="SegmentedControl"].k-segmented-control',
            );
            if (controls.length !== 1) {
                throw new Error(`DateTimePicker requires one header SegmentedControl, found ${controls.length}`);
            }
            const control = controls.item(0);
            if (!control) {
                throw new Error('DateTimePicker header SegmentedControl is unavailable');
            }
            const thumb = control.querySelector<HTMLElement>(':scope > .k-segmented-control-thumb');
            const selected = control.querySelector<HTMLElement>(
                ':scope > .k-segmented-control-button.k-selected',
            );
            if (!thumb) {
                throw new Error('The DateTimePicker header SegmentedControl requires its native thumb');
            }
            if (!selected) {
                write(thumb, { display: 'none' });
                return;
            }
            write(thumb, { display: '' });
            if (thumb.offsetParent !== control) {
                throw new Error('The DateTimePicker header thumb must use its SegmentedControl as the positioning context');
            }
            const box = coordinates(control).local(selected);
            write(thumb, {
                display: '',
                transition: 'none',
                left: `${Math.round(box.x * 100) / 100}px`,
                width: `${Math.round(box.width * 100) / 100}px`,
            });
        }

        function fail(error: unknown) {
            if (!disposed) {
                failed = true;
                pageRoot.dataset.figmaReady = 'error';
                setPositioningError(error instanceof Error ? error : new Error(String(error)));
            }
        }

        function position() {
            const pendingStyles = [ ...doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]') ]
                .some(link => !link.disabled && (!link.media || browserWindow.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || pendingStyles || doc.fonts.status !== 'loaded' ||
                !pageRoot.getBoundingClientRect().width) {
                return;
            }
            try {
                positionPopups();
                positionHeaderThumb();
                if (doc.fonts.status === 'loaded') {
                    positioned = true;
                    pageRoot.dataset.figmaReady = 'true';
                } else {
                    pageRoot.dataset.figmaReady = positioned ? 'false' : 'pending';
                }
            } catch (error) {
                fail(error);
            }
        }

        function schedule() {
            if (disposed || failed) {
                return;
            }
            pageRoot.dataset.figmaReady = positioned ? 'false' : 'pending';
            if (frame === undefined) {
                frame = browserWindow.requestAnimationFrame(() => {
                    frame = undefined;
                    position();
                });
            }
        }

        const resize = new ResizeObserver(schedule);
        const observed = new Set<Element>();
        function observeGeometry() {
            const targets = new Set<Element>([
                pageRoot,
                ...pageRoot.querySelectorAll(
                    '[data-figma-component="DateTimePicker / Expanded"], .k-datetimepicker, .k-animation-container, ' +
                        '[data-figma-name="SegmentedControl"], .k-segmented-control-button, .k-segmented-control-thumb',
                ),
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
            if (records.every(record => record.type === 'attributes' && record.attributeName === 'style' &&
                record.target instanceof HTMLElement &&
                writtenStyles.get(record.target) === record.target.getAttribute('style'))) {
                return;
            }
            observeGeometry();
            schedule();
        });
        mutation.observe(pageRoot, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: [ 'class', 'style', 'dir', 'data-figma-variant' ],
        });

        const theme = new MutationObserver(schedule);
        for (let ancestor = pageRoot.parentElement; ancestor; ancestor = ancestor.parentElement) {
            theme.observe(ancestor, { attributes: true, attributeFilter: [ 'class', 'style', 'dir' ] });
        }
        theme.observe(doc.head, { subtree: true, childList: true, attributes: true });

        function fontError() {
            fail(new Error('DateTimePicker positioning could not load its fonts'));
        }
        function stylesheetError(event: Event) {
            if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`DateTimePicker positioning could not load stylesheet: ${event.target.href}`));
            }
        }

        doc.fonts.addEventListener('loading', schedule);
        doc.fonts.addEventListener('loadingdone', schedule);
        doc.fonts.addEventListener('loadingerror', fontError);
        doc.addEventListener('load', schedule, true);
        doc.addEventListener('error', stylesheetError, true);
        observeGeometry();
        if (doc.fonts.status === 'loaded') {
            position();
        } else {
            void doc.fonts.ready.then(schedule, fail);
        }

        return () => {
            disposed = true;
            if (frame !== undefined) {
                browserWindow.cancelAnimationFrame(frame);
            }
            resize.disconnect();
            mutation.disconnect();
            theme.disconnect();
            doc.fonts.removeEventListener('loading', schedule);
            doc.fonts.removeEventListener('loadingdone', schedule);
            doc.fonts.removeEventListener('loadingerror', fontError);
            doc.removeEventListener('load', schedule, true);
            doc.removeEventListener('error', stylesheetError, true);
            originals.forEach((properties, node) => properties.forEach(({ value, priority }, property) =>
                node.style.setProperty(property, value, priority)));
            pageRoot.dataset.figmaReady = 'false';
        };
    }, []);

    if (positioningError) {
        throw positioningError;
    }

    return (
        <Page ref={pageRef} name="DateTimePicker page" gap={64} data-figma-ready="pending">
            <PageHeader name="Header" gap={64}>
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1>DateTimePicker</h1>
                    <p>{description}</p>
                </Column>
                <Frame name="SegmentedControl Host" style={{ width: 288, height: 38 }}>
                    {renderDateTimePickerHeaderControl()}
                </Frame>
            </PageHeader>

            <ComponentSet
                name="DateTimePicker"
                layout="grid"
                columns={dateTimePickerFillModes.length}
                gap={32}
                style={{ columnGap: 48 }}
            >
                {dateTimePickerSizes.map(size => (
                    <Frame
                        key={size.label}
                        name={`${size.label} examples`}
                        layout="grid"
                        columns="subgrid"
                        gap={24}
                    >
                        <Frame
                            name={`${size.label} fill modes`}
                            layout="grid"
                            columns="subgrid"
                            gap={48}
                            align="start"
                            style={{ columnGap: 48 }}
                        >
                            {dateTimePickerFillModes.map(fillMode => (
                                <Frame
                                    key={fillMode.label}
                                    name={`${size.label} ${fillMode.label} states`}
                                    layout="grid"
                                    columns="subgrid"
                                    columnSpan={1}
                                    gap={16}
                                >
                                    {dateTimePickerStates.map(state => (
                                        <Example
                                            key={state}
                                            label={`${size.label} / ${fillMode.label} / ${state}`}
                                            gap={8}
                                        >
                                            {renderDateTimePickerExample(size, fillMode, state)}
                                        </Example>
                                    ))}
                                </Frame>
                            ))}
                        </Frame>
                    </Frame>
                ))}
            </ComponentSet>

            <ComponentSet name="DateTimePicker View" layout="row" gap={32}>
                <Example label="DateView">
                    {renderDateTimePickerView('DateView')}
                </Example>
                <Example label="TimeView">
                    {renderDateTimePickerView('TimeView')}
                </Example>
            </ComponentSet>

            <ComponentSet name="DateTimePicker / Expanded" layout="row" gap={48}>
                <Example label="Date">
                    {renderExpandedDateTimePicker('Date')}
                </Example>
                <Example label="Time">
                    {renderExpandedDateTimePicker('Time')}
                </Example>
            </ComponentSet>
        </Page>
    );
}
