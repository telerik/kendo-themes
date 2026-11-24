import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import {
    BaseSelectionCellExample,
    BaseSpreadsheetCellExample,
    ColumnHeaderCellExample,
    FilterMenuExample,
    RowHeaderCellExample,
    SpreadsheetCellExample,
    SpreadsheetColumnExample,
    SpreadsheetRowExample,
    SpreadsheetWorkbookExample,
    spreadsheetCellVariants,
    workbookTypes,
} from './spreadsheet-examples';

const rowHeaderVariants = [ false, true ] as const;
const columnHeaderVariants = [ false, true ] as const;
const rowVariants = [ false, true ] as const;
const columnVariants = [ false, true ] as const;
const filterMenuModes = [ 'Condition', 'Value' ] as const;

export default function SpreadsheetPage() {
    return (
        <Page name="Spreadsheet page" padding={64} gap={64}>
            <PageHeader name="Spreadsheet header" gap={48}>
                <Frame
                    name="Decorative header illustration placeholder"
                    style={{
                        width: 497,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column name="Header text" gap={24} style={{ maxWidth: 1050 }}>
                    <h1>Spreadsheet</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/spreadsheet">
                        Documentation
                    </a>
                    <p>
                        The Spreadsheet allows you to edit and visualize tabular data by using cell
                        formatting options, styles, and themes.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="Spreadsheet" layout="column" gap={32} padding={24}>
                <LayoutGrid name="Workbook examples" columns={2} gap={48} align="start">
                    {workbookTypes.map((type) => (
                        <Example key={type} label={type}>
                            <SpreadsheetWorkbookExample type={type} />
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <Row name="Spreadsheet parts and menus" gap={64} align="start">
                <Column name="Spreadsheet cells and headers" gap={48}>
                    <ComponentSet name="Spreadsheet Cell" layout="grid" columns={4} gap={32}>
                        {spreadsheetCellVariants.map((variant) => (
                            <Example
                                key={`${variant.type}-${variant.state}`}
                                label={`${variant.type} / ${variant.state}`}
                                data-figma-component="Spreadsheet Cell"
                                data-figma-variant={`Type=${variant.type}, State=${variant.state}`}
                            >
                                <SpreadsheetCellExample variant={variant} />
                            </Example>
                        ))}
                    </ComponentSet>

                    <ComponentSet name="Row Header Cell" layout="grid" columns={2} gap={32}>
                        {rowHeaderVariants.map((selected) => (
                            <Example
                                key={String(selected)}
                                label={selected ? 'State=Selected' : 'State=Normal'}
                                data-figma-component="Row Header Cell"
                                data-figma-variant={`State=${selected ? 'Selected' : 'Normal'}`}
                            >
                                <RowHeaderCellExample selected={selected} />
                            </Example>
                        ))}
                    </ComponentSet>

                    <ComponentSet name="Column Header Cell" layout="grid" columns={2} gap={32}>
                        {columnHeaderVariants.map((selected) => (
                            <Example
                                key={String(selected)}
                                label={selected ? 'State=Selected' : 'State=Normal'}
                                data-figma-component="Column Header Cell"
                                data-figma-variant={`State=${selected ? 'Selected' : 'Normal'}`}
                            >
                                <ColumnHeaderCellExample selected={selected} />
                            </Example>
                        ))}
                    </ComponentSet>
                </Column>

                <Column name="Spreadsheet rows columns and filters" gap={48}>
                    <ComponentSet name="Spreadsheet Row" layout="grid" columns={2} gap={32}>
                        {rowVariants.map((selected) => (
                            <Example
                                key={String(selected)}
                                label={selected ? 'State=Selected' : 'State=Normal'}
                                data-figma-component="Spreadsheet Row"
                                data-figma-variant={`State=${selected ? 'Selected' : 'Normal'}`}
                            >
                                <SpreadsheetRowExample selected={selected} />
                            </Example>
                        ))}
                    </ComponentSet>

                    <ComponentSet name="Spreadsheet Column" layout="grid" columns={2} gap={32}>
                        {columnVariants.map((selected) => (
                            <Example
                                key={String(selected)}
                                label={selected ? 'State=Selected' : 'State=Normal'}
                                data-figma-component="Spreadsheet Column"
                                data-figma-variant={`State=${selected ? 'Selected' : 'Normal'}`}
                            >
                                <SpreadsheetColumnExample selected={selected} />
                            </Example>
                        ))}
                    </ComponentSet>

                    <ComponentSet name="Filter Menu" layout="grid" columns={2} gap={32}>
                        {filterMenuModes.map((mode) => (
                            <Example key={mode} label={`Filter By=${mode}`}>
                                <FilterMenuExample mode={mode} />
                            </Example>
                        ))}
                    </ComponentSet>
                </Column>
            </Row>

            <Column name="Standalone base examples" gap={32}>
                <Row name="Spreadsheet bases" gap={48} align="start">
                    <Example
                        label="_Base Spreadsheet Cell"
                        data-figma-component="_Base Spreadsheet Cell"
                    >
                        <BaseSpreadsheetCellExample />
                    </Example>
                    <Example
                        label="_Base Selection Cell"
                        data-figma-component="_Base Selection Cell"
                    >
                        <BaseSelectionCellExample />
                    </Example>
                </Row>
            </Column>
        </Page>
    );
}
