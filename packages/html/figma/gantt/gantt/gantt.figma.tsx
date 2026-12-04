import { useLayoutEffect, useRef, useState } from 'react';
import { Button } from '../../../src/button';
import { Gantt, GanttHeaderToolbar, GanttLine, GanttNormal, GanttTask, GanttTaskContent, GanttTaskDot, GanttTaskWrap } from '../../../src/gantt';
import { Icon } from '../../../src/icon';
import { SegmentedControl, SegmentedControlButton } from '../../../src/segmented-control';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './gantt.css';

const taskSet = 'Gantt Task Item / Task';
const summarySet = 'Gantt Task Item / Task Summary';
const reorderPreviewSet = 'Gantt Task Item / Reorder Preview';
const milestoneSet = 'Gantt Task Item / Milestone';
const plannedTaskSet = 'Gantt Task Item / Planned Task';
const dependencyDotSet = 'Gantt Task Item / Dependency Dot';
const connectorSet = 'Task Connector';

const taskTypes = [
    { name: 'Normal', statusClass: '' },
    { name: 'Early Done', statusClass: 'k-task-advanced' },
    { name: 'Task Delay', statusClass: 'k-task-delayed' },
    { name: 'Time Delay', statusClass: '' },
] as const;
type TaskType = (typeof taskTypes)[number]['name'];
type TaskState = 'Normal' | 'Hover' | 'Selected';

const taskRows: [TaskType, TaskState][] = [
    ['Normal', 'Normal'],
    ['Early Done', 'Normal'],
    ['Task Delay', 'Normal'],
    ['Time Delay', 'Normal'],
    ['Normal', 'Hover'],
    ['Early Done', 'Hover'],
    ['Task Delay', 'Hover'],
    ['Time Delay', 'Hover'],
    ['Normal', 'Selected'],
    ['Early Done', 'Selected'],
    ['Task Delay', 'Selected'],
    ['Time Delay', 'Selected'],
];

const summaryVariants: ['Normal' | 'Delayed', 'Normal' | 'Selected'][] = [
    ['Normal', 'Normal'],
    ['Delayed', 'Normal'],
    ['Normal', 'Selected'],
    ['Delayed', 'Selected'],
];

const milestoneStates = ['Normal', 'Selected', 'Early Done', 'Delayed', 'Focus'] as const;
const reorderVariants = [
    ['Insert in group', 'plus', 'Insert Item In Group'],
    ['Unable to drop', 'cancel', 'Unable To Drop'],
    ['Insert below', 'insert-middle', 'Insert Item Below'],
] as const;
const plannedStates = ['Normal', 'Hover', 'Single'] as const;

const contextStyle = (width: number, height: number) => ({
    width,
    height,
    display: 'block',
    position: 'relative' as const,
    overflow: 'visible',
    border: 0,
    borderRadius: 0,
    background: 'transparent',
});

