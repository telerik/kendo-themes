import './multicolumncombobox.css';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import {
    expandedTypes,
    fillModes,
    renderExpandedVariant,
    renderPublicVariant,
    sizes,
    states,
} from './multicolumncombobox-examples';

const documentationUrl = 'https://www.telerik.com/kendo-react-ui/components/dropdowns/multicolumncombobox/';
const stateCaptions: Record<typeof states[number], string> = {
    Normal: 'NORMAL',
    Hover: 'HOVER',
    Focus: 'Focus',
    Placeholder: 'Placeholder',
    Invalid: 'Invalid',
    'Invalid Focus': 'Invalid Focus',
    Disabled: 'DISABLED',
};

export default function MultiColumnComboBoxFigmaPage() {
    return (
        <Page name="MultiColumnComboBox page" gap={96}>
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
                    <h1>MultiColumnComboBox</h1>
                    <a href={documentationUrl}>Documentation</a>
                    <p>The MultiColumnComboBox component displays items in a dropdown grid layout.</p>
                </Column>
            </PageHeader>

            <ComponentSet
                name="MultiColumnComboBox"
                layout="grid"
                columns={fillModes.length}
                style={{ columnGap: 24 }}
            >
                <Frame name="Public variants" layout="grid" columns="subgrid" gap={40}>
                    {sizes.map((size) => (
                        <Frame
                            key={size.label}
                            name={`${size.label} size`}
                            layout="grid"
                            columns="subgrid"
                            gap={24}
                        >
                            <Frame name={`${size.label} heading`} columnSpan={fillModes.length} gap={0}>
                                <div data-figma-name={size.label} data-figma-text="Size">{size.label}</div>
                            </Frame>
                            <LayoutGrid
                                name={`${size.label} fill modes`}
                                columns="subgrid"
                                gap={24}
                                style={{ justifyItems: 'start' }}
                            >
                                {fillModes.map((fillMode) => (
                                    <Example
                                        key={fillMode.label}
                                        label={`${size.label} ${fillMode.label} ComboBox`}
                                        gap={16}
                                    >
                                        {states.map((state) => (
                                            <Row key={state} name={`${state} state`} align="center" gap={12}>
                                                <span data-figma-name={state} data-figma-text="State">
                                                    {stateCaptions[state]}
                                                </span>
                                                {renderPublicVariant(size, fillMode, state)}
                                            </Row>
                                        ))}
                                    </Example>
                                ))}
                            </LayoutGrid>
                        </Frame>
                    ))}
                </Frame>
            </ComponentSet>

            <ComponentSet name="Expanded MultiColumnComboBox">
                <LayoutGrid name="Expanded variants" columns={2} gap={32}>
                    {expandedTypes.map((type) => (
                        <Example
                            key={type}
                            label={type === 'Basic' ? 'MultiColumnComboBox' : 'MultiColumnComboBox - Grouping'}
                        >
                            <Column gap={0}>
                                {renderExpandedVariant(type)}
                            </Column>
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>
        </Page>
    );
}
