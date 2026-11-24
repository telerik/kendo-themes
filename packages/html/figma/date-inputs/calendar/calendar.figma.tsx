import { useLayoutEffect, useRef, useState } from 'react';
import {
    BaseCalendarBody,
    BaseCalendarCell,
    BaseCalendarHeader,
    BaseCalendarNavigation,
    BaseMonthYearDecadeHeader,
    BaseNavigationContent,
    BaseWeekDays,
    CalendarBodyExample,
    CalendarCellExample,
    CalendarHeaderExample,
    CalendarNavigationContentExample,
    CalendarNavigationExample,
    CalendarViewExample,
    calendarViews,
    type CalendarCellState,
    type CalendarCellView,
} from './calendar-examples';
import { Column, ComponentSet, Example, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const calendarCellGroups: { view: CalendarCellView; states: CalendarCellState[] }[] = [
    {
        view: 'Day',
        states: [
            'Default',
            'Current',
            'Hover',
            'Focus',
            'Selected',
            'Date Range Selected',
            'Prev-Next Month',
            'Prev-Next Month Selected',
            'Disabled',
            'Weekend',
        ],
    },
    {
        view: 'Month',
        states: [ 'Default', 'Current', 'Hover', 'Focus', 'Selected', 'Date Range Selected', 'Disabled' ],
    },
    {
        view: 'Year',
        states: [ 'Default', 'Current', 'Hover', 'Focus', 'Selected', 'Date Range Selected', 'Disabled' ],
    },
    {
        view: 'Decade',
        states: [ 'Default', 'Current', 'Hover', 'Focus', 'Selected', 'Date Range Selected', 'Disabled' ],
    },
];

const navigationContentStates = [ 'Normal', 'Hover', 'Disabled', 'Group Marker' ] as const;
const baseSizes = [ 'Small', 'Medium', 'Large' ] as const;
const baseBodies = [ 'Week', 'Year View', 'Decade View', 'Century View' ] as const;

export default function CalendarFigmaPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const mountedRoot = pageRef.current;
        if (mountedRoot === null) {
            throw new Error('Calendar navigation positioning requires its mounted page');
        }
        const root: HTMLDivElement = mountedRoot;
        const doc = root.ownerDocument;
        const defaultView = doc.defaultView;
        if (defaultView === null) {
            throw new Error('Calendar navigation positioning requires a browser window');
        }
        const browser: Window & typeof globalThis = defaultView;
        let disposed = false;
        let failed = false;
        let positioned = false;
        let frame: number | undefined;
        const originalReady = root.dataset.figmaReady;
        const originalScroll = new Map<HTMLElement, number>();
        const writtenScroll = new Map<HTMLElement, number>();
        const observed = new Set<Element>();
        const stylesheetListeners = new Map<HTMLLinkElement, { load: EventListener; error: EventListener }>();
        root.dataset.figmaReady = 'pending';

        function fail(error: unknown) {
            if (disposed || failed) {
                return;
            }
            failed = true;
            root.dataset.figmaReady = 'error';
            setPositioningError(error instanceof Error ? error : new Error(String(error)));
        }

        function pendingStylesheet() {
            return [ ...doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]') ].some(link =>
                !link.disabled && (!link.media || browser.matchMedia(link.media).matches) &&
                (!link.sheet || link.sheet.href !== link.href)
            );
        }

        function syncStylesheetListeners() {
            const links = new Set(doc.querySelectorAll<HTMLLinkElement>('link[rel~="stylesheet"][href]'));
            stylesheetListeners.forEach((listeners, link) => {
                if (!links.has(link)) {
                    link.removeEventListener('load', listeners.load);
                    link.removeEventListener('error', listeners.error);
                    stylesheetListeners.delete(link);
                }
            });
            links.forEach(link => {
                if (stylesheetListeners.has(link)) {
                    return;
                }
                const load: EventListener = () => schedule();
                const error: EventListener = () => {
                    if (!link.disabled && (!link.media || browser.matchMedia(link.media).matches)) {
                        fail(new Error(`Calendar navigation positioning could not load stylesheet "${link.href}"`));
                    }
                };
                link.addEventListener('load', load);
                link.addEventListener('error', error);
                stylesheetListeners.set(link, { load, error });
            });
        }

        function observeGeometry() {
            const targets = new Set<Element>([ root ]);
            root.querySelectorAll<HTMLElement>('.k-calendar-navigation').forEach(navigation => {
                targets.add(navigation);
                const scrollport = navigation.querySelector<HTMLElement>(':scope > .k-content.k-scrollable');
                if (scrollport) {
                    targets.add(scrollport);
                    scrollport.querySelectorAll('.k-calendar-navigation-marker').forEach(marker => targets.add(marker));
                }
            });
            observed.forEach(target => {
                if (!targets.has(target)) {
                    resize.unobserve(target);
                    observed.delete(target);
                }
            });
            targets.forEach(target => {
                if (!observed.has(target)) {
                    resize.observe(target);
                    observed.add(target);
                }
            });
        }

        function positionMarkers() {
            if (disposed || failed || pendingStylesheet() || doc.fonts.status !== 'loaded' ||
                !root.getBoundingClientRect().width) {
                return;
            }
            try {
                const navigations = [ ...root.querySelectorAll<HTMLElement>('.k-calendar-navigation') ]
                    .filter(navigation => navigation.querySelectorAll(':scope > .k-content > ul > li').length > 1);
                if (!navigations.length) {
                    throw new Error('Calendar positioning requires at least one multi-item navigation');
                }
                const positions = navigations.map(navigation => {
                    const scrollport = navigation.querySelector<HTMLElement>(':scope > .k-content.k-scrollable');
                    const markers = navigation.querySelectorAll<HTMLElement>(
                        ':scope > .k-content > ul > li .k-calendar-navigation-marker',
                    );
                    if (!scrollport || markers.length !== 1 || !markers[0].closest('li')) {
                        throw new Error('Each multi-item Calendar navigation requires one native marker and scrollport');
                    }
                    const bounds = scrollport.getBoundingClientRect();
                    const scaleY = bounds.height / scrollport.offsetHeight;
                    if (scrollport.clientHeight <= 0 || !Number.isFinite(scaleY) || scaleY <= 0 ||
                        !markers[0].getClientRects().length) {
                        throw new Error('Calendar navigation marker positioning requires measurable native geometry');
                    }
                    const markerBounds = markers[0].getBoundingClientRect();
                    const localCenter = (markerBounds.top + markerBounds.height / 2 - bounds.top) / scaleY -
                        scrollport.clientTop;
                    const target = scrollport.scrollTop + localCenter - scrollport.clientHeight / 2;
                    return {
                        scrollport,
                        target: Math.max(0, Math.min(scrollport.scrollHeight - scrollport.clientHeight, target)),
                    };
                });
                positions.forEach(({ scrollport, target }) => {
                    if (!originalScroll.has(scrollport)) {
                        originalScroll.set(scrollport, scrollport.scrollTop);
                    }
                    if (Math.abs(scrollport.scrollTop - target) > 0.25) {
                        scrollport.scrollTop = target;
                    }
                    writtenScroll.set(scrollport, scrollport.scrollTop);
                });
                positioned = true;
                root.dataset.figmaReady = 'true';
                setPositioningError(null);
            } catch (error) {
                fail(error);
            }
        }

        function schedule() {
            if (disposed || failed) {
                return;
            }
            root.dataset.figmaReady = positioned ? 'false' : 'pending';
            syncStylesheetListeners();
            observeGeometry();
            if (frame === undefined) {
                frame = browser.requestAnimationFrame(() => {
                    frame = undefined;
                    positionMarkers();
                });
            }
        }

        const resize = new ResizeObserver(schedule);
        const mutation = new MutationObserver(() => schedule());
        mutation.observe(root, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: [ 'class', 'style', 'dir' ],
        });
        const theme = new MutationObserver(() => schedule());
        for (let ancestor = root.parentElement; ancestor; ancestor = ancestor.parentElement) {
            theme.observe(ancestor, { attributes: true, attributeFilter: [ 'class', 'style', 'dir' ] });
        }
        theme.observe(doc.head, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: [ 'href', 'rel', 'media', 'disabled', 'class', 'style' ],
        });
        const fontsLoaded = () => schedule();
        const fontsFailed = () => fail(new Error('Calendar navigation positioning could not load its fonts'));
        doc.fonts.addEventListener('loadingdone', fontsLoaded);
        doc.fonts.addEventListener('loadingerror', fontsFailed);
        browser.addEventListener('resize', schedule);
        syncStylesheetListeners();
        observeGeometry();
        void doc.fonts.ready.then(schedule, fontsFailed);
        schedule();

        return () => {
            disposed = true;
            if (frame !== undefined) {
                browser.cancelAnimationFrame(frame);
            }
            resize.disconnect();
            mutation.disconnect();
            theme.disconnect();
            browser.removeEventListener('resize', schedule);
            doc.fonts.removeEventListener('loadingdone', fontsLoaded);
            doc.fonts.removeEventListener('loadingerror', fontsFailed);
            stylesheetListeners.forEach((listeners, link) => {
                link.removeEventListener('load', listeners.load);
                link.removeEventListener('error', listeners.error);
            });
            originalScroll.forEach((scrollTop, scrollport) => {
                if (writtenScroll.get(scrollport) === scrollport.scrollTop) {
                    scrollport.scrollTop = scrollTop;
                }
            });
            if (originalReady === undefined) {
                delete root.dataset.figmaReady;
            } else {
                root.dataset.figmaReady = originalReady;
            }
        };
    }, []);

    return (
        <Page ref={pageRef} name="Calendar page" gap={80}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
            >
                <Column name="Calendar introduction" gap={24}>
                    <h1>Calendar</h1>
                    <p>A graphical Gregorian calendar for navigating and selecting dates across multiple views.</p>
                </Column>
            </PageHeader>

            <ComponentSet name="Calendar" layout="row" gap={48} padding={32}>
                {calendarViews.map(view => (
                    <Column key={view.label} name={`${view.label} examples`} gap={24}>
                        {([ 'Normal', 'Disabled' ] as const).map(state => (
                            <Example key={state} label={state} gap={16}>
                                <CalendarViewExample view={view} state={state} />
                            </Example>
                        ))}
                    </Column>
                ))}
            </ComponentSet>

            <ComponentSet name="Calendar Cell" layout="column" gap={40} padding={32}>
                {calendarCellGroups.map(group => (
                    <Column key={group.view} name={`${group.view} cells`} gap={16}>
                        <Row name={`${group.view} states`} gap={24} align="start">
                            {group.states.map(state => (
                                <Example key={state} label={state} gap={8} align="center">
                                    <CalendarCellExample view={group.view} state={state} />
                                </Example>
                            ))}
                        </Row>
                    </Column>
                ))}
            </ComponentSet>

            <ComponentSet name="Navigation" layout="row" gap={32} padding={32}>
                {([ 'Normal', 'Hover' ] as const).map(state => (
                    <Example key={state} label={state} gap={16}>
                        <CalendarNavigationExample state={state} />
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="Navigation Content" layout="row" gap={32} padding={32}>
                {navigationContentStates.map(state => (
                    <Example key={state} label={state} gap={16}>
                        <CalendarNavigationContentExample state={state} />
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="Calendar Header" layout="row" gap={32} padding={32}>
                {([ 'Normal', 'Hover' ] as const).map(state => (
                    <Example key={state} label={state} gap={16}>
                        <CalendarHeaderExample state={state} />
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="Calendar Body" layout="row" gap={48} padding={32}>
                {calendarViews.map(view => (
                    <Example
                        key={view.label}
                        label={`${view.calendarView[0].toUpperCase()}${view.calendarView.slice(1)}`}
                        gap={16}
                    >
                        <CalendarBodyExample view={view} />
                    </Example>
                ))}
            </ComponentSet>

            <LayoutGrid name="Calendar base text sets" columns={2} gap={64}>
                <ComponentSet name="_Base Date Text" layout="row" gap={32} padding={24}>
                    {baseSizes.map(size => (
                        <Example key={size} label={`Size=${size}`} gap={12}>
                            <BaseCalendarCell group="_Base Date Text" size={size} />
                        </Example>
                    ))}
                </ComponentSet>
                <ComponentSet name="_Base Month-Year-Decade Text" layout="row" gap={32} padding={24}>
                    {baseSizes.map(size => (
                        <Example key={size} label={`Size=${size}`} gap={12}>
                            <BaseCalendarCell group="_Base Month-Year-Decade Text" size={size} />
                        </Example>
                    ))}
                </ComponentSet>
            </LayoutGrid>

            <LayoutGrid name="Calendar base parts" columns={3} gap={64}>
                <Example label="_Base Calendar Header" gap={16}>
                    <BaseCalendarHeader />
                </Example>
                <Example label="_Base Month-Year-Decade Header" gap={16}>
                    <BaseMonthYearDecadeHeader />
                </Example>
                <Example label="_Base Week Days" gap={16}>
                    <BaseWeekDays />
                </Example>
                <Example label="_Base Calendar Navigation " gap={16}>
                    <BaseCalendarNavigation />
                </Example>
                <Example label="_Base Navigation Content" gap={16}>
                    <BaseNavigationContent />
                </Example>
                {baseBodies.map(view => (
                    <Example key={view} label={`_Base Body ${view}`} gap={16}>
                        <BaseCalendarBody view={view} />
                    </Example>
                ))}
            </LayoutGrid>
            {positioningError && <p role="alert">Calendar navigation positioning failed: {positioningError.message}</p>}
        </Page>
    );
}
