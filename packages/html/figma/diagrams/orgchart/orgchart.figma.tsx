import { useLayoutEffect, useRef, useState } from 'react';
import {
    Column,
    ComponentSet,
    Example,
    Frame,
    LayoutGrid,
    Page,
    PageHeader,
    Row,
} from '../../shared/layout';
import {
    renderOrgchartBasic,
    renderOrgchartColumn,
    renderOrgchartEditingDialog,
    renderOrgchartGrouping,
    renderOrgchartItem,
    renderOrgchartRow,
} from './orgchart-examples';

type PositionedPopup = {
    left: string;
    leftPriority: string;
    top: string;
    topPriority: string;
    writtenLeft: string;
    writtenTop: string;
};

export default function OrgchartFigmaPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const pageElement = pageRef.current;
        if (!pageElement) {
            throw new Error('OrgChart popup positioning requires its mounted page');
        }
        const root = pageElement;
        const doc = root.ownerDocument;
        const browser = doc.defaultView;
        if (!browser) {
            throw new Error('OrgChart popup positioning requires a browser window');
        }
        const view = browser;
        const fonts = doc.fonts;
        const originalReady = root.getAttribute('data-figma-ready');
        let lastReady = originalReady;
        let disposed = false;
        let failed = false;
        let positioned = false;
        let running = false;
        let revision = 0;
        let frame: number | undefined;
        let observedAnchor: HTMLElement | null = null;
        let observedPopup: HTMLElement | null = null;
        const originalStyles = new Map<HTMLElement, PositionedPopup>();
        const pendingStylesheets = new Map<HTMLLinkElement, string>();
        const knownStylesheets = new Map<HTMLLinkElement, string>();
        const linkListeners = new Map<HTMLLinkElement, { load: () => void; error: () => void }>();

        function markReady(value: string) {
            root.dataset.figmaReady = value;
            lastReady = value;
        }

        function fail(error: unknown) {
            if (disposed || failed) {
                return;
            }
            failed = true;
            markReady('error');
            setPositioningError(error instanceof Error ? error : new Error(String(error)));
        }

        function relevant(link: HTMLLinkElement) {
            return !link.disabled && (!link.media || view.matchMedia(link.media).matches);
        }

        function trackStylesheets() {
            const links = [ ...doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]') ];
            const current = new Set(links);

            for (const [ link, listeners ] of linkListeners) {
                if (!current.has(link)) {
                    link.removeEventListener('load', listeners.load);
                    link.removeEventListener('error', listeners.error);
                    linkListeners.delete(link);
                    knownStylesheets.delete(link);
                    pendingStylesheets.delete(link);
                }
            }

            for (const link of links) {
                const href = link.href;
                if (!linkListeners.has(link)) {
                    const load = () => {
                        if (link.href === pendingStylesheets.get(link)) {
                            pendingStylesheets.delete(link);
                        }
                        trackStylesheets();
                        schedule();
                    };
                    const error = () => {
                        const expected = pendingStylesheets.get(link);
                        if (expected && link.href === expected) {
                            fail(new Error(`OrgChart stylesheet failed to load: ${expected}`));
                        }
                    };
                    linkListeners.set(link, { load, error });
                    link.addEventListener('load', load);
                    link.addEventListener('error', error);
                }

                const previous = knownStylesheets.get(link);
                knownStylesheets.set(link, href);
                if (!relevant(link) || link.sheet?.href === href) {
                    pendingStylesheets.delete(link);
                } else if (previous !== href || !pendingStylesheets.has(link)) {
                    pendingStylesheets.set(link, href);
                }
            }
        }

        function schedule() {
            if (disposed || failed) {
                return;
            }
            revision += 1;
            if (positioned) {
                markReady('false');
            }
            if (frame !== undefined) {
                view.cancelAnimationFrame(frame);
            }
            frame = view.requestAnimationFrame(() => {
                frame = undefined;
                void settle();
            });
        }

        function currentNodes() {
            const context = root.querySelector<HTMLElement>('[data-orgchart-context]');
            const container = context?.querySelector<HTMLElement>('.k-orgchart-container');
            const anchor = context?.querySelector<HTMLElement>('.k-orgchart-card-menu');
            const host = context?.querySelector<HTMLElement>('.k-animation-container');
            const popup = context?.querySelector<HTMLElement>('.k-popup');
            if (!context || !container || !anchor || !host || !popup) {
                throw new Error('OrgChart context menu requires its native chart, trigger, and popup');
            }
            return { context, container, anchor, host, popup };
        }

        function observeCurrentNodes() {
            const context = root.querySelector<HTMLElement>('[data-orgchart-context]');
            const anchor = context?.querySelector<HTMLElement>('.k-orgchart-card-menu') ?? null;
            const popup = context?.querySelector<HTMLElement>('.k-popup') ?? null;

            if (observedAnchor !== anchor) {
                if (observedAnchor) {
                    resizeObserver.unobserve(observedAnchor);
                }
                observedAnchor = anchor;
                if (anchor) {
                    resizeObserver.observe(anchor);
                }
            }
            if (observedPopup !== popup) {
                if (observedPopup) {
                    resizeObserver.unobserve(observedPopup);
                }
                observedPopup = popup;
                if (popup) {
                    resizeObserver.observe(popup);
                }
            }
            if (context) {
                resizeObserver.observe(context);
            }
        }

        function positionPopup() {
            const { container, anchor, host, popup } = currentNodes();
            if (!anchor.getClientRects().length || !popup.getClientRects().length) {
                throw new Error('OrgChart context menu trigger and popup must be measurable');
            }
            if (host.offsetParent !== container) {
                throw new Error('OrgChart popup must be positioned relative to its native chart container');
            }

            const containerBounds = container.getBoundingClientRect();
            const anchorBounds = anchor.getBoundingClientRect();
            const popupBounds = popup.getBoundingClientRect();
            const scaleX = containerBounds.width / container.offsetWidth;
            const scaleY = containerBounds.height / container.offsetHeight;
            if (![ scaleX, scaleY ].every(scale => Number.isFinite(scale) && scale > 0)) {
                throw new Error('OrgChart popup positioning requires a measurable chart container');
            }

            const left = `${(anchorBounds.right - containerBounds.left) / scaleX -
                popupBounds.width / scaleX + container.scrollLeft}px`;
            const top = `${(anchorBounds.bottom - containerBounds.top) / scaleY +
                container.scrollTop}px`;
            let original = originalStyles.get(host);
            if (!original) {
                original = {
                    left: host.style.getPropertyValue('left'),
                    leftPriority: host.style.getPropertyPriority('left'),
                    top: host.style.getPropertyValue('top'),
                    topPriority: host.style.getPropertyPriority('top'),
                    writtenLeft: '',
                    writtenTop: '',
                };
                originalStyles.set(host, original);
            }
            if (host.style.getPropertyValue('left') !== left) {
                host.style.setProperty('left', left);
            }
            if (host.style.getPropertyValue('top') !== top) {
                host.style.setProperty('top', top);
            }
            original.writtenLeft = left;
            original.writtenTop = top;
        }

        async function waitForStylesheets() {
            while (!disposed) {
                trackStylesheets();
                const waiting = [ ...pendingStylesheets.entries() ];
                if (!waiting.length) {
                    return;
                }
                await Promise.all(waiting.map(([ link, href ]) => new Promise<void>((resolve, reject) => {
                    const cleanup = () => {
                        link.removeEventListener('load', loaded);
                        link.removeEventListener('error', errored);
                    };
                    const loaded = () => {
                        cleanup();
                        resolve();
                    };
                    const errored = () => {
                        cleanup();
                        if (link.href === href) {
                            reject(new Error(`OrgChart stylesheet failed to load: ${href}`));
                        } else {
                            resolve();
                        }
                    };
                    if (link.href !== href || link.sheet?.href === href || !relevant(link)) {
                        resolve();
                        return;
                    }
                    link.addEventListener('load', loaded, { once: true });
                    link.addEventListener('error', errored, { once: true });
                    if (link.href !== href || link.sheet?.href === href || !relevant(link)) {
                        cleanup();
                        resolve();
                    }
                })));
            }
        }

        async function settle() {
            if (running || disposed || failed) {
                return;
            }
            running = true;
            try {
                let targetRevision: number;
                do {
                    targetRevision = revision;
                    await waitForStylesheets();
                    await fonts.ready;
                    if (disposed) {
                        return;
                    }
                } while (targetRevision !== revision);

                observeCurrentNodes();
                positionPopup();
                if (targetRevision !== revision) {
                    schedule();
                    return;
                }
                positioned = true;
                markReady('true');
            } catch (error) {
                fail(error);
            } finally {
                running = false;
                if (!disposed && !failed && positioned && root.dataset.figmaReady !== 'true') {
                    schedule();
                }
            }
        }

        const resizeObserver = new ResizeObserver(() => schedule());
        const contentObserver = new MutationObserver(() => {
            observeCurrentNodes();
            schedule();
        });
        const stylesheetObserver = new MutationObserver(() => {
            trackStylesheets();
            schedule();
        });
        const fontLoaded = () => schedule();
        const fontFailed = () => fail(new Error('OrgChart font loading failed'));

        markReady('pending');
        resizeObserver.observe(root);
        contentObserver.observe(root, {
            attributes: true,
            attributeFilter: [ 'class' ],
            childList: true,
            subtree: true,
        });
        stylesheetObserver.observe(doc.head, {
            attributes: true,
            attributeFilter: [ 'href', 'rel' ],
            childList: true,
            subtree: true,
        });
        fonts.addEventListener('loadingdone', fontLoaded);
        fonts.addEventListener('loadingerror', fontFailed);
        view.addEventListener('resize', schedule);
        trackStylesheets();
        observeCurrentNodes();
        schedule();

        return () => {
            disposed = true;
            if (frame !== undefined) {
                view.cancelAnimationFrame(frame);
            }
            resizeObserver.disconnect();
            contentObserver.disconnect();
            stylesheetObserver.disconnect();
            fonts.removeEventListener('loadingdone', fontLoaded);
            fonts.removeEventListener('loadingerror', fontFailed);
            view.removeEventListener('resize', schedule);
            for (const [ link, listeners ] of linkListeners) {
                link.removeEventListener('load', listeners.load);
                link.removeEventListener('error', listeners.error);
            }
            for (const [ host, original ] of originalStyles) {
                if (host.style.getPropertyValue('left') === original.writtenLeft) {
                    host.style.setProperty('left', original.left, original.leftPriority);
                }
                if (host.style.getPropertyValue('top') === original.writtenTop) {
                    host.style.setProperty('top', original.top, original.topPriority);
                }
            }
            if (root.dataset.figmaReady === lastReady) {
                if (originalReady === null) {
                    root.removeAttribute('data-figma-ready');
                } else {
                    root.setAttribute('data-figma-ready', originalReady);
                }
            }
        };
    }, []);

    if (positioningError) {
        throw positioningError;
    }

    return (
        <Page ref={pageRef} name="OrgChart page" padding={64} gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Decorative Illustration Placeholder (out of scope)"
                            align="center"
                            style={{
                                position: 'relative',
                                width: 496.923,
                                height: 266,
                                background: 'var(--kendo-color-base)',
                            }}
                        >
                            <div
                                aria-hidden="true"
                                style={{
                                    position: 'absolute',
                                    left: 63.333,
                                    top: 45.308,
                                    width: 370.256,
                                    height: 175.385,
                                    background: 'var(--kendo-color-base-subtle)',
                                }}
                            />
                        </Frame>
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1>OrgChart</h1>
                            <p>
                                The OrgChart component offers an intuitive way to visualize and interact with organizational structures.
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

            <ComponentSet name="OrgChart Item" layout="row" gap={48}>
                <Example label="View=Node">{renderOrgchartItem('Node')}</Example>
                <Example label="View=Context Menu">{renderOrgchartItem('Context Menu')}</Example>
            </ComponentSet>

            <LayoutGrid name="OrgChart grouping examples" columns={2} gap={64}>
                <Example label="Vertical Grouping">{renderOrgchartColumn()}</Example>
                <Example label="Horizontal Grouping">{renderOrgchartRow()}</Example>
            </LayoutGrid>

            <ComponentSet name="OrgChart" layout="column" gap={48} padding={24}>
                <Row name="Primary OrgChart variants" gap={64} align="start">
                    <Example label="Type=Basic">{renderOrgchartBasic()}</Example>
                    <Example label="Type=Grouping">{renderOrgchartGrouping()}</Example>
                </Row>
                <Row name="Editing OrgChart variant">
                    <Example label="Type=Editing Dialog">{renderOrgchartEditingDialog()}</Example>
                </Row>
            </ComponentSet>
        </Page>
    );
}
