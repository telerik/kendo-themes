import './treeview.css';
import { Icon } from '../../../src/icon';
import { Treeview, TreeviewGroup, TreeviewItem } from '../../../src/treeview';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { name: 'Medium', value: 'medium' },
    { name: 'Small', value: 'small' },
    { name: 'Large', value: 'large' },
] as const;

const modes = [ 'Default', 'Collapsed', 'Expanded' ] as const;
const checkboxValues = [ false, true ] as const;
const levels = [ 'Level 0', 'Level 1' ] as const;
const states = [ 'Normal', 'Hover', 'Focus', 'Selected', 'Selected Focus', 'Disabled' ] as const;

type TreeViewSize = typeof sizes[number];
type TreeViewMode = typeof modes[number];
type TreeViewLevel = typeof levels[number];
type TreeViewState = typeof states[number];

function itemSelector(component: string, variant: string) {
    return `[data-figma-component="${component}"][data-figma-variant="${variant}"]`;
}

function displayState(state: TreeViewState) {
    return state === 'Selected Focus' ? 'Selected & Focus' : state;
}

function stateProps(state: TreeViewState) {
    return {
        hover: state === 'Hover',
        focus: state === 'Focus' || state === 'Selected Focus',
        selected: state === 'Selected' || state === 'Selected Focus',
        disabled: state === 'Disabled',
        ariaSelected: state === 'Selected' || state === 'Selected Focus',
    };
}

function itemModeProps(mode: TreeViewMode) {
    return {
        hasChildren: mode !== 'Default',
        expanded: mode === 'Expanded',
    };
}

function checkboxProps(checked: boolean) {
    return {
        showCheckbox: checked,
        checked: false,
    };
}

function RootItemExample({
    size,
    mode,
    checkbox,
    state,
}: {
    size: TreeViewSize;
    mode: TreeViewMode;
    checkbox: boolean;
    state: TreeViewState;
}) {
    const component = 'Root TreeView Item';
    const variant = `Size=${size.name}, Mode=${mode}, CheckBox=${checkbox}, State=${state}`;

    return (
        <Example key={variant} label={displayState(state)}>
            <Treeview
                size={size.value}
                data-figma-component-part={itemSelector(component, variant)}
            >
                <TreeviewItem
                    data-figma-component={component}
                    data-figma-variant={variant}
                    text="Root Item"
                    {...itemModeProps(mode)}
                    {...checkboxProps(checkbox)}
                    {...stateProps(state)}
                />
            </Treeview>
        </Example>
    );
}

function RootItemSizeGroup({ size }: { size: TreeViewSize }) {
    return (
        <Column name={`Size=${size.name}`} gap={24}>
            <div>Size={size.name}</div>
            {checkboxValues.map((checkbox) => (
                <Column key={String(checkbox)} name={`CheckBox=${checkbox}`} gap={16}>
                    <div>CheckBox={String(checkbox)}</div>
                    <LayoutGrid name={`CheckBox=${checkbox} modes`} columns={3} gap={24}>
                        {modes.map((mode) => (
                            <Column key={mode} name={`Mode=${mode}`} gap={12}>
                                <div>Mode={mode}</div>
                                <LayoutGrid name={`${mode} states`} columns={2} gap={16}>
                                    {states.map((state) => (
                                        <RootItemExample
                                            key={`${mode}-${state}`}
                                            size={size}
                                            mode={mode}
                                            checkbox={checkbox}
                                            state={state}
                                        />
                                    ))}
                                </LayoutGrid>
                            </Column>
                        ))}
                    </LayoutGrid>
                </Column>
            ))}
        </Column>
    );
}

function ChildItemExample({
    size,
    level,
    mode,
    checkbox,
    state,
}: {
    size: TreeViewSize;
    level: TreeViewLevel;
    mode: TreeViewMode;
    checkbox: boolean;
    state: TreeViewState;
}) {
    const component = 'Child TreeView Item';
    const variant = `Size=${size.name}, Level=${level}, Mode=${mode}, CheckBox=${checkbox}, State=${state}`;
    const text = level === 'Level 0' ? 'Child Item Level0' : 'Child Item Level 1';
    const item = (
        <TreeviewItem
            data-figma-component={component}
            data-figma-variant={variant}
            text={text}
            {...itemModeProps(mode)}
            {...checkboxProps(checkbox)}
            {...stateProps(state)}
        />
    );
    const childTree = level === 'Level 0'
        ? <TreeviewGroup>{item}</TreeviewGroup>
        : (
            <TreeviewGroup>
                <TreeviewItem text="Child Item Level0" expanded>
                    <TreeviewGroup>{item}</TreeviewGroup>
                </TreeviewItem>
            </TreeviewGroup>
        );

    return (
        <Example key={variant} label={displayState(state)}>
            <Treeview
                size={size.value}
                data-figma-component-part={itemSelector(component, variant)}
            >
                <TreeviewItem text="Root Item" expanded>
                    {childTree}
                </TreeviewItem>
            </Treeview>
        </Example>
    );
}

function ChildItemLevelGroup({
    size,
    level,
}: {
    size: TreeViewSize;
    level: TreeViewLevel;
}) {
    return (
        <Column name={level} gap={16}>
            <div>{level}</div>
            {checkboxValues.map((checkbox) => (
                <Column key={String(checkbox)} name={`CheckBox=${checkbox}`} gap={16}>
                    <div>CheckBox={String(checkbox)}</div>
                    <LayoutGrid name={`CheckBox=${checkbox} modes`} columns={3} gap={24}>
                        {modes.map((mode) => (
                            <Column key={mode} name={`Mode=${mode}`} gap={12}>
                                <div>Mode={mode}</div>
                                <LayoutGrid name={`${mode} states`} columns={3} gap={16}>
                                    {states.map((state) => (
                                        <ChildItemExample
                                            key={`${mode}-${state}`}
                                            size={size}
                                            level={level}
                                            mode={mode}
                                            checkbox={checkbox}
                                            state={state}
                                        />
                                    ))}
                                </LayoutGrid>
                            </Column>
                        ))}
                    </LayoutGrid>
                </Column>
            ))}
        </Column>
    );
}

