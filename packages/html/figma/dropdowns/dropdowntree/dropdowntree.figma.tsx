import { Icon } from '../../../src/icon';
import {
    dropDownTreeFillModes,
    dropDownTreeSizes,
    dropDownTreeStates,
    DropDownTreeExample,
    DropDownTreeFilteringExample,
} from './dropdowntree-examples';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

function DropDownTreeSchematic() {
    return (
        <Frame
            name="DropDownTree schematic"
            layout="column"
            gap={0}
            align="center"
            aria-hidden="true"
            style={{
                width: 496.923,
                height: 266,
                boxSizing: 'border-box',
                borderRadius: 24,
                background: 'var(--kendo-color-base)',
                justifyContent: 'center',
            }}
        />
    );
}

function DropDownTreeHeader() {
    return (
        <Frame name="Figma Header" layout="column" gap={0}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <DropDownTreeSchematic />
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1>DropDownTree</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                href="https://www.telerik.com/kendo-react-ui/components/dropdowns/dropdowntree"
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
                                The DropDownTree component allows you to select a single value from a hierarchical
                                list of predefined options.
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
    );
}

export default function DropDownTreePage() {
    return (
        <Page name="DropDownTree page" gap={96}>
            <DropDownTreeHeader />

            <ComponentSet
                name="DropDownTree"
                layout="grid"
                columns={dropDownTreeFillModes.length * 2}
                gap={48}
                padding={32}
                style={{ columnGap: 32 }}
            >
                {dropDownTreeSizes.map((size) => (
                    <Frame
                        key={size.value}
                        name={`${size.name} size`}
                        layout="grid"
                        columns="subgrid"
                        gap={32}
                    >
                        <Frame
                            name={`${size.name} heading`}
                            columnSpan={dropDownTreeFillModes.length * 2}
                            gap={0}
                        >
                            <h2>{size.name}</h2>
                        </Frame>
                        <LayoutGrid
                            name={`${size.name} fill modes`}
                            columns="subgrid"
                            gap={32}
                            align="start"
                            style={{ justifyItems: 'start' }}
                        >
                            {dropDownTreeFillModes.map((fillMode) => (
                                <Frame
                                    key={fillMode.value}
                                    name={`${size.name} ${fillMode.name}`}
                                    layout="grid"
                                    columns="subgrid"
                                    columnSpan={2}
                                    gap={24}
                                    style={{ columnGap: 24 }}
                                >
                                    <Frame
                                        name={`${size.name} ${fillMode.name} heading`}
                                        columnSpan={2}
                                        gap={0}
                                    >
                                        <h3>{fillMode.name}</h3>
                                    </Frame>
                                    <LayoutGrid
                                        name={`${size.name} ${fillMode.name} states`}
                                        columns="subgrid"
                                        gap={24}
                                        align="start"
                                        style={{ justifyItems: 'start' }}
                                    >
                                        {dropDownTreeStates.map((state) => (
                                            <Example
                                                key={state.name}
                                                label={`${size.name} ${fillMode.name} / ${state.name}`}
                                            >
                                                <DropDownTreeExample
                                                    size={size}
                                                    fillMode={fillMode}
                                                    state={state}
                                                />
                                            </Example>
                                        ))}
                                    </LayoutGrid>
                                </Frame>
                            ))}
                        </LayoutGrid>
                    </Frame>
                ))}
            </ComponentSet>

            <ComponentSet
                name="DropDownTree / Filtering"
                layout="grid"
                columns={dropDownTreeFillModes.length}
                gap={48}
                padding={32}
                style={{ columnGap: 32 }}
            >
                {dropDownTreeSizes.map((size) => (
                    <Frame
                        key={size.value}
                        name={`${size.name} size`}
                        layout="grid"
                        columns="subgrid"
                        gap={32}
                    >
                        <Frame name={`${size.name} heading`} columnSpan={dropDownTreeFillModes.length} gap={0}>
                            <h2>{size.name}</h2>
                        </Frame>
                        <LayoutGrid
                            name={`${size.name} fill modes`}
                            columns="subgrid"
                            gap={32}
                            align="start"
                            style={{ justifyItems: 'start' }}
                        >
                            {dropDownTreeFillModes.map((fillMode) => (
                                <Example
                                    key={fillMode.value}
                                    label={`${size.name} ${fillMode.name} / Filtering`}
                                >
                                    <DropDownTreeFilteringExample size={size} fillMode={fillMode} />
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Frame>
                ))}
            </ComponentSet>
        </Page>
    );
}
