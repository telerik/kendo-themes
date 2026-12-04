import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import {
    BaseComboBoxExample,
    ComboBoxExample,
    comboBoxFillModes,
    comboBoxGroupCaptionWidths,
    comboBoxSizes,
    comboBoxStates,
    DropDownButtonExample,
    GroupingComboBoxExample,
} from './combobox-examples';
import './combobox.css';

function ComboBoxSet() {
    return (
        <ComponentSet
            name="ComboBox"
            layout="grid"
            columns={comboBoxFillModes.length}
            gap={64}
            padding={32}
            style={{ columnGap: 48 }}
        >
            {comboBoxSizes.map((size) => (
                <Frame
                    key={size.value}
                    name={`${size.name} size`}
                    layout="grid"
                    columns="subgrid"
                    gap={32}
                >
                    <Frame name={`${size.name} heading`} columnSpan={comboBoxFillModes.length} gap={0}>
                        <h2>{size.name}</h2>
                    </Frame>
                    <LayoutGrid
                        name={`${size.name} fill modes`}
                        columns="subgrid"
                        gap={48}
                        align="start"
                        style={{ justifyItems: 'start' }}
                    >
                        {comboBoxFillModes.map((fillMode) => (
                            <Column
                                key={fillMode.value}
                                name={`${size.name} ${fillMode.name} fill mode`}
                                gap={24}
                            >
                                <Example label={`${size.name} ${fillMode.name} Combobox`} gap={0} />
                                {comboBoxStates.map((state) => (
                                    <Example key={state.name} label={state.name}>
                                        <ComboBoxExample size={size} fillMode={fillMode} state={state} />
                                    </Example>
                                ))}
                            </Column>
                        ))}
                    </LayoutGrid>
                </Frame>
            ))}
        </ComponentSet>
    );
}

function GroupingComboBoxSet() {
    return (
        <ComponentSet
            name="Grouping ComboBox"
            layout="grid"
            columns={comboBoxFillModes.length}
            gap={64}
            padding={32}
            style={{ columnGap: 48 }}
        >
            {comboBoxSizes.map((size) => (
                <Frame
                    key={size.value}
                    name={`${size.name} size`}
                    layout="grid"
                    columns="subgrid"
                    gap={24}
                >
                    <Frame name={`${size.name} heading`} columnSpan={comboBoxFillModes.length} gap={0}>
                        <h2>{size.name}</h2>
                    </Frame>
                    <LayoutGrid
                        name={`${size.name} fill modes`}
                        columns="subgrid"
                        gap={48}
                        align="start"
                        style={{ justifyItems: 'start' }}
                    >
                        {comboBoxFillModes.map((fillMode) => {
                            const label = `${size.name} ${fillMode.name} Combobox - Grouping`;
                            const captionWidth = comboBoxGroupCaptionWidths[size.name][fillMode.name];

                            return (
                                <Example
                                    key={fillMode.value}
                                    label={label}
                                    data-figma-text={label}
                                    style={{ width: captionWidth }}
                                >
                                    <GroupingComboBoxExample size={size} fillMode={fillMode} />
                                </Example>
                            );
                        })}
                    </LayoutGrid>
                </Frame>
            ))}
        </ComponentSet>
    );
}

function DropDownButtonSet() {
    return (
        <ComponentSet name="DropDown Button" layout="row" gap={48} padding={32}>
            {(['Normal', 'Hover'] as const).map((state) => (
                <Example key={state} label={state}>
                    <DropDownButtonExample state={state} />
                </Example>
            ))}
        </ComponentSet>
    );
}

function BaseComboBoxExamples() {
    return (
        <Column name="_Base ComboBox gallery" gap={32}>
            <h2>_Base ComboBox</h2>
            <LayoutGrid name="Base ComboBox sizes" columns={comboBoxSizes.length} gap={48} align="start">
                {comboBoxSizes.map((size) => (
                    <Example key={size.value} label={size.name}>
                        <BaseComboBoxExample size={size} />
                    </Example>
                ))}
            </LayoutGrid>
        </Column>
    );
}

export default function ComboBoxFigmaPage() {
    return (
        <Page name="ComboBox page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Illustration placeholder"
                            aria-hidden="true"
                            style={{
                                width: 496.923,
                                height: 266,
                                boxSizing: 'border-box',
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                            }}
                        />
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1>ComboBox</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                href="https://www.telerik.com/kendo-react-ui/components/dropdowns/combobox"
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
                                The ComboBox component allows you to select an option from a list or input your own
                                custom value.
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

            <ComboBoxSet />
            <DropDownButtonSet />
            <GroupingComboBoxSet />
            <BaseComboBoxExamples />
        </Page>
    );
}