function renderTask(type: TaskType, state: TaskState) {
    const timeDelay = type === 'Time Delay';
    const hovered = state === 'Hover';
    const taskX = hovered && (timeDelay || type === 'Task Delay') ? 16 : 0;
    const expandedHover = hovered && type === 'Task Delay';
    const frameWidth = expandedHover ? 304 : 272;
    const frameHeight = expandedHover ? 36 : 24;
    const taskWidth = timeDelay ? 208 : 272;
    const statusClass = taskTypes.find((item) => item.name === type)?.statusClass || '';
    const taskClass = [statusClass, state === 'Selected' ? 'k-selected' : '', hovered ? 'k-hover' : ''].filter(Boolean).join(' ');
    const variant = `Task Type=${type}, State=${state}`;

    return (
        <Example key={variant} label={variant}>
            <Gantt
                className={hovered ? 'k-hover' : ''}
                data-figma-component={taskSet}
                data-figma-variant={variant}
                style={{
                    ...contextStyle(frameWidth, frameHeight),
                    ...(expandedHover ? { marginLeft: -16, marginRight: -16 } : {}),
                }}
            >
                <GanttTaskWrap
                    type="single"
                    className={hovered ? 'k-origin' : ''}
                    style={{ position: 'absolute', left: taskX - 21, top: -5 }}
                >
                    <GanttTask
                        type="single"
                        ariaLevel={1}
                        aria-label="Task"
                        className={taskClass}
                        style={{ width: taskWidth, height: 24 }}
                    >
                        <div className="k-task-complete" aria-hidden="true" data-figma-name="Progress" style={{ width: 132, height: 24 }} />
                        <GanttTaskContent content="Task" data-figma-name="Task" />
                    </GanttTask>
                    {timeDelay && (
                        <div
                            className="k-task-offset"
                            aria-hidden="true"
                            data-figma-name="Delayed Time"
                            style={{ width: 64, height: 24, flex: 'none' }}
                        />
                    )}
                    {hovered && (
                        <>
                            <GanttTaskDot
                                position="start"
                                data-figma-instance={dependencyDotSet}
                                data-figma-name={dependencyDotSet}
                                data-figma-instance-variant="State=Normal"
                            />
                            <GanttTaskDot
                                position="end"
                                className="k-hover"
                                data-figma-instance={dependencyDotSet}
                                data-figma-name={dependencyDotSet}
                                data-figma-instance-variant="State=Hover"
                            />
                        </>
                    )}
                </GanttTaskWrap>
                {hovered && (
                    <Icon
                        icon="caret-alt-right"
                        variant="outline"
                        data-figma-instance="caret-alt-right"
                        data-figma-instance-variant="Style=Outline"
                        data-figma-instance-part="svg"
                        data-figma-name="caret-alt-right"
                        aria-hidden="true"
                        style={{ position: 'absolute', left: taskX + 123, top: 36, width: 16, height: 16 }}
                    />
                )}
            </Gantt>
        </Example>
    );
}

function renderSummary(status: 'Normal' | 'Delayed', state: 'Normal' | 'Selected') {
    const delayed = status === 'Delayed';
    const width = delayed ? 272 : 270;
    const progressWidth = delayed ? 98 : 200;
    const variant = `Status=${status}, State=${state}`;

    return (
        <Example key={variant} label={variant}>
            <Gantt
                data-figma-component={summarySet}
                data-figma-variant={variant}
                style={contextStyle(width, 10)}
            >
                <GanttTask
                    type="summary"
                    ariaLevel={1}
                    aria-label="Task Summary"
                    className={[delayed ? 'k-task-delayed' : '', state === 'Selected' ? 'k-selected' : ''].filter(Boolean).join(' ')}
                    style={{ width, height: 10 }}
                >
                    <div className="k-task-summary-progress" aria-hidden="true" data-figma-name="Progress" style={{ width: progressWidth }}>
                        <div className="k-task-summary-complete" data-figma-name="Progress" style={{ width: progressWidth, height: 10 }} />
                    </div>
                    {delayed && (
                        <div
                            className="k-task-offset"
                            aria-hidden="true"
                            data-figma-name="Delayed Time"
                            style={{ position: 'absolute', left: 184, top: 0, width: 88, height: 10 }}
                        />
                    )}
                </GanttTask>
            </Gantt>
        </Example>
    );
}

function renderReorderPreview(type: (typeof reorderVariants)[number][0], icon: string, label: string) {
    const disabled = type === 'Unable to drop';

    return (
        <Example key={type} label={`Type=${type}`}>
            <Gantt
                data-figma-component={reorderPreviewSet}
                data-figma-variant={`Type=${type}`}
                style={contextStyle(260, 34)}
            >
                <div
                    data-figma-fill="--kendo-color-base-subtle"
                    style={{
                        boxSizing: 'border-box',
                        display: 'flex',
                        alignItems: 'center',
                        gap: 4,
                        width: 260,
                        height: 34,
                        padding: '5px 8px',
                        borderRadius: 4,
                        background: 'var(--kendo-color-base-subtle)',
                        color: 'var(--kendo-color-on-app-surface)',
                        opacity: disabled ? 0.6 : 1,
                    }}
                >
                    <Icon
                        icon={icon}
                        variant="outline"
                        data-figma-instance={icon}
                        data-figma-instance-variant="Style=Outline"
                        data-figma-instance-part="svg"
                        data-figma-name="Icon"
                        aria-hidden="true"
                        style={{ flex: 'none', width: 16, height: 16 }}
                    />
                    <span data-figma-name="Label">{label}</span>
                </div>
            </Gantt>
        </Example>
    );
}

