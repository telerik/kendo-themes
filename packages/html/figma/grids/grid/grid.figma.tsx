import { useLayoutEffect, useRef, useState } from 'react';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';
import {
    BaseColumnMenu,
    BaseFilterCell,
    BaseGridCell,
    BaseGridHeaderCell,
    BaseGridToolbar,
    BaseGroupingFooter,
    BaseGroupingRow,
    BaseGroupingToolbar,
    DeleteGroupButtonExample,
    FilterCellExample,
    GridBasic,
    GridCellExample,
    GridColumnExample,
    GridColumnMenuExample,
    GridColumnMenuView,
    GridEditing,
    GridFiltering,
    GridGrouping,
    GridNoRecords,
    GridPinned,
    GridRowExample,
    GridSmartSearch,
    GridSorting,
    GridSticky,
    GroupSortIconExample,
    GroupingRowExample,
    GroupingRowIconExample,
    HeaderCellExample,
    SortIconExample,
    StandaloneControlButtons,
    StandaloneFilterRow,
    StandaloneGridPager,
    StandaloneGridToolbar,
    StandaloneGroupingToolbar,
    StandaloneHeaderRow,
    StandaloneNoRecordRow,
} from './grid-examples';

export default function GridFigmaPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const mountedPage = pageRef.current;
        if (!mountedPage) {
            throw new Error('Grid menu positioning requires its mounted page');
        }
        const root: HTMLDivElement = mountedPage;
        const doc = root.ownerDocument;
        const browserWindow = doc.defaultView;
        if (!browserWindow) {
            throw new Error('Grid menu positioning requires a browser window');
        }
        const view = browserWindow;

        let disposed = false;
        let failed = false;
        let positioned = false;
        let frame: number | undefined;
        const originals = new Map<HTMLElement, Map<string, { value: string; priority: string }>>();
        const writtenStyles = new Map<HTMLElement, string | null>();
        root.dataset.figmaReady = 'pending';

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
                if (node.style.getPropertyValue(property) !== value || node.style.getPropertyPriority(property)) {
                    node.style.setProperty(property, value);
                }
            }
            writtenStyles.set(node, node.getAttribute('style'));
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
                .some(link => !link.disabled && (!link.media || view.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || pendingStyles || doc.fonts.status !== 'loaded' ||
                !root.getBoundingClientRect().width) {
                return;
            }
            try {
                const scene = root.querySelector<HTMLElement>('[data-fk-grid-menu-scene]');
                const overlay = scene?.querySelector<HTMLElement>('[data-fk-grid-menu-popup]');
                const anchors = scene?.querySelectorAll<HTMLElement>('.k-grid-header-menu');
                if (!scene || !overlay || overlay.parentElement !== scene || !anchors || anchors.length !== 1) {
                    throw new Error('Grid Column Menu requires one native header-menu anchor and popup');
                }
                const anchor = anchors[0];
                const header = anchor.closest<HTMLElement>('.k-grid-header');
                const cell = anchor.closest<HTMLElement>('th');
                const popup = overlay.querySelector<HTMLElement>('.k-grid-columnmenu-popup');
                if (!header || !cell || !popup || !anchor.getClientRects().length) {
                    throw new Error('Grid Column Menu requires a visible native header cell, anchor and popup');
                }

                const sceneRect = scene.getBoundingClientRect();
                const headerRect = header.getBoundingClientRect();
                const anchorRect = anchor.getBoundingClientRect();
                const sceneWidth = scene.offsetWidth;
                const sceneHeight = scene.offsetHeight;
                const scaleX = sceneRect.width / sceneWidth;
                const scaleY = sceneRect.height / sceneHeight;
                if (![sceneRect.width, sceneRect.height, sceneWidth, sceneHeight, scaleX, scaleY]
                    .every(value => Number.isFinite(value) && value > 0)) {
                    throw new Error('Grid Column Menu positioning requires a measurable scene');
                }

                const direction = getComputedStyle(scene).direction;
                const marginInlineEnd = direction === 'rtl'
                    ? (anchorRect.left - sceneRect.left) / scaleX
                    : (sceneRect.right - anchorRect.right) / scaleX;
                const marginTop = (headerRect.bottom - sceneRect.top) / scaleY;
                if (![marginInlineEnd, marginTop].every(Number.isFinite) || marginInlineEnd < 0 || marginTop < 0) {
                    throw new Error('Grid Column Menu anchor must be inside its scene');
                }
                const round = (value: number) => Math.round(value * 1000) / 1000;
                write(overlay, {
                    'margin-inline-end': `${round(marginInlineEnd)}px`,
                    'margin-top': `${round(marginTop)}px`,
                });
                positioned = true;
                root.dataset.figmaReady = 'true';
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
            const scene = root.querySelector<HTMLElement>('[data-fk-grid-menu-scene]');
            const targets = new Set<Element>([root]);
            if (scene) {
                targets.add(scene);
                scene.querySelectorAll(
                    '[data-fk-grid-menu-popup], .k-grid-header, .k-grid-header-wrap, .k-grid-header-menu, .k-grid-columnmenu-popup',
                ).forEach(node => targets.add(node));
            }
            scene?.querySelectorAll<HTMLElement>('.k-grid-header-menu').forEach(anchor => {
                const cell = anchor.closest('th');
                if (cell) {
                    targets.add(cell);
                }
            });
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
        mutation.observe(root, {
            subtree: true,
            childList: true,
            characterData: true,
            attributes: true,
            attributeFilter: [ 'class', 'style', 'dir' ],
        });

        const theme = new MutationObserver(schedule);
        for (let ancestor = root.parentElement; ancestor; ancestor = ancestor.parentElement) {
            theme.observe(ancestor, { attributes: true, attributeFilter: [ 'class', 'style', 'dir' ] });
        }
        theme.observe(doc.head, { subtree: true, childList: true, characterData: true, attributes: true });

        function fontError() {
            fail(new Error('Grid menu positioning could not load its fonts'));
        }
        function stylesheetError(event: Event) {
            if (event.target instanceof HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`Grid menu positioning could not load stylesheet: ${event.target.href}`));
            }
        }
        doc.fonts.addEventListener('loading', schedule);
        doc.fonts.addEventListener('loadingdone', schedule);
        doc.fonts.addEventListener('loadingerror', fontError);
        root.addEventListener('scroll', schedule, true);
        view.addEventListener('resize', schedule);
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
        <Page ref={pageRef} name="Grid page" gap={96} data-figma-ready="pending">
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
                    <h1>Grid</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/grid">
                        Documentation
                    </a>
                    <p>
                        Grids allow users to view and efficiently manipulate large amounts of data
                        in a tabular format.
                    </p>
                </Column>
            </PageHeader>

            <LayoutGrid name="Grid component overview" columns={3} gap={96}>
                <Column name="Grid controls and cells" gap={64}>
                    <LayoutGrid name="Toolbar and grouping controls" columns={2} gap={64}>
                        <Column name="Grid toolbar parts" gap={64}>
                            <Example label="Grid Toolbar">
                                <StandaloneGridToolbar />
                            </Example>
                            <LayoutGrid name="Grid header icons" columns={3} gap={32}>
                                <ComponentSet name="Group Sort Icon" layout="column" gap={32}>
                                    <Example label="Ascending">
                                        <GroupSortIconExample type="Ascending" />
                                    </Example>
                                    <Example label="Descending">
                                        <GroupSortIconExample type="Descending" />
                                    </Example>
                                </ComponentSet>
                                <ComponentSet name="Sort Icon" layout="column" gap={32}>
                                    <Example label="Ascending">
                                        <SortIconExample type="Ascending" />
                                    </Example>
                                    <Example label="Descending">
                                        <SortIconExample type="Descending" />
                                    </Example>
                                </ComponentSet>
                                <ComponentSet name="Delete Group Button" layout="column" gap={32}>
                                    <Example label="Normal">
                                        <DeleteGroupButtonExample state="Normal" />
                                    </Example>
                                    <Example label="Hover">
                                        <DeleteGroupButtonExample state="Hover" />
                                    </Example>
                                </ComponentSet>
                            </LayoutGrid>
                        </Column>
                        <Column name="Grid grouping controls" gap={64}>
                            <Example label="Grouping Toolbar">
                                <StandaloneGroupingToolbar />
                            </Example>
                            <LayoutGrid name="Grouping icons and commands" columns={2} gap={32}>
                                <ComponentSet name="Grouping Row Icon" layout="column" gap={32}>
                                    <Example label="Collapsed">
                                        <GroupingRowIconExample state="Collapsed" />
                                    </Example>
                                    <Example label="Expanded">
                                        <GroupingRowIconExample state="Expanded" />
                                    </Example>
                                </ComponentSet>
                                <Example label="Control Buttons">
                                    <StandaloneControlButtons />
                                </Example>
                            </LayoutGrid>
                        </Column>
                    </LayoutGrid>

                    <ComponentSet name="Header Cell" layout="grid" columns={4} gap={32}>
                        {([ 'Normal', 'Focus' ] as const).flatMap(state =>
                            ([ 'Default', 'Sorted', 'Filterable', 'Filterable Sorted' ] as const).map(type => (
                                <Example key={`${type}-${state}`} label={`${type} / ${state}`}>
                                    <HeaderCellExample type={type} state={state} />
                                </Example>
                            ))
                        )}
                    </ComponentSet>

                    <ComponentSet name="Grid Column Menu" layout="grid" columns={4} gap={32}>
                        {([ 'Basic', 'Columns Expanded', 'Filter Expanded', 'Column Position Expanded' ] as const)
                            .map((view) => (
                                <Example key={view} label={view}>
                                    <GridColumnMenuExample view={view} />
                                </Example>
                            ))}
                    </ComponentSet>

                    <ComponentSet name="Grid Cell" layout="grid" columns={6} gap={32}>
                        {([ 'Default', 'Edit', 'Command', 'Selected', 'Group', 'Highlighted' ] as const)
                            .map((type) => (
                                <Example key={`${type}-Normal`} label={`${type} / Normal`}>
                                    <GridCellExample type={type} state="Normal" />
                                </Example>
                            ))}
                        {([ 'Default', 'Edit', 'Command', 'Selected', 'Group', 'Highlighted' ] as const)
                            .map((type) => (
                                <Example key={`${type}-Focus`} label={`${type} / Focus`}>
                                    <GridCellExample type={type} state="Focus" />
                                </Example>
                            ))}
                    </ComponentSet>

                    <ComponentSet name="Filter Cell" layout="grid" columns={4} gap={32}>
                        <Example label="Text">
                            <FilterCellExample type="Text" />
                        </Example>
                        <Example label="Date">
                            <FilterCellExample type="Date" />
                        </Example>
                        <Example label="DropDown">
                            <FilterCellExample type="DropDown" />
                        </Example>
                        <Example label="Numeric">
                            <FilterCellExample type="Numeric" />
                        </Example>
                    </ComponentSet>
                    <Example label="Grid Pager">
                        <StandaloneGridPager />
                    </Example>
                </Column>

                <Column name="Grid rows and columns" gap={48}>
                    <Example label="Header Row">
                        <StandaloneHeaderRow />
                    </Example>
                    <Example label="Filter Row">
                        <StandaloneFilterRow />
                    </Example>
                    <Example label="No Record Row">
                        <StandaloneNoRecordRow />
                    </Example>
                    <ComponentSet name="Grouping Row" layout="column" gap={32}>
                        <Example label="Default">
                            <GroupingRowExample type="Default" />
                        </Example>
                        <Example label="Sticky">
                            <GroupingRowExample type="Sticky" />
                        </Example>
                    </ComponentSet>
                    <ComponentSet name="Grid Row" layout="column" gap={32}>
                        <Example label="Basic / Default">
                            <GridRowExample type="Basic" state="Default" />
                        </Example>
                        <Example label="Basic / Hover">
                            <GridRowExample type="Basic" state="Hover" />
                        </Example>
                        <Example label="Selected / Default">
                            <GridRowExample type="Selected" state="Default" />
                        </Example>
                        <Example label="Selected / Hover">
                            <GridRowExample type="Selected" state="Hover" />
                        </Example>
                        <Example label="Highlighed / Default">
                            <GridRowExample type="Highlighed" state="Default" />
                        </Example>
                        <Example label="Highlighed / Hover">
                            <GridRowExample type="Highlighed" state="Hover" />
                        </Example>
                        <Example label="Highlighed / Selected">
                            <GridRowExample type="Highlighed" state="Selected" />
                        </Example>
                        <Example label="Pinned Row / Default">
                            <GridRowExample type="Pinned Row" state="Default" />
                        </Example>
                    </ComponentSet>
                    <ComponentSet name="Grid Column" layout="grid" columns={2} gap={32}>
                        <Example label="Normal">
                            <GridColumnExample state="Normal" />
                        </Example>
                        <Example label="Sorted">
                            <GridColumnExample state="Sorted" />
                        </Example>
                    </ComponentSet>
                </Column>

                <Column name="Grid full examples">
                    <ComponentSet name="Grid" layout="column" gap={32}>
                        <Example label="Basic">
                            <GridBasic />
                        </Example>
                        <Example label="Editing">
                            <GridEditing />
                        </Example>
                        <Example label="Filtering">
                            <GridFiltering />
                        </Example>
                        <Example label="No Records">
                            <GridNoRecords />
                        </Example>
                        <Example label="Column Menu">
                            <GridColumnMenuView />
                        </Example>
                        <Example label="Grouping">
                            <GridGrouping />
                        </Example>
                        <Example label="Sorting">
                            <GridSorting />
                        </Example>
                        <Example label="Smart Search">
                            <GridSmartSearch />
                        </Example>
                        <Example label="Pinned Row">
                            <GridPinned />
                        </Example>
                        <Example label="Sticky Group Header and Footer">
                            <GridSticky />
                        </Example>
                    </ComponentSet>
                </Column>
            </LayoutGrid>

            <Column name="Base examples" gap={96}>
                <LayoutGrid name="Grid base examples" columns={2} gap={64}>
                    <Example label="Grid Toolbar base">
                        <BaseGridToolbar />
                    </Example>
                    <Example label="Grouping Toolbar base">
                        <BaseGroupingToolbar />
                    </Example>
                    <Example label="Grouping Row base">
                        <BaseGroupingRow />
                    </Example>
                    <Example label="Column Menu header base">
                        <BaseColumnMenu />
                    </Example>
                    <Example label="Grid Header Cell base">
                        <BaseGridHeaderCell />
                    </Example>
                    <Example label="Grouping Footer base">
                        <BaseGroupingFooter />
                    </Example>
                    <Example label="Filter Cell base">
                        <BaseFilterCell />
                    </Example>
                    <ComponentSet name="_Base Grid Cell" layout="grid" columns={2} gap={32}>
                        <Example label="Medium">
                            <BaseGridCell size="Medium" />
                        </Example>
                        <Example label="Small">
                            <BaseGridCell size="Small" />
                        </Example>
                    </ComponentSet>
                </LayoutGrid>
            </Column>
        </Page>
    );
}
