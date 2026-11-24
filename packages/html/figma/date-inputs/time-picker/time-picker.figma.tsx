import { useLayoutEffect, useRef, useState } from 'react';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';
import {
    renderBaseNavigationColumn,
    renderBaseNavigationItem,
    renderBaseTimePickerHeader,
    renderNavigationColumn,
    renderNavigationItem,
    renderTimePickerExample,
    renderTimePickerPopup,
    timePickerFillModes,
    timePickerSizes,
    timePickerStates,
    type TimePickerState,
} from './time-picker-examples';

const ordinaryStates = timePickerStates.filter((state): state is Exclude<TimePickerState, 'Expanded'> =>
    state !== 'Expanded',
);

export default function TimePickerPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const page = pageRef.current;
        if (!page) {
            throw new Error('TimePicker positioning requires its mounted page');
        }
        const doc = page.ownerDocument;
        const browser = doc.defaultView;
        if (!browser) {
            throw new Error('TimePicker positioning requires a browser window');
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
                throw new Error(`TimePicker positioning requires a resolved pixel ${label}, got "${value}"`);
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
                throw new Error('TimePicker positioning needs a measurable, positive-size context');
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
            const variants = pageRoot.querySelectorAll<HTMLElement>(
                '[data-figma-component="TimePicker"][data-figma-variant$="State=Expanded"]',
            );
            if (variants.length !== 9) {
                throw new Error(`TimePicker requires nine expanded examples, found ${variants.length}`);
            }

            variants.forEach(variant => {
                const anchor = variant.querySelector<HTMLElement>(':scope > .k-timepicker');
                const popup = variant.querySelector<HTMLElement>(':scope > .k-animation-container');
                if (!anchor || !popup) {
                    throw new Error('An expanded TimePicker requires its native input and popup');
                }
                if (popup.offsetParent !== variant) {
                    throw new Error('A TimePicker popup must use its example as the positioning context');
                }
                if (!popup.offsetWidth || !popup.offsetHeight) {
                    throw new Error('An expanded TimePicker popup must have measurable dimensions');
                }

                const context = coordinates(variant);
                const anchorBox = context.local(anchor);
                write(popup, {
                    left: `${Math.round(anchorBox.x * 100) / 100}px`,
                    top: `${Math.round((anchorBox.y + anchorBox.height) * 100) / 100}px`,
                });

                const popupBottom = popup.getBoundingClientRect().bottom;
                const anchorBottom = anchor.getBoundingClientRect().bottom;
                const flowSpace = (popupBottom - anchorBottom) / context.scaleY;
                if (!Number.isFinite(flowSpace) || flowSpace <= 0) {
                    throw new Error('A TimePicker popup must extend below its input');
                }
                write(variant, {
                    'padding-bottom': `${Math.round(flowSpace * 100) / 100}px`,
                });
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
                    '[data-figma-component="TimePicker"], .k-timepicker, .k-animation-container, .k-popup',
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
            fail(new Error('TimePicker positioning could not load its fonts'));
        }
        function stylesheetError(event: Event) {
            if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`TimePicker positioning could not load stylesheet: ${event.target.href}`));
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
        <Page ref={pageRef} name="TimePicker page" gap={64} data-figma-ready="pending">
            <PageHeader name="Header" gap={64}>
                <Column name="Header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1>TimePicker</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/dateinputs/timepicker/">
                        Documentation
                    </a>
                    <p>
                        TimePickers enable users to select time values from a predefined set or type them into an
                        input field for precise scheduling.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="Navigation Item" layout="row" gap={48}>
                {([ 'Normal', 'Hover' ] as const).map(state => (
                    <Example key={state} label={`Navigation Item / ${state}`}>
                        {renderNavigationItem(state)}
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="Navigation Column" layout="row" gap={48}>
                {([ 'Normal', 'Hover' ] as const).map(state => (
                    <Example key={state} label={`Navigation Column / ${state}`}>
                        {renderNavigationColumn(state)}
                    </Example>
                ))}
            </ComponentSet>

            <Example label="TimePicker Popup">
                <Frame name="Popup content">
                    {renderTimePickerPopup()}
                </Frame>
            </Example>

            <Column name="Base components" gap={32}>
                <Example label="_Base TimePicker Header">
                    {renderBaseTimePickerHeader()}
                </Example>
                <Example label="_Base Navigation Item">
                    {renderBaseNavigationItem()}
                </Example>
                <Example label="_Base Navigation Column">
                    {renderBaseNavigationColumn()}
                </Example>
            </Column>

            <ComponentSet name="TimePicker" gap={64}>
                <Frame name="Standard states" layout="grid" columns={timePickerFillModes.length} gap={64}>
                    {timePickerSizes.map(({ name: size }) => (
                        <Frame
                            key={size}
                            name={`${size} standard states`}
                            layout="grid"
                            columns="subgrid"
                            gap={32}
                        >
                            <Frame
                                name={`${size} fill modes`}
                                layout="grid"
                                columns="subgrid"
                                gap={96}
                                align="start"
                                style={{ columnGap: 96 }}
                            >
                                {timePickerFillModes.map(({ name: fillMode }) => (
                                    <Frame
                                        key={fillMode}
                                        name={`${size} ${fillMode} states`}
                                        layout="grid"
                                        columns="subgrid"
                                        columnSpan={1}
                                        gap={24}
                                    >
                                        {ordinaryStates.map(state => (
                                            <Example key={state} label={`${size} ${fillMode} / ${state}`}>
                                                {renderTimePickerExample(size, fillMode, state)}
                                            </Example>
                                        ))}
                                    </Frame>
                                ))}
                            </Frame>
                        </Frame>
                    ))}
                </Frame>

                <Column name="Expanded states" gap={40}>
                    {timePickerSizes.map(({ name: size }) => (
                        <Column key={size} name={`${size} expanded states`} gap={24}>
                            {timePickerFillModes.map(({ name: fillMode }) => (
                                <Example key={fillMode} label={`${size} ${fillMode} / Expanded`}>
                                    {renderTimePickerExample(size, fillMode, 'Expanded')}
                                </Example>
                            ))}
                        </Column>
                    ))}
                </Column>
            </ComponentSet>
        </Page>
    );
}
