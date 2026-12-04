import { useLayoutEffect, useRef, useState } from 'react';
import {
    overflowButtonStates,
    renderOverflowButton,
    renderOverflowList,
    renderResponsiveOverflowList,
    renderResponsiveToolbar,
    renderToolbar,
    toolbarFillModes,
    toolbarSizes,
} from './toolbar-examples';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

export default function ToolbarFigmaPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const page = pageRef.current;
        if (!page) {
            throw new Error('Toolbar popup positioning requires its mounted page');
        }
        const doc = page.ownerDocument;
        const browser = doc.defaultView;
        if (!browser) {
            throw new Error('Toolbar popup positioning requires a browser window');
        }
        const stage = page.querySelector<HTMLElement>('[data-fk-toolbar-stage]');
        const toolbar = stage?.querySelector<HTMLElement>(':scope > .k-toolbar[data-figma-component="Responsive Toolbar"]');
        const button = toolbar?.querySelector<HTMLElement>(':scope > .k-toolbar-overflow-button');
        const host = stage?.querySelector<HTMLElement>(':scope > [data-fk-toolbar-popup]');
        const popup = host?.querySelector<HTMLElement>('.k-popup');
        const animation = host?.querySelector<HTMLElement>('.k-animation-container');
        if (!stage || !toolbar || !button || !host || !popup || !animation) {
            throw new Error('Toolbar popup positioning requires its native toolbar, overflow button, and popup');
        }
        const pageRoot = page;
        const browserWindow = browser;
        const toolbarStage = stage;
        const popupHost = host;
        const popupElement = popup;
        const animationContainer = animation;

        let disposed = false;
        let failed = false;
        let positioned = false;
        let waitingForFonts = false;
        let frame: number | undefined;
        pageRoot.dataset.figmaReady = 'pending';
        const originals = new Map<string, { value: string; priority: string }>();
        let writtenStyle: string | null = null;

        function writePosition(left: number, top: number) {
            for (const [property, value] of Object.entries({ left: `${left}px`, top: `${top}px` })) {
                if (!originals.has(property)) {
                    originals.set(property, {
                        value: popupHost.style.getPropertyValue(property),
                        priority: popupHost.style.getPropertyPriority(property),
                    });
                }
                if (popupHost.style.getPropertyValue(property) !== value) {
                    popupHost.style.setProperty(property, value);
                }
            }
            writtenStyle = popupHost.getAttribute('style');
        }

        function fail(error: unknown) {
            if (!disposed && !failed) {
                failed = true;
                pageRoot.dataset.figmaReady = 'error';
                setPositioningError(error instanceof Error ? error : new Error(String(error)));
            }
        }

        function waitForFonts() {
            if (waitingForFonts) {
                return;
            }
            waitingForFonts = true;
            void doc.fonts.ready.then(() => {
                waitingForFonts = false;
                schedule();
            }, error => {
                waitingForFonts = false;
                fail(error);
            });
        }

        function position() {
            const currentToolbar = toolbarStage.querySelector<HTMLElement>(
                ':scope > .k-toolbar[data-figma-component="Responsive Toolbar"]',
            );
            const currentButton = currentToolbar?.querySelector<HTMLElement>(':scope > .k-toolbar-overflow-button');
            const pendingStyles = [...doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]')]
                .some(link => !link.disabled && (!link.media || browserWindow.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || pendingStyles || !pageRoot.getBoundingClientRect().width ||
                !toolbarStage.getClientRects().length || !currentButton ||
                !currentButton.getClientRects().length || !popupElement.getClientRects().length) {
                return;
            }
            if (doc.fonts.status !== 'loaded') {
                waitForFonts();
                return;
            }

            try {
                const stageRect = toolbarStage.getBoundingClientRect();
                const scaleX = stageRect.width / toolbarStage.offsetWidth;
                const scaleY = stageRect.height / toolbarStage.offsetHeight;
                const popupRect = popupElement.getBoundingClientRect();
                const animationRect = animationContainer.getBoundingClientRect();
                const buttonRect = currentButton.getBoundingClientRect();
                const hostLeft = parseFloat(popupHost.style.left) || 0;
                const hostTop = parseFloat(popupHost.style.top) || 0;
                if (![scaleX, scaleY, popupRect.width, animationRect.width].every(value => Number.isFinite(value) && value > 0)) {
                    throw new Error('Toolbar popup positioning needs measurable native elements with positive dimensions');
                }

                const left = hostLeft + (buttonRect.right - animationRect.right) / scaleX;
                const top = hostTop + (buttonRect.bottom - animationRect.top) / scaleY;
                if (![left, top].every(Number.isFinite)) {
                    throw new Error('Toolbar popup positioning requires finite anchor coordinates');
                }

                writePosition(left, top);
                if (doc.fonts.status !== 'loaded') {
                    pageRoot.dataset.figmaReady = positioned ? 'false' : 'pending';
                    return;
                }
                positioned = true;
                pageRoot.dataset.figmaReady = 'true';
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

        const observed = new Set<Element>();
        const resize = new ResizeObserver(schedule);
        function observeGeometry() {
            const targets = new Set<Element>([
                pageRoot,
                toolbarStage,
                popupHost,
                animationContainer,
                popupElement,
            ]);
            const currentToolbar = toolbarStage.querySelector<HTMLElement>(
                ':scope > .k-toolbar[data-figma-component="Responsive Toolbar"]',
            );
            const currentButton = currentToolbar?.querySelector<HTMLElement>(':scope > .k-toolbar-overflow-button');
            if (currentToolbar) {
                targets.add(currentToolbar);
            }
            if (currentButton) {
                targets.add(currentButton);
            }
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
                record.target === popupHost && writtenStyle === popupHost.getAttribute('style'))) {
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
            attributeFilter: [ 'class', 'style', 'dir' ],
        });
        for (let ancestor = pageRoot.parentElement; ancestor; ancestor = ancestor.parentElement) {
            mutation.observe(ancestor, { attributes: true, attributeFilter: [ 'class', 'style', 'dir' ] });
        }
        mutation.observe(doc.head, { subtree: true, childList: true, characterData: true, attributes: true });

        function fontError() {
            fail(new Error('Toolbar popup positioning could not load its fonts'));
        }
        function stylesheetError(event: Event) {
            if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`Toolbar popup positioning could not load stylesheet: ${event.target.href}`));
            }
        }
        function fontLoading() {
            schedule();
            waitForFonts();
        }

        doc.fonts.addEventListener('loading', fontLoading);
        doc.fonts.addEventListener('loadingdone', schedule);
        doc.fonts.addEventListener('loadingerror', fontError);
        browserWindow.addEventListener('resize', schedule);
        pageRoot.addEventListener('scroll', schedule, true);
        doc.addEventListener('load', schedule, true);
        doc.addEventListener('error', stylesheetError, true);
        observeGeometry();
        if (doc.fonts.status === 'loaded') {
            position();
        } else {
            waitForFonts();
        }

        return () => {
            disposed = true;
            if (frame !== undefined) {
                browserWindow.cancelAnimationFrame(frame);
            }
            resize.disconnect();
            mutation.disconnect();
            doc.fonts.removeEventListener('loading', fontLoading);
            doc.fonts.removeEventListener('loadingdone', schedule);
            doc.fonts.removeEventListener('loadingerror', fontError);
            browserWindow.removeEventListener('resize', schedule);
            pageRoot.removeEventListener('scroll', schedule, true);
            doc.removeEventListener('load', schedule, true);
            doc.removeEventListener('error', stylesheetError, true);
            originals.forEach(({ value, priority }, property) =>
                popupHost.style.setProperty(property, value, priority));
            pageRoot.dataset.figmaReady = 'false';
        };
    }, []);

    if (positioningError) {
        throw positioningError;
    }

    return (
        <Page ref={pageRef} name="Toolbar page" gap={96} data-figma-ready="pending">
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
                    <h1>Toolbar</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/buttons/toolbar">
                        Documentation
                    </a>
                    <p>
                        ToolBars are UI elements wrapping groups of related actions or commands of equal importance.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Toolbar examples" gap={96} align="start">
                <Column name="Toolbar variants and responsive example" gap={64}>
                    <ComponentSet name="Toolbar" layout="column" gap={24} padding={20}>
                        {toolbarFillModes.flatMap(fillMode => toolbarSizes.map(size => (
                            <Example key={`${fillMode.value}-${size.value}`} label={`${fillMode.label} ${size.label}`}>
                                {renderToolbar(size.value, fillMode.value, size.label, fillMode.label)}
                            </Example>
                        )))}
                    </ComponentSet>

                    <ComponentSet name="Responsive Toolbar" layout="column" gap={0} padding={24}>
                        <Frame
                            name="Responsive Toolbar example"
                            gap={0}
                            style={{ position: 'relative', width: 513 }}
                            data-fk-toolbar-stage=""
                            data-figma-unwrap=""
                        >
                            {renderResponsiveToolbar()}
                            {renderResponsiveOverflowList()}
                        </Frame>
                    </ComponentSet>
                </Column>

                <Column name="Overflow examples" gap={64}>
                    <ComponentSet name="Overflow Button" layout="column" gap={24}>
                        {overflowButtonStates.map(state => (
                            <Example key={state.value} label={state.label}>
                                {renderOverflowButton(state.value, state.label)}
                            </Example>
                        ))}
                    </ComponentSet>

                    <Example label="Overflow List">
                        {renderOverflowList()}
                    </Example>
                </Column>
            </Row>
        </Page>
    );
}
