import { Icon } from '../../../src/icon';
import { PanelBar, PanelBarGroup, PanelBarItem } from '../../../src/panelbar';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type PanelBarState = {
    label: string;
    rootValue: string;
    childValue: string;
    hover: boolean;
    focus: boolean;
    disabled: boolean;
    selected: boolean;
};

const rootStates: PanelBarState[] = [
    { label: 'Normal', rootValue: 'Normal', childValue: 'Normal', hover: false, focus: false, disabled: false, selected: false },
    { label: 'Hover', rootValue: 'Hover', childValue: 'Hover', hover: true, focus: false, disabled: false, selected: false },
    { label: 'Focus', rootValue: 'Focus', childValue: 'Focus', hover: false, focus: true, disabled: false, selected: false },
    { label: 'Hover Focus', rootValue: 'Hover Focus', childValue: 'Hover Focus', hover: true, focus: true, disabled: false, selected: false },
    { label: 'Disabled', rootValue: 'Disabled', childValue: 'Disabled', hover: false, focus: false, disabled: true, selected: false },
    { label: 'Selected', rootValue: 'Selected', childValue: 'Selected', hover: false, focus: false, disabled: false, selected: true },
    { label: 'Selected Hover', rootValue: 'Selected Hover', childValue: 'Selected Hover', hover: true, focus: false, disabled: false, selected: true },
    { label: 'Selected Focus', rootValue: 'Selected Focus', childValue: 'Selected Focus', hover: false, focus: true, disabled: false, selected: true },
    {
        label: 'Selected Focus Hover',
        rootValue: 'Selected Hover Focus',
        childValue: 'Selected Focus Hover',
        hover: true,
        focus: true,
        disabled: false,
        selected: true,
    },
];

const rootModes = [
    { value: 'Collapsed', expanded: false },
    { value: 'Expanded', expanded: true },
] as const;

const description = 'PanelBars organize content in an accordion-style collapsible structure, enabling users to control the visibility of information.';
const descriptionIdentity = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';

function itemStateProps(state: PanelBarState) {
    return {
        hover: state.hover,
        focus: state.focus,
        disabled: state.disabled,
        selected: state.selected,
        ariaSelected: state.selected,
    };
}

function HiddenPanelBarGroup() {
    return (
        <PanelBarGroup
            data-figma-name="PanelBar Slot"
            data-figma-slot="PanelBar Slot"
            data-figma-hidden=""
            hidden
            ariaHidden
        />
    );
}

function RootItemVariant({ state, mode }: { state: PanelBarState; mode: typeof rootModes[number] }) {
    return (
        <Example label={`${mode.value} / ${state.label}`}>
            <PanelBar style={{ width: 316 }}>
                <PanelBarItem
                    data-figma-name="_Base PanelBar Root Item"
                    data-figma-component="Root Item"
                    data-figma-variant={`Mode=${mode.value}, State=${state.rootValue}`}
                    header
                    expanded={mode.expanded}
                    icon="folder"
                    text="Root Item"
                    {...itemStateProps(state)}
                >
                    <HiddenPanelBarGroup />
                </PanelBarItem>
            </PanelBar>
        </Example>
    );
}

function ChildItemVariant({
    level,
    mode,
    state,
}: {
    level: '0' | '1';
    mode: typeof rootModes[number] | null;
    state: PanelBarState;
}) {
    const modeValue = mode?.value ?? 'N/A';

    return (
        <Example label={`Level ${level} / ${modeValue} / ${state.label}`}>
            <PanelBar style={{ width: 316 }}>
                <PanelBarItem header expanded text="Root Item">
                    <PanelBarGroup>
                        <PanelBarItem
                            data-figma-name="_Base PanelBar Child Item"
                            data-figma-component="Child Item"
                            data-figma-variant={`Level=${level}, Mode=${modeValue}, State=${state.childValue}`}
                            level={Number(level)}
                            expanded={mode?.expanded ?? false}
                            icon="folder"
                            text={level === '0' ? 'Child Item' : 'Child Item Level 1'}
                            {...itemStateProps(state)}
                        >
                            {level === '0' && <HiddenPanelBarGroup />}
                        </PanelBarItem>
                    </PanelBarGroup>
                </PanelBarItem>
            </PanelBar>
        </Example>
    );
}