function renderMilestone(state: (typeof milestoneStates)[number]) {
    const classes = [
        state === 'Selected' ? 'k-selected' : '',
        state === 'Early Done' ? 'k-task-advanced' : '',
        state === 'Delayed' ? 'k-task-delayed' : '',
    ].filter(Boolean).join(' ');
    const variant = `State=${state}`;

    return (
        <Example key={variant} label={variant}>
            <Gantt
                data-figma-component={milestoneSet}
                data-figma-variant={variant}
                style={contextStyle(22.627, 22.627)}
            >
                <GanttTask
                    type="milestone"
                    ariaLevel={1}
                    aria-label="Milestone"
                    className={classes}
                    tabIndex={state === 'Focus' ? 0 : undefined}
                    autoFocus={state === 'Focus'}
                    data-figma-name="Milestone"
                    style={{ position: 'absolute', left: 3.3135, top: 3.3135, width: 16, height: 16 }}
                />
            </Gantt>
        </Example>
    );
}

function renderPlannedTask(state: (typeof plannedStates)[number]) {
    const single = state === 'Single';

    return (
        <Example key={state} label={`State=${state}`}>
            <Gantt
                className={state === 'Hover' ? 'k-hover' : ''}
                data-figma-component={plannedTaskSet}
                data-figma-variant={`State=${state}`}
                style={contextStyle(single ? 6 : 155, 6)}
            >
                <div className="k-task-planned" style={{ width: single ? 6 : 155, height: 6 }}>
                    <span className="k-task-moment k-moment-left" aria-hidden="true" data-figma-name="Moment" />
                    {!single && (
                        <>
                            <span className="k-task-duration" aria-hidden="true" data-figma-name="Duration" style={{ width: 145, flex: 'none' }} />
                            <span className="k-task-moment k-moment-right" aria-hidden="true" data-figma-name="Moment" />
                        </>
                    )}
                </div>
            </Gantt>
        </Example>
    );
}

function renderDependencyDot(state: 'Normal' | 'Hover') {
    return (
        <Example key={state} label={`State=${state}`}>
            <Gantt
                data-figma-component={dependencyDotSet}
                data-figma-component-part=".k-task-dot"
                data-figma-variant={`State=${state}`}
                style={contextStyle(8, 8)}
            >
                <GanttTaskDot
                    className={state === 'Hover' ? 'k-hover' : ''}
                    data-figma-name="Dependency Dot"
                    style={{ position: 'relative', width: 8, height: 8, display: 'block' }}
                />
            </Gantt>
        </Example>
    );
}

function renderConnector(state: 'Normal' | 'Selected') {
    const className = state === 'Selected' ? 'k-selected' : '';
    const variant = `State=${state}`;

    return (
        <Example key={state} label={variant}>
            <Gantt
                data-figma-component={connectorSet}
                data-figma-variant={variant}
                style={contextStyle(18, 55)}
            >
                <div className="k-gantt-dependencies" aria-hidden="true" style={{ width: 18, height: 55, opacity: 1 }}>
                    <GanttLine orientation="horizontal" className={className} data-figma-name="Vector" style={{ left: 0, top: 0, width: 18 }} />
                    <GanttLine orientation="vertical" className={className} data-figma-name="Vector" style={{ left: 16, top: 0, height: 25 }} />
                    <GanttLine orientation="horizontal" className={className} data-figma-name="Vector" style={{ left: 0, top: 25, width: 16 }} />
                    <GanttLine orientation="vertical" className={className} data-figma-name="Vector" style={{ left: 0, top: 25, height: 25 }} />
                    <GanttLine orientation="horizontal" className={className} data-figma-name="Vector" style={{ left: 3, top: 50, width: 5 }}>
                        <span className="k-arrow-e" data-figma-name="Arrow" />
                    </GanttLine>
                </div>
            </Gantt>
        </Example>
    );
}

function ToolbarExample() {
    return (
        <Gantt
            data-figma-name="Gantt Toolbar"
            style={contextStyle(1023, 60)}
        >
            <GanttHeaderToolbar aria-label="Toolbar">
                <Button icon="plus"><span data-figma-name="Label">Button</span></Button>
                <Button icon="file-pdf"><span data-figma-name="Label">Button</span></Button>
                <span className="k-spacer" />
                <SegmentedControl data-figma-name="Views">
                    <SegmentedControlButton selected data-figma-name="Day">Day</SegmentedControlButton>
                    <SegmentedControlButton data-figma-name="Week">Week</SegmentedControlButton>
                    <SegmentedControlButton data-figma-name="Month">Month</SegmentedControlButton>
                    <SegmentedControlButton data-figma-name="Year">Year</SegmentedControlButton>
                </SegmentedControl>
            </GanttHeaderToolbar>
        </Gantt>
    );
}

