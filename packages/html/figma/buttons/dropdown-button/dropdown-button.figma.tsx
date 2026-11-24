import { Icon } from '../../../src/icon';
import { MenuButton } from '../../../src/menu-button';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import { DropDownButtonPopup } from './dropdown-button-examples';

const sizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

const states = [
    { value: 'Normal', label: 'Normal' },
    { value: 'Hover', label: 'Hover' },
    { value: 'Active', label: 'Active' },
    { value: 'Focus', label: 'Focus' },
    { value: 'Disabled', label: 'Disabled' },
    { value: 'Expanded', label: 'Expanded' },
] as const;

function DropDownButtonSchematic() {
    return (
        <Frame
            name="DropDownButton schematic"
            layout="column"
            gap={0}
            align="center"
            style={{
                width: 496.923,
                height: 266,
                boxSizing: 'border-box',
                padding: 14.615,
                borderRadius: 24,
                background: 'var(--kendo-color-base)',
                justifyContent: 'center',
            }}
        >
            <Column
                name="Schematic DropDownButton/Default"
                gap={0}
                style={{ width: 255.769, height: 175.385 }}
            >
                <Frame
                    name="Schematic / Button"
                    layout="row"
                    align="center"
                    style={{
                        width: 87.692,
                        height: 43.846,
                        boxSizing: 'border-box',
                        borderRadius: 5.846,
                        background: 'var(--kendo-color-primary)',
                        justifyContent: 'center',
                    }}
                >
                    <Frame
                        name="Label"
                        style={{
                            width: 52.615,
                            height: 8.769,
                            borderRadius: 4.385,
                            background: 'var(--kendo-color-app-surface)',
                        }}
                    />
                </Frame>
                <Column
                    name="Popup"
                    gap={0}
                    style={{
                        width: 255.769,
                        height: 131.538,
                        boxSizing: 'border-box',
                        border: '1px solid var(--kendo-color-border)',
                        borderRadius: 5.846,
                        background: 'var(--kendo-color-app-surface)',
                        overflow: 'hidden',
                    }}
                >
                    <Row
                        name="List Item"
                        align="center"
                        style={{
                            width: 255.769,
                            height: 43.846,
                            boxSizing: 'border-box',
                            paddingLeft: 17.538,
                            background: 'var(--kendo-color-app-surface)',
                        }}
                    >
                        <Frame
                            name="Label"
                            style={{
                                width: 109.615,
                                height: 8.769,
                                borderRadius: 4.385,
                                background: 'var(--kendo-color-primary-subtle-active)',
                            }}
                        />
                    </Row>
                    <Row
                        name="List Item"
                        align="center"
                        style={{
                            width: 255.769,
                            height: 43.846,
                            boxSizing: 'border-box',
                            paddingLeft: 17.538,
                            background: 'var(--kendo-color-primary-subtle)',
                        }}
                    >
                        <Frame
                            name="Label"
                            style={{
                                width: 109.615,
                                height: 8.769,
                                borderRadius: 4.385,
                                background: 'var(--kendo-color-primary-subtle-active)',
                            }}
                        />
                    </Row>
                    <Row
                        name="List Item"
                        align="center"
                        style={{
                            width: 255.769,
                            height: 43.846,
                            boxSizing: 'border-box',
                            paddingLeft: 17.538,
                            background: 'var(--kendo-color-app-surface)',
                        }}
                    >
                        <Frame
                            name="Label"
                            style={{
                                width: 109.615,
                                height: 8.769,
                                borderRadius: 4.385,
                                background: 'var(--kendo-color-primary-subtle-active)',
                            }}
                        />
                    </Row>
                </Column>
            </Column>
        </Frame>
    );
}

function DropDownButtonVariant({
    size,
    state,
}: {
    size: typeof sizes[number];
    state: typeof states[number];
}) {
    const expanded = state.value === 'Expanded';
    const instanceState = expanded ? 'Focus' : state.value;
    const popupId = `dropdown-button-${size.value}-popup`;
    const label = size.value === 'large' && state.value === 'Active' ? 'Selected' : state.label;

    return (
        <Example
            label={label}
            layout="grid"
            columns="subgrid"
            columnSpan={1}
            style={{ justifyItems: 'start' }}
        >
            <Column
                gap={0}
                data-figma-component="DropDownButton"
                data-figma-variant={`Size=${size.label}, State=${state.value}`}
            >
                <MenuButton
                    size={size.value}
                    fillMode="solid"
                    themeColor="base"
                    hover={state.value === 'Hover'}
                    active={state.value === 'Active'}
                    focus={state.value === 'Focus' || expanded}
                    disabled={state.value === 'Disabled'}
                    expanded={expanded}
                    aria-controls={expanded ? popupId : undefined}
                    data-figma-name="Button"
                    data-figma-instance="Button"
                    data-figma-instance-variant={`Size=${size.label}, Fill Mode=Solid, Theme Color=Base, Content=Icon & Text, State=${instanceState}`}
                >
                    <span data-figma-name="Label">Dropdown Button</span>
                </MenuButton>
                {expanded && <DropDownButtonPopup id={popupId} size={size.value} />}
            </Column>
        </Example>
    );
}

export default function DropDownButtonFigmaPage() {
    return (
        <Page name="DropDownButton page" gap={96}>
            <Frame name="Figma Header" layout="column" gap={0}>
                <PageHeader
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                        <Row name="Header content" gap={64} align="center">
                            <DropDownButtonSchematic />
                            <Column
                                name="Header text"
                                gap={24}
                                style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                            >
                                <h1>DropDownButton</h1>
                                <a
                                    data-figma-name="Link"
                                    data-figma-instance="Link"
                                    href="https://www.telerik.com/kendo-react-ui/components/buttons/dropdownbutton"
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
                                <p>
                                    DropDownButtons allow the user to choose an option from a popup list with
                                    predefined menu items.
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
            </Frame>

            <ComponentSet
                name="DropDownButton"
                layout="grid"
                columns={6}
                gap={48}
                padding={32}
                style={{ columnGap: 24 }}
            >
                {sizes.map((size) => (
                    <Example
                        key={size.value}
                        label={`${size.label} DropDown Button`}
                        layout="grid"
                        columns="subgrid"
                        gap={16}
                    >
                        <LayoutGrid
                            name={`${size.label} variants`}
                            columns="subgrid"
                            gap={24}
                            align="start"
                        >
                            {states.map((state) => (
                                <DropDownButtonVariant
                                    key={`${size.value}-${state.value}`}
                                    size={size}
                                    state={state}
                                />
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