function StandalonePanelBarExample() {
    return (
        <Example label="PanelBar">
            <PanelBar
                data-figma-name="PanelBar"
                data-figma-component="PanelBar"
                data-figma-sizing="fixed,fixed"
                style={{ width: 298 }}
            >
                <PanelBarItem
                    data-figma-name="Root Item"
                    data-figma-instance="Root Item"
                    data-figma-instance-variant="Mode=Collapsed, State=Normal"
                    header
                    text="Root Item"
                >
                    <HiddenPanelBarGroup />
                </PanelBarItem>
                <PanelBarItem
                    data-figma-name="Root Item"
                    data-figma-instance="Root Item"
                    data-figma-instance-variant="Mode=Expanded, State=Selected"
                    header
                    expanded
                    selected
                    ariaSelected
                    text="Root Item"
                >
                    <PanelBarGroup data-figma-name="PanelBar Slot" data-figma-slot="PanelBar Slot">
                        <PanelBarItem
                            data-figma-name="Child Item"
                            data-figma-instance="Child Item"
                            data-figma-instance-variant="Level=0, Mode=Expanded, State=Normal"
                            level={0}
                            expanded
                            icon="folder"
                            text="Child Item"
                        >
                            <HiddenPanelBarGroup />
                        </PanelBarItem>
                        <PanelBarItem
                            data-figma-name="Child Item"
                            data-figma-instance="Child Item"
                            data-figma-instance-variant="Level=0, Mode=Expanded, State=Normal"
                            level={0}
                            expanded
                            icon="folder"
                            text="Child Item"
                        >
                            <PanelBarGroup data-figma-name="PanelBar Slot" data-figma-slot="PanelBar Slot">
                                <PanelBarItem
                                    data-figma-name="Child Item"
                                    data-figma-instance="Child Item"
                                    data-figma-instance-variant="Level=1, Mode=N/A, State=Disabled"
                                    level={1}
                                    disabled
                                    icon="folder"
                                    text="Child Item Level 1"
                                />
                                <PanelBarItem
                                    data-figma-name="Child Item"
                                    data-figma-instance="Child Item"
                                    data-figma-instance-variant="Level=1, Mode=N/A, State=Normal"
                                    level={1}
                                    icon="folder"
                                    text="Child Item Level 1"
                                />
                            </PanelBarGroup>
                        </PanelBarItem>
                    </PanelBarGroup>
                </PanelBarItem>
                <PanelBarItem
                    data-figma-name="Root Item"
                    data-figma-instance="Root Item"
                    data-figma-instance-variant="Mode=Collapsed, State=Normal"
                    header
                    text="Root Item"
                >
                    <HiddenPanelBarGroup />
                </PanelBarItem>
                <PanelBarItem
                    data-figma-name="Root Item"
                    data-figma-instance="Root Item"
                    data-figma-instance-variant="Mode=Collapsed, State=Normal"
                    header
                    text="Root Item"
                >
                    <HiddenPanelBarGroup />
                </PanelBarItem>
            </PanelBar>
        </Example>
    );
}

function BaseRootItemExample() {
    return (
        <Example label="_Base PanelBar Root Item">
            <PanelBar style={{ width: 316 }}>
                <PanelBarItem
                    data-figma-name="_Base PanelBar Root Item"
                    data-figma-define="_Base PanelBar Root Item"
                    header
                    icon="folder"
                    text="Panel Bar Item"
                >
                    <HiddenPanelBarGroup />
                </PanelBarItem>
            </PanelBar>
        </Example>
    );
}

function BaseChildItemExample() {
    return (
        <Example label="_Base PanelBar Child Item">
            <PanelBar style={{ width: 316 }}>
                <PanelBarItem header expanded text="Root Item">
                    <PanelBarGroup>
                        <PanelBarItem
                            data-figma-name="_Base PanelBar Child Item"
                            data-figma-define="_Base PanelBar Child Item"
                            level={0}
                            icon="folder"
                            text="Panel Bar Item"
                        >
                            <HiddenPanelBarGroup />
                        </PanelBarItem>
                    </PanelBarGroup>
                </PanelBarItem>
            </PanelBar>
        </Example>
    );
}