function WeekViewHeader() {
    return (
        <GanttHeaderToolbar aria-label="Toolbar">
            <Button className="k-gantt-toggle" icon="layout-1-by-4" aria-label="Toggle TreeList" />
            <Button className="k-gantt-create" icon="plus">Add Task</Button>
            <span className="k-spacer" />
            <div className="k-gantt-views-wrapper">
                <select className="k-picker k-dropdown-list k-dropdown k-views-dropdown" aria-label="Select view">
                    <option value="day">Day</option>
                    <option value="week">Week</option>
                    <option value="month">Month</option>
                </select>
                <SegmentedControl className="k-gantt-views" data-figma-name="Views">
                    <SegmentedControlButton data-figma-name="Day">Day</SegmentedControlButton>
                    <SegmentedControlButton selected data-figma-name="Week">Week</SegmentedControlButton>
                    <SegmentedControlButton data-figma-name="Month">Month</SegmentedControlButton>
                </SegmentedControl>
            </div>
        </GanttHeaderToolbar>
    );
}

export default function GanttFigmaPage() {
    const pageRef = useRef<HTMLDivElement>(null);
    const [positioningError, setPositioningError] = useState<Error | null>(null);

    useLayoutEffect(() => {
        const page = pageRef.current;
        if (!page) {
            throw new Error('Gantt positioning requires its mounted page');
        }
        const root = page;
        const doc = root.ownerDocument;
        const browser = doc.defaultView;
        if (!browser) {
            throw new Error('Gantt positioning requires a browser window');
        }
        const view = browser;
        let disposed = false;
        let failed = false;
        let positioned = false;
        let frame: number | undefined;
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
            const result = Number.parseFloat(value);
            if (!Number.isFinite(result)) {
                throw new Error(`Gantt segmented control requires a resolved pixel length, got "${value}"`);
            }
            return result;
        }

        function coordinates(container: HTMLElement) {
            const style = view.getComputedStyle(container);
            const bounds = container.getBoundingClientRect();
            const borderBox = style.boxSizing === 'border-box';
            const width = pixels(style.width) + (borderBox ? 0
                : pixels(style.paddingLeft) + pixels(style.paddingRight) + pixels(style.borderLeftWidth) + pixels(style.borderRightWidth));
            const scaleX = bounds.width / width;
            if (!Number.isFinite(scaleX) || scaleX <= 0) {
                throw new Error('Gantt segmented control requires a measurable, positive-width container');
            }
            return (node: Element) => {
                const box = node.getBoundingClientRect();
                return {
                    x: (box.left - bounds.left) / scaleX - pixels(style.borderLeftWidth) + container.scrollLeft,
                    width: box.width / scaleX,
                };
            };
        }

        function positionThumbs() {
            root.querySelectorAll<HTMLElement>('.k-segmented-control').forEach(control => {
                if (!control.getClientRects().length) {
                    return;
                }
                const thumbs = control.querySelectorAll<HTMLElement>(':scope > .k-segmented-control-thumb');
                const selected = control.querySelectorAll<HTMLElement>(':scope > .k-segmented-control-button.k-selected');
                if (thumbs.length !== 1 || selected.length > 1) {
                    throw new Error('A Gantt segmented control requires one native thumb and at most one selected button');
                }
                const thumb = thumbs[0];
                if (!selected.length) {
                    write(thumb, { display: 'none' });
                    return;
                }
                write(thumb, { display: '', transition: 'none' });
                if (thumb.offsetParent !== control) {
                    throw new Error('A Gantt segmented thumb must be positioned inside its control');
                }
                const box = coordinates(control)(selected[0]);
                write(thumb, { display: '', transition: 'none', left: `${box.x}px`, width: `${box.width}px` });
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
                .some(link => !link.disabled && (!link.media || view.matchMedia(link.media).matches) &&
                    (!link.sheet || link.sheet.href !== link.href));
            if (disposed || failed || pendingStyles || doc.fonts.status !== 'loaded' || !root.getBoundingClientRect().width) {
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
            attributeFilter: ['class', 'style', 'dir'],
        });
        const theme = new MutationObserver(schedule);
        for (let ancestor = root.parentElement; ancestor; ancestor = ancestor.parentElement) {
            theme.observe(ancestor, { attributes: true, attributeFilter: ['class', 'style', 'dir'] });
        }
        theme.observe(doc.head, { subtree: true, childList: true, characterData: true, attributes: true });

        function fontError() {
            fail(new Error('Gantt positioning could not load its fonts'));
        }
        function stylesheetError(event: Event) {
            if (event.target instanceof view.HTMLLinkElement && event.target.relList.contains('stylesheet')) {
                fail(new Error(`Gantt positioning could not load stylesheet: ${event.target.href}`));
            }
        }

        doc.fonts.addEventListener('loading', schedule);
        doc.fonts.addEventListener('loadingdone', schedule);
        doc.fonts.addEventListener('loadingerror', fontError);
        root.addEventListener('scroll', schedule, true);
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
            doc.removeEventListener('load', schedule, true);
            doc.removeEventListener('error', stylesheetError, true);
            originals.forEach((properties, node) => properties.forEach(({ value, priority }, property) => {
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
        <Page ref={pageRef} name="Gantt page" gap={96} data-figma-ready="pending">
            <PageHeader name="Header" gap={128} align="center">
                <Frame
                    name="Illustration placeholder"
                    style={{
                        display: 'grid',
                        placeItems: 'center',
                        width: 497,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                >
                    <div
                        aria-hidden="true"
                        style={{
                            width: 416.538,
                            height: 157.846,
                            borderRadius: 8,
                            background: 'var(--kendo-color-app-surface)',
                        }}
                    />
                </Frame>
                <Column name="Header text" gap={24} style={{ width: 900, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1>Gantt</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/gantt">
                        Documentation
                    </a>
                    <p>Gantt charts are project management tools for displaying hierarchical tasks, schedules, and dependencies in tabular and timeline formats.</p>
                </Column>
            </PageHeader>

            <ComponentSet name={taskSet} layout="grid" columns={4} gap={32}>
                {taskRows.map(([type, state]) => renderTask(type, state))}
            </ComponentSet>

            <Row name="Summary and reorder variants" gap={48} align="start">
                <ComponentSet name={summarySet} layout="grid" columns={2} gap={32}>
                    {summaryVariants.map(([status, state]) => renderSummary(status, state))}
                </ComponentSet>
                <ComponentSet name={reorderPreviewSet} gap={32}>
                    {reorderVariants.map(([type, icon, label]) => renderReorderPreview(type, icon, label))}
                </ComponentSet>
            </Row>

            <Row name="Milestone and planned task variants" gap={48} align="start">
                <ComponentSet name={milestoneSet} layout="grid" columns={5} gap={32}>
                    {milestoneStates.map(renderMilestone)}
                </ComponentSet>
                <ComponentSet name={plannedTaskSet} gap={32}>
                    {plannedStates.map(renderPlannedTask)}
                </ComponentSet>
            </Row>

            <Row name="Dependency examples" gap={48} align="start">
                <ComponentSet name={dependencyDotSet} gap={32}>
                    {(['Normal', 'Hover'] as const).map(renderDependencyDot)}
                </ComponentSet>
                <ComponentSet name={connectorSet} layout="grid" columns={2} gap={32}>
                    {(['Normal', 'Selected'] as const).map(renderConnector)}
                </ComponentSet>
            </Row>

            <Row name="Gantt examples" gap={48} align="start">
                <Example label="Gantt Toolbar">
                    <ToolbarExample />
                </Example>
                <Example label="Drop Hint">
                    <Gantt data-figma-name="Drop Hint" style={contextStyle(16, 16)}>
                        <Icon
                            icon="drag-and-drop"
                            variant="outline"
                            data-figma-name="drag-and-drop"
                            aria-hidden="true"
                            style={{ width: 16, height: 16 }}
                        />
                    </Gantt>
                </Example>
            </Row>

            <Example label="Gantt - Week View">
                <GanttNormal
                    data-figma-name="Gantt - Week View"
                    flexBasis="40%"
                    gridContentHeight="367px"
                    tablesWidth="900px"
                    tablesHeight="529px"
                    headerToolbar={<WeekViewHeader />}
                    style={{ width: 1023, height: 529 }}
                />
            </Example>
        </Page>
    );
}
