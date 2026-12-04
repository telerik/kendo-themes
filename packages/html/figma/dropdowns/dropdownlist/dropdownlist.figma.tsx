import { useLayoutEffect, useRef, useState } from 'react';
import { Icon } from '../../../src/icon';
import {
    DropDownListBase,
    DropDownListVariant,
    dropDownListFillModes,
    dropDownListSizes,
    dropDownListStates,
} from './dropdownlist-examples';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const expandedVariantSelector =
    '[data-figma-component="DropDownList"][data-figma-variant$=", State=Expanded"]';

export default function DropDownListPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const page = pageRef.current;
        if (!page) {
            throw new Error('DropDownList popup positioning requires its mounted page');
        }
        const root = page;
        const doc = root.ownerDocument;
        const browser = doc.defaultView;
        if (!browser) {
            throw new Error('DropDownList popup positioning requires a browser window');
        }
        const view = browser;
        let disposed = false;
        let failed = false;
        let positioned = false;
        let frame: number | undefined;
        root.dataset.figmaReady = 'pending';
        const originals = new Map<HTMLElement, Map<'top' | 'left', { value: string; priority: string }>>();
        const writtenStyles = new Map<HTMLElement, string | null>();

        function write(node: HTMLElement, values: { top: string; left: string }) {
            let properties = originals.get(node);
            if (!properties) {
                properties = new Map();
                originals.set(node, properties);
            }
            const propertiesToWrite: Array<['top' | 'left', string]> = [
                ['top', values.top],
                ['left', values.left],
            ];
            for (const [property, value] of propertiesToWrite) {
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
                throw new Error(`DropDownList popup positioning requires a resolved pixel length, got "${value}"`);
            }
            return result;
        }

        function positionPopups() {
            const variants = Array.from(root.querySelectorAll<HTMLElement>(expandedVariantSelector));
            if (variants.length !== 9) {
                throw new Error(`DropDownList requires nine expanded variants, found ${variants.length}`);
            }

            variants.forEach((variant) => {
                const anchor = variant.querySelector<HTMLElement>('.k-dropdownlist');
                const popup = variant.querySelector<HTMLElement>('.k-dropdownlist-popup');
                const animation = popup?.closest<HTMLElement>('.k-animation-container');
                if (!anchor || !popup || !animation || animation.parentElement !== variant) {
                    throw new Error('Every expanded DropDownList requires its native trigger and popup container');
                }
                if (view.getComputedStyle(animation).position !== 'absolute' || animation.offsetParent !== variant) {
                    throw new Error('The native DropDownList popup must be positioned inside its variant');
                }

                const variantBounds = variant.getBoundingClientRect();
                const anchorBounds = anchor.getBoundingClientRect();
                const scaleX = variantBounds.width / variant.offsetWidth;
                const scaleY = variantBounds.height / variant.offsetHeight;
                if (![scaleX, scaleY].every((scale) => Number.isFinite(scale) && scale > 0)) {
                    throw new Error('DropDownList popup positioning needs a measurable, positive-size variant');
                }
                const style = view.getComputedStyle(variant);
                const top = (anchorBounds.bottom - variantBounds.top) / scaleY -
                    pixels(style.borderTopWidth) + variant.scrollTop;
                const left = (anchorBounds.left - variantBounds.left) / scaleX -
                    pixels(style.borderLeftWidth) + variant.scrollLeft;
                write(animation, { top: `${top}px`, left: `${left}px` });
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
            const pendingStyles = Array.from(doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]'))
                .some((link) => !link.disabled && (!link.media || view.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || pendingStyles || doc.fonts.status !== 'loaded' ||
                !root.getBoundingClientRect().width) {
                return;
            }
            try {
                positionPopups();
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
        const resize = new view.ResizeObserver(schedule);
        function observeGeometry() {
            const targets = new Set<Element>([
                root,
                ...Array.from(root.querySelectorAll(
                    `${expandedVariantSelector}, ${expandedVariantSelector} .k-dropdownlist, ` +
                    `${expandedVariantSelector} .k-dropdownlist-popup, ${expandedVariantSelector} .k-animation-container`,
                )),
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
            if (records.every((record) => record.type === 'attributes' && record.attributeName === 'style' &&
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
        view.addEventListener('resize', schedule);
        doc.addEventListener('load', schedule, true);
        doc.addEventListener('error', stylesheetError, true);

        function fontError() {
            fail(new Error('DropDownList popup positioning could not load its fonts'));
        }

        function stylesheetError(event: Event) {
            if (event.target instanceof view.HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`DropDownList popup positioning could not load stylesheet: ${event.target.href}`));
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
            view.removeEventListener('resize', schedule);
            doc.removeEventListener('load', schedule, true);
            doc.removeEventListener('error', stylesheetError, true);
            originals.forEach((properties, node) => properties.forEach(({ value, priority }, property) =>
                node.style.setProperty(property, value, priority)));
            root.dataset.figmaReady = 'false';
        };
    }, []);

    if (positioningError) {
        throw positioningError;
    }

    return (
        <Page ref={pageRef} name="DropDownList page" padding={64} gap={64} data-figma-ready="pending">
            <PageHeader
                name="DropDownList header"
                data-figma-instance="_Base Figma Header"
                gap={0}
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Illustration placeholder"
                            style={{
                                width: 496.923,
                                height: 266,
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                            }}
                        />
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ maxWidth: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1>DropDownList</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                href="https://www.telerik.com/kendo-react-ui/components/dropdowns/dropdownlist"
                            >
                                <Icon
                                    icon="hyperlink-open"
                                    size="small"
                                    data-figma-name="hyperlink-open"
                                    data-figma-instance="hyperlink-open"
                                    data-figma-instance-variant="Style=Outline"
                                    data-figma-swap="Instance"
                                />
                                <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                    DOCUMENTATION
                                </span>
                            </a>
                            <p>
                                DropDownLists render predefined collections of alternatives and allow users to select a single value.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="DropDownList" layout="column" gap={48} padding={32}>
                {dropDownListSizes.map((size) => (
                    <Column key={size.value} name={`${size.name} size`} gap={32}>
                        <h2>{size.name}</h2>
                        <LayoutGrid name={`${size.name} state variants`} columns={6} gap={32} align="start">
                            {dropDownListFillModes.map((fillMode) => (
                                <Column key={`${fillMode.value}-closed`} name={`${size.name} ${fillMode.name} closed states`} gap={24}>
                                    <h3>{fillMode.name} closed states</h3>
                                    {dropDownListStates.filter((state) => state.name !== 'Expanded').map((state) => (
                                        <Example key={state.name} label={state.name}>
                                            <DropDownListVariant size={size} fillMode={fillMode} state={state} />
                                        </Example>
                                    ))}
                                </Column>
                            ))}
                            {dropDownListFillModes.map((fillMode) => {
                                const expanded = dropDownListStates.find((state) => state.name === 'Expanded');
                                if (!expanded) {
                                    throw new Error('DropDownList requires its Expanded state');
                                }
                                return (
                                    <Column key={`${fillMode.value}-expanded`} name={`${size.name} ${fillMode.name} expanded state`} gap={24}>
                                        <h3>{fillMode.name} expanded</h3>
                                        <Example label="Expanded">
                                            <DropDownListVariant size={size} fillMode={fillMode} state={expanded} />
                                        </Example>
                                    </Column>
                                );
                            })}
                        </LayoutGrid>
                    </Column>
                ))}
            </ComponentSet>

            <ComponentSet name="_Base DropDownList" layout="grid" columns={3} gap={48} padding={32}>
                {dropDownListSizes.map((size) => (
                    <Example key={size.value} label={size.name}>
                        <DropDownListBase size={size} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