function BaseComponentsTitle() {
    return (
        <Frame
            name="Base Components Title"
            layout="row"
            gap={16}
            align="center"
            data-figma-color="--kendo-color-subtle"
            data-figma-sizing="hug,hug"
            style={{
                color: 'var(--kendo-color-subtle)',
                fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                fontSize: 30,
                lineHeight: 1.4,
                textTransform: 'uppercase',
            }}
        >
            <svg
                data-figma-name="Component"
                data-figma-fill="--kendo-color-subtle"
                viewBox="0 0 22 22"
                aria-hidden="true"
                style={{ width: 22, height: 22, fill: 'currentColor', stroke: 'none' }}
            >
                <path d="M11 0l4 4-4 4-4-4zM4 7l4 4-4 4-4-4zM18 7l4 4-4 4-4-4zM11 14l4 4-4 4-4-4z" />
            </svg>
            <span data-figma-name="Title">Base Components</span>
        </Frame>
    );
}

export default function PanelBarFigmaPage() {
    return (
        <Page name="PanelBar page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    data-figma-sizing="hug,hug"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="components-stepper-schematic"
                        data-figma-fill="--kendo-color-base"
                        data-figma-sizing="fixed,fixed"
                        aria-hidden="true"
                        style={{
                            width: 496.923,
                            height: 266,
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                            overflow: 'hidden',
                        }}
                    />
                    <Column
                        name="Header Text"
                        data-figma-color="--kendo-color-on-app-surface"
                        data-figma-sizing="fixed,hug"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, system-ui, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">PanelBar</h1>
                        <Row
                            name="Link"
                            data-figma-instance="Link"
                            data-figma-color="--kendo-color-secondary"
                            data-figma-sizing="hug,hug"
                            gap={8}
                            align="center"
                        >
                            <Icon
                                icon="hyperlink-open"
                                size="small"
                                variant="outline"
                                data-figma-name="hyperlink-open"
                                data-figma-instance="hyperlink-open"
                                data-figma-instance-variant="Style=Outline"
                                aria-hidden="true"
                            />
                            <span data-figma-name="DOCUMENTATION">DOCUMENTATION</span>
                        </Row>
                        <p data-figma-name={descriptionIdentity}>{description}</p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-stroke="--kendo-color-border-alt 50%"
                    data-figma-stroke-weight="2"
                    data-figma-stretch=""
                    data-figma-sizing="hug,fixed"
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <Column name="Public component examples" gap={64}>
                <Row name="Public component sets" gap={64} align="start">
                    <ComponentSet name="Root Item" layout="column" padding={24}>
                        <LayoutGrid columns={2} gap={24}>
                            {rootStates.flatMap((state) => rootModes.map((mode) => (
                                <RootItemVariant key={`${mode.value}-${state.label}`} state={state} mode={mode} />
                            )))}
                        </LayoutGrid>
                    </ComponentSet>
                    <ComponentSet name="Child Item" layout="column" padding={24}>
                        <Column name="Child item levels" gap={32}>
                            <Example label="Level 0">
                                <LayoutGrid columns={2} gap={24}>
                                    {rootStates.flatMap((state) => rootModes.map((mode) => (
                                        <ChildItemVariant
                                            key={`${mode.value}-${state.label}`}
                                            level="0"
                                            mode={mode}
                                            state={state}
                                        />
                                    )))}
                                </LayoutGrid>
                            </Example>
                            <Example label="Level 1">
                                <LayoutGrid columns={2} gap={24}>
                                    {rootStates.map((state) => (
                                        <ChildItemVariant
                                            key={state.label}
                                            level="1"
                                            mode={null}
                                            state={state}
                                        />
                                    ))}
                                </LayoutGrid>
                            </Example>
                        </Column>
                    </ComponentSet>
                </Row>
                <Row name="Standalone PanelBar example">
                    <StandalonePanelBarExample />
                </Row>
            </Column>

            <Column name="Base components" gap={32}>
                <BaseComponentsTitle />
                <Row name="Base component examples" gap={64} align="start">
                    <BaseRootItemExample />
                    <BaseChildItemExample />
                </Row>
            </Column>
        </Page>
    );
}
