import { Splitter, SplitterPane, SplitterSplitbar } from '../../../src/splitter';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';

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
    { orientation: 'horizontal', label: 'Horizontal', height: 156 },
    { orientation: 'vertical', label: 'Vertical', height: 566 },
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
                style={{ display: 'block', padding: '9px 22px', lineHeight: '24px', whiteSpace: 'pre-line' }}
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
            data-figma-variant={`Orientation=${variant.label}`}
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

    return (
        <Example key={variant} label={`${direction.direction} / ${state}`}>
            <Splitter orientation={direction.orientation} style={{ width: 202, height: 202 }}>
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
                    data-figma-component="Splitbar"
                    data-figma-variant={variant}
                />
                <SplitterPane collapsible={direction.collapseNext} />
            </Splitter>
        </Example>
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

            <Column name="Component sets" gap={96}>
                <ComponentSet name="Splitter" layout="column" gap={32}>
                    {splitterVariants.map((variant) => (
                        <Example key={variant.orientation} label={variant.label}>
                            {renderSplitter(variant)}
                        </Example>
                    ))}
                </ComponentSet>

                <ComponentSet name="Splitbar" layout="grid" columns={6} gap={24}>
                    {splitbarStates.flatMap((state) => splitbarDirections.map((direction) => (
                        renderSplitbarVariant(direction, state)
                    )))}
                </ComponentSet>
            </Column>
        </Page>
    );
}
