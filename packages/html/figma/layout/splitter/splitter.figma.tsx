import { Splitter, SplitterPane, SplitterSplitbar } from '../../../src/splitter';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type Orientation = 'horizontal' | 'vertical';
type PaneContent = 'Resizable And Collapsible' | 'Resizable Only';
type Direction =
    | 'Collapse Up'
    | 'Collapse Down'
    | 'Resize Horizontal'
    | 'Resize Vertical'
    | 'Collapse Left'
    | 'Collapse Right';
type State = 'Normal' | 'Hover' | 'Focus';

const paneContents: PaneContent[] = [
    'Resizable And Collapsible',
    'Resizable Only',
    'Resizable Only',
    'Resizable And Collapsible',
];

const splitterVariants = [
    { orientation: 'horizontal', variant: 'Horizontal', label: 'Splitter - Horizontal', height: 156 },
    { orientation: 'vertical', variant: 'Vertical', label: 'Splitter - Horizontal', height: 566 },
] as const;

const splitbarStates: State[] = [ 'Normal', 'Hover', 'Focus' ];

const splitbarDirections: {
    direction: Direction;
    orientation: Orientation;
    collapsePrev: boolean;
    collapseNext: boolean;
}[] = [
    { direction: 'Collapse Right', orientation: 'horizontal', collapsePrev: false, collapseNext: true },
    { direction: 'Collapse Left', orientation: 'horizontal', collapsePrev: true, collapseNext: false },
    { direction: 'Resize Vertical', orientation: 'horizontal', collapsePrev: false, collapseNext: false },
    { direction: 'Resize Horizontal', orientation: 'vertical', collapsePrev: false, collapseNext: false },
    { direction: 'Collapse Down', orientation: 'vertical', collapsePrev: true, collapseNext: false },
    { direction: 'Collapse Up', orientation: 'vertical', collapsePrev: false, collapseNext: true },
];

function renderPane(key: string, content: PaneContent, collapsible: boolean) {
    return (
        <SplitterPane key={key} collapsible={collapsible} data-figma-name="Pane">
            <span
                data-figma-name={content}
                style={{
                    position: 'relative',
                    left: collapsible ? 22 : 10,
                    top: 9,
                    display: 'inline-block',
                    width: 112,
                    lineHeight: '24px',
                    whiteSpace: 'pre-line',
                }}
            >
                {content === 'Resizable And Collapsible' ? 'Resizable And\nCollapsible' : content}
            </span>
        </SplitterPane>
    );
}

function renderSplitterBar(
    key: string,
    orientation: Orientation,
    direction: Direction,
    collapsePrev: boolean,
    collapseNext: boolean,
) {
    return (
        <SplitterSplitbar
            key={key}
            orientation={orientation}
            draggable
            collapsePrev={collapsePrev}
            collapseNext={collapseNext}
            ariaLabel="Pane separator"
            data-figma-name="Splitbar"
            data-figma-instance="Splitbar"
            data-figma-instance-variant={`Direction=${direction}, State=Normal`}
        />
    );
}

function renderSplitter(variant: typeof splitterVariants[number]) {
    const directions: [ Direction, boolean, boolean ][] = variant.orientation === 'horizontal'
        ? [ [ 'Collapse Left', true, false ], [ 'Resize Vertical', false, false ], [ 'Collapse Right', false, true ] ]
        : [ [ 'Collapse Down', true, false ], [ 'Resize Horizontal', false, false ], [ 'Collapse Up', false, true ] ];

    return (
        <Splitter
            data-figma-component="Splitter"
            data-figma-variant={`Orientation=${variant.variant}`}
            orientation={variant.orientation}
            style={{ width: 998, height: variant.height }}
        >
            <div
                data-figma-name="Splitter Slot"
                data-figma-slot="Splitter Slot"
                style={{
                    display: 'flex',
                    flexDirection: variant.orientation === 'horizontal' ? 'row' : 'column',
                    flex: '1 1 auto',
                    width: '100%',
                    height: '100%',
                    minWidth: 0,
                    minHeight: 0,
                }}
            >
                {paneContents.flatMap((content, index) => [
                    renderPane(`pane-${index + 1}`, content, index === 0 || index === paneContents.length - 1),
                    ...(index < directions.length
                        ? [ renderSplitterBar(
                            `splitbar-${index + 1}`,
                            variant.orientation,
                            ...directions[index],
                        ) ]
                        : []),
                ])}
            </div>
        </Splitter>
    );
}

