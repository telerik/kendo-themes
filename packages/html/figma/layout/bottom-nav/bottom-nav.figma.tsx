import { Icon } from '../../../src/icon';
import { BottomNav, BottomNavItem } from '../../../src/bottom-nav';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './bottom-nav.css';

const fillModes = [
    { value: 'flat', label: 'Flat' },
    { value: 'solid', label: 'Solid' },
] as const;

const orientations = [
    { value: 'vertical', label: 'Vertical' },
    { value: 'horizontal', label: 'Horizontal' },
] as const;

type FillMode = (typeof fillModes)[number];
type Orientation = (typeof orientations)[number];
type State = 'Normal' | 'Selected' | 'Focus' | 'Disabled';

const itemStates: State[] = [ 'Normal', 'Selected', 'Focus', 'Disabled' ];
const navigationStates: State[] = [ 'Normal', 'Focus', 'Selected', 'Disabled' ];
const stateProps: Record<State, { focus?: boolean; selected?: boolean; disabled?: boolean }> = {
    Normal: {},
    Selected: { selected: true },
    Focus: { focus: true },
    Disabled: { disabled: true },
};

const itemCombinations = fillModes.flatMap(fillMode =>
    orientations.map(orientation => ({ fillMode, orientation }))
);

function BottomNavigationItemVariant({
    fillMode,
    orientation,
    state,
}: {
    fillMode: FillMode;
    orientation: Orientation;
    state: State;
}) {
    const variant = `Fill Mode=${fillMode.label}, Orientation=${orientation.label}, State=${state}`;

    return (
        <Frame
            name="BottomNavigation Item"
            data-figma-component="BottomNavigation Item"
            data-figma-variant={variant}
            style={{ width: 100, minHeight: 48 }}
        >
            <BottomNav
                className="bottom-nav-item-context"
                fillMode={fillMode.value}
                themeColor="primary"
                flow={orientation.value}
            >
                <BottomNavItem icon="image" text="Label" {...stateProps[state]} />
            </BottomNav>
        </Frame>
    );
}

function BottomNavigationVariant({
    fillMode,
    orientation,
}: {
    fillMode: FillMode;
    orientation: Orientation;
}) {
    const variant = `Fill Mode=${fillMode.label}, Orientation=${orientation.label}`;

    return (
        <Frame
            name="BottomNavigation"
            data-figma-component="BottomNavigation"
            data-figma-variant={variant}
            data-figma-component-part=".k-bottom-nav"
            data-figma-slot-inside="BottomNavigation Slot"
            style={{ width: 408 }}
        >
            <BottomNav
                fillMode={fillMode.value}
                themeColor="primary"
                flow={orientation.value}
                border
            >
                {navigationStates.map(state => (
                    <BottomNavItem
                        key={state}
                        icon="image"
                        text="Label"
                        {...stateProps[state]}
                    />
                ))}
            </BottomNav>
        </Frame>
    );
}

function BaseBottomNavigationItem({ orientation }: { orientation: Orientation }) {
    const variant = `Orientation=${orientation.label}`;

    return (
        <Example label={variant}>
            <Frame
                name="_Base BottomNavigation Item"
                data-figma-component="_Base BottomNavigation Item"
                data-figma-variant={variant}
                style={{ width: 100, minHeight: 48 }}
            >
                <BottomNav className="bottom-nav-base-context" flow={orientation.value}>
                    <BottomNavItem icon="image" text="Label" />
                </BottomNav>
            </Frame>
        </Example>
    );
}

export default function BottomNavigationPage() {
    return (
        <Page name="BottomNavigation page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Frame
                        name="components-bottomnavigation-schematic"
                        aria-hidden="true"
                        data-figma-fill="--kendo-color-base"
                        data-figma-sizing="fixed,fixed"
                        style={{
                            width: 496.923,
                            height: 266,
                            boxSizing: 'border-box',
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">BottomNavigation</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/layout/bottomnavigation"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                width: 'fit-content',
                                textDecoration: 'underline',
                            }}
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
                        <p data-figma-name="Description">
                            The BottomNavigation component allows for easy access to primary app destinations.
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-instance="Figma Separator"
                    data-figma-stroke="--kendo-color-border-alt 50%"
                    data-figma-stroke-weight="2"
                    data-figma-stretch=""
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <ComponentSet name="BottomNavigation Item" layout="column" gap={32} padding={24}>
                <LayoutGrid name="BottomNavigation Item variants" columns={5} gap={16} align="start">
                    <Example label="State" gap={0} />
                    {itemCombinations.map(({ fillMode, orientation }) => (
                        <Example
                            key={`${fillMode.value}-${orientation.value}`}
                            label={`${fillMode.label} / ${orientation.label}`}
                            gap={0}
                        />
                    ))}
                    {itemStates.flatMap(state => [
                        <Example key={`state-${state}`} label={state} gap={0} />,
                        ...itemCombinations.map(({ fillMode, orientation }) => (
                            <BottomNavigationItemVariant
                                key={`${fillMode.value}-${orientation.value}-${state}`}
                                fillMode={fillMode}
                                orientation={orientation}
                                state={state}
                            />
                        )),
                    ])}
                </LayoutGrid>
            </ComponentSet>

            <ComponentSet name="BottomNavigation" layout="column" gap={32} padding={24}>
                <LayoutGrid name="BottomNavigation variants" columns={3} gap={32} align="start">
                    <Example label="Orientation" gap={0} />
                    {fillModes.map(fillMode => (
                        <Example key={fillMode.value} label={`Fill Mode=${fillMode.label}`} gap={0} />
                    ))}
                    {orientations.flatMap(orientation => [
                        <Example key={`orientation-${orientation.value}`} label={orientation.label} gap={0} />,
                        ...fillModes.map(fillMode => (
                            <BottomNavigationVariant
                                key={`${fillMode.value}-${orientation.value}`}
                                fillMode={fillMode}
                                orientation={orientation}
                            />
                        )),
                    ])}
                </LayoutGrid>
            </ComponentSet>

            <Column name="Base components" gap={24}>
                <Row
                    name="Base Components Title"
                    data-figma-color="--kendo-color-subtle"
                    gap={16}
                    align="center"
                    style={{
                        color: 'var(--kendo-color-subtle)',
                        font: '400 30px/1.4 Roboto, Inter, sans-serif',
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
                </Row>
                <ComponentSet name="_Base BottomNavigation Item" layout="row" gap={24}>
                    {orientations.map(orientation => (
                        <BaseBottomNavigationItem key={orientation.value} orientation={orientation} />
                    ))}
                </ComponentSet>
            </Column>
        </Page>
    );
}