function ChildItemSizeGroup({ size }: { size: TreeViewSize }) {
    return (
        <Column name={`Size=${size.name}`} gap={24}>
            <div>Size={size.name}</div>
            {levels.map((level) => (
                <ChildItemLevelGroup key={level} size={size} level={level} />
            ))}
        </Column>
    );
}

function TreeViewExample({ size }: { size: TreeViewSize }) {
    const variant = `Size=${size.name}`;

    return (
        <Example key={variant} label={variant}>
            <Treeview
                size={size.value}
                data-figma-component="TreeView"
                data-figma-variant={variant}
            >
                <TreeviewItem text="Furniture" expanded showCheckbox>
                    <TreeviewGroup>
                        <TreeviewItem text="Tables & Chairs" showCheckbox checked />
                        <TreeviewItem text="Sofas" showCheckbox />
                        <TreeviewItem text="Occasional Furniture" showCheckbox />
                    </TreeviewGroup>
                </TreeviewItem>
                <TreeviewItem text="Decor" hasChildren showCheckbox />
            </Treeview>
        </Example>
    );
}

function BaseItemExample({ size }: { size: TreeViewSize }) {
    const component = '_Base TreeView Item';
    const variant = `Size=${size.name}`;

    return (
        <Example key={variant} label={size.name}>
            <Treeview
                size={size.value}
                data-figma-component-part={itemSelector(component, variant)}
            >
                <TreeviewItem
                    data-figma-component={component}
                    data-figma-variant={variant}
                    hasChildren
                    expanded
                    showCheckbox
                    text="TreeView Item"
                />
            </Treeview>
        </Example>
    );
}

export default function TreeViewPage() {
    return (
        <Page name="TreeView page" gap={96}>
            <PageHeader name="Figma Header" gap={64}>
                <Frame
                    name="components-treeview-schematic"
                    data-figma-fill="--kendo-color-base"
                    data-figma-sizing="fixed,fixed"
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
                    gap={24}
                    data-figma-color="--kendo-color-on-app-surface"
                    data-figma-sizing="fixed,hug"
                    style={{
                        width: 1050,
                        fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                        color: 'var(--kendo-color-on-app-surface)',
                    }}
                >
                    <h1 data-figma-name="Title">TreeView</h1>
                    <Row
                        name="Documentation"
                        gap={8}
                        align="center"
                        data-figma-color="--kendo-color-secondary"
                        data-figma-sizing="hug,hug"
                        style={{
                            height: 28,
                            color: 'var(--kendo-color-secondary)',
                            fontSize: 20,
                            lineHeight: '28px',
                            textTransform: 'uppercase',
                        }}
                    >
                        <Frame
                            name="Icon"
                            data-figma-sizing="fixed,fixed"
                            style={{ width: 24, height: 24 }}
                        >
                            <Icon
                                icon="hyperlink-open"
                                variant="outline"
                                aria-hidden="true"
                                style={{ width: '100%', height: '100%' }}
                            />
                        </Frame>
                        <span data-figma-name="Label" style={{ textDecoration: 'underline' }}>
                            Documentation
                        </span>
                    </Row>
                    <p data-figma-name="Description">
                        A TreeView component displays a collapsible tree-like structure for navigating and organizing hierarchical data.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="Root TreeView Item">
                <LayoutGrid name="Root item sizes" columns={3} gap={48}>
                    {sizes.map((size) => (
                        <RootItemSizeGroup key={size.name} size={size} />
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <ComponentSet name="Child TreeView Item">
                <LayoutGrid name="Child item sizes" columns={3} gap={48}>
                    {sizes.map((size) => (
                        <ChildItemSizeGroup key={size.name} size={size} />
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <ComponentSet name="TreeView">
                <LayoutGrid name="TreeView sizes" columns={3} gap={48}>
                    {sizes.map((size) => (
                        <TreeViewExample key={size.name} size={size} />
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <Column name="Base components" gap={32}>
                <Row
                    name="Base Components Title"
                    gap={16}
                    align="center"
                    data-figma-color="--kendo-color-subtle"
                    data-figma-sizing="hug,hug"
                    style={{
                        color: 'var(--kendo-color-subtle)',
                        fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                        fontSize: 30,
                        fontWeight: 400,
                        lineHeight: 1.4,
                        textTransform: 'uppercase',
                    }}
                >
                    <svg
                        data-figma-name="Component"
                        data-figma-fill="--kendo-color-subtle"
                        aria-hidden="true"
                        viewBox="0 0 22 22"
                        style={{ width: 22, height: 22, fill: 'currentColor', stroke: 'none' }}
                    >
                        <path d="M11 0l4 4-4 4-4-4zM4 7l4 4-4 4-4-4zM18 7l4 4-4 4-4-4zM11 14l4 4-4 4-4-4z" />
                    </svg>
                    <span data-figma-name="Title">Base Components</span>
                </Row>
                <ComponentSet name="_Base TreeView Item">
                    <LayoutGrid name="Base TreeView Item sizes" columns={3} gap={48}>
                        {sizes.map((size) => (
                            <BaseItemExample key={size.name} size={size} />
                        ))}
                    </LayoutGrid>
                </ComponentSet>
            </Column>
        </Page>
    );
}