function renderSplitbarVariant(
    direction: typeof splitbarDirections[number],
    state: State,
) {
    const variant = `Direction=${direction.direction}, State=${state}`;
    const hostStyle = direction.orientation === 'horizontal'
        ? { width: 12, height: 202 }
        : { width: 202, height: 12 };

    return (
        <Splitter
            key={variant}
            data-figma-component="Splitbar"
            data-figma-variant={variant}
            data-figma-component-part=".k-splitbar"
            aria-hidden="true"
            orientation={direction.orientation}
            style={{ ...hostStyle, visibility: 'hidden' }}
        >
            <SplitterPane collapsible={direction.collapsePrev} />
            <SplitterSplitbar
                orientation={direction.orientation}
                draggable
                collapsePrev={direction.collapsePrev}
                collapseNext={direction.collapseNext}
                hover={state === 'Hover'}
                focus={state === 'Focus'}
                ariaLabel="Pane separator"
                data-figma-name="Splitbar"
                style={{ visibility: 'visible' }}
            />
            <SplitterPane collapsible={direction.collapseNext} />
        </Splitter>
    );
}

function HiddenBlueprintFrame() {
    return (
        <div
            data-figma-name="Frame 8365"
            data-figma-hidden=""
            aria-hidden="true"
            hidden
        />
    );
}

export default function SplitterFigmaPage() {
    return (
        <Page name="Splitter page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    style={{
                        width: 497,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                >
                    <HiddenBlueprintFrame />
                    <HiddenBlueprintFrame />
                </Frame>
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1>Splitter</h1>
                    <p>
                        The Splitter component provides a dynamic layout of resizable, expandable, and collapsible panes.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Component sets" gap={96} align="start">
                <ComponentSet
                    name="Splitbar"
                    layout="column"
                    padding={18}
                    gap={58}
                    leadingContent={(
                        <Column name="Splitbar states" gap={58} align="end">
                            {splitbarStates.map((state) => (
                                <Row
                                    key={state}
                                    name={`${state} state label`}
                                    align="center"
                                    style={{
                                        width: 40,
                                        height: 202,
                                        justifyContent: 'flex-end',
                                        color: 'var(--kendo-color-subtle)',
                                        font: '400 12px/1.5 Inter, sans-serif',
                                        textTransform: 'uppercase',
                                    }}
                                >
                                    {state}
                                </Row>
                            ))}
                        </Column>
                    )}
                >
                    {splitbarStates.map((state) => (
                        <Row key={state} name={`${state} splitbars`} gap={40} align="start">
                            <Row name={`${state} vertical splitbars`} gap={40} align="start">
                                {splitbarDirections.slice(0, 3).map((direction) => (
                                    renderSplitbarVariant(direction, state)
                                ))}
                            </Row>
                            <Column name={`${state} horizontal splitbars`} gap={82} align="start">
                                {splitbarDirections.slice(3).map((direction) => (
                                    renderSplitbarVariant(direction, state)
                                ))}
                            </Column>
                        </Row>
                    ))}
                </ComponentSet>

                <ComponentSet name="Splitter" layout="column" padding={19} gap={37}>
                    {splitterVariants.map((variant) => (
                        <Example key={variant.orientation} label={variant.label}>
                            {renderSplitter(variant)}
                        </Example>
                    ))}
                </ComponentSet>
            </Row>
        </Page>
    );
}
