import type { ReactNode, CSSProperties } from 'react';
import { ChartDemo } from '../../../src/chart';
import { Button } from '../../../src/button';
import { Checkbox } from '../../../src/checkbox';
import { ColorPicker } from '../../../src/colorpicker';
import { Combobox } from '../../../src/combobox';
import { DropdownList } from '../../../src/dropdownlist';
import { ExpansionPanel } from '../../../src/expansion-panel';
import { Fieldset, Form, FormField } from '../../../src/form';
import { Grid, GridContainer, GridContent, GridTable, GridToolbar } from '../../../src/grid';
import { Icon } from '../../../src/icon';
import { ChartWizard, ChartWizardChartTypesWrapper, ChartWizardIconTextWrapper, ChartWizardPreviewPanelContent, ChartWizardSplitter } from '../../../src/chart-wizard';
import { ChartWizardFormat } from '../../../src/chart-wizard/templates/chart-wizard-format';
import { List, ListContent, ListItem } from '../../../src/list';
import { NumericTextbox } from '../../../src/numerictextbox';
import { SplitterPane } from '../../../src/splitter';
import { Switch } from '../../../src/switch';
import { TabStrip, TabStripContent, TabStripItem } from '../../../src/tabstrip';
import { TableRow, TableTbody, TableTd } from '../../../src/table';
import { Textbox } from '../../../src/textbox';
import { ComponentSet, Example, LayoutGrid, Page, PageHeader, Row, Column } from '../../shared/layout';
import './axis-popup.css';

type ChartTypeSection = {
    title: string;
    items: { icon: string; text: string; selected?: boolean }[];
};

type ChartTypeListItemState = {
    state: 'Normal' | 'Focus' | 'Selected';
    focus?: boolean;
    selected?: boolean;
};

const chartTypes: ChartTypeSection[] = [
    {
        title: 'Bar Chart',
        items: [
            { icon: 'chart-bar-clustered', text: 'Bar', selected: true },
            { icon: 'chart-bar-stacked', text: 'Stacked Bar' },
            { icon: 'chart-bar-stacked100', text: '100% Stacked Bar' },
        ],
    },
    {
        title: 'Pie Chart',
        items: [ { icon: 'chart-pie', text: 'Pie' } ],
    },
    {
        title: 'Column Chart',
        items: [
            { icon: 'chart-column-clustered', text: 'Column' },
            { icon: 'chart-column-stacked', text: 'Stacked Column' },
            { icon: 'chart-column-stacked100', text: '100% Stacked Column' },
        ],
    },
    {
        title: 'Line Chart',
        items: [
            { icon: 'chart-line', text: 'Line' },
            { icon: 'chart-line-stacked', text: 'Stacked Line' },
            { icon: 'chart-line-stacked100', text: '100% Stacked Line' },
        ],
    },
    {
        title: 'Scatter Chart',
        items: [ { icon: 'chart-scatter', text: 'Scatter' } ],
    },
];

const chartTypeListItemStates: ChartTypeListItemState[] = [
    { state: 'Normal' },
    { state: 'Focus', focus: true },
    { state: 'Selected', selected: true },
];

const chartWizardWindowStyle: CSSProperties = {
    boxSizing: 'border-box',
    position: 'relative',
    width: 1260,
    height: 661,
    overflow: 'hidden',
};

const chartTabContent = (
    <>
        {chartTypes.map(({ title, items }, sectionIndex) => (
            <ExpansionPanel key={title} title={title} expanded={sectionIndex === 0}>
                {sectionIndex === 0 && (
                    <ChartWizardChartTypesWrapper>
                        {items.map(({ icon, text, selected }) => (
                            <ChartWizardIconTextWrapper
                                key={text}
                                icon={icon}
                                text={text}
                                selected={selected}
                                data-figma-instance="Chart Wizard Type List Item"
                                data-figma-instance-variant={`State=${selected ? 'Selected' : 'Normal'}`}
                            />
                        ))}
                    </ChartWizardChartTypesWrapper>
                )}
            </ExpansionPanel>
        ))}
    </>
);

const chartPreview = (
    <ChartWizardPreviewPanelContent>
        <ChartDemo />
    </ChartWizardPreviewPanelContent>
);

const tabStrip = (active: 'Chart' | 'Data', children: ReactNode) => (
    <TabStrip
        tabStripItems={
            <>
                <TabStripItem first value="Chart" active={active === 'Chart'} />
                <TabStripItem value="Data" active={active === 'Data'} />
                <TabStripItem last value="Format" />
            </>
        }
    >
        <TabStripContent active>{children}</TabStripContent>
    </TabStrip>
);

const axisOptions = (
    <List>
        <ListContent aria-label="Chart axis options">
            {[ 0, 1, 2, 3 ].map((item) => (
                <ListItem key={item} text="List Item" selected={item === 1} />
            ))}
        </ListContent>
    </List>
);

const dataConfiguration = (idPrefix: string, openAxis = false) => (
    <ExpansionPanel title="Configuration" expanded>
        <Form formButtons="">
            <Fieldset legend="X Axis (Category)">
                <DropdownList
                    id={`${idPrefix}-category`}
                    aria-label="X Axis (Category)"
                    value="Current Item"
                    fillMode="outline"
                    opened={openAxis}
                    popup={openAxis ? axisOptions : undefined}
                />
            </Fieldset>

            <Fieldset legend="Series">
                <Grid
                    _renderAriaRoot
                    toolbar={(
                        <GridToolbar>
                            <Button icon="plus" fillMode="flat">Add</Button>
                        </GridToolbar>
                    )}
                >
                    <GridContainer>
                        <GridContent>
                            <GridTable>
                                <colgroup>
                                    <col className="k-drag-col" />
                                    <col />
                                    <col style={{ width: '80px' }} />
                                </colgroup>
                                <TableTbody>
                                    {[ 0, 1, 2, 3, 4 ].map((index) => (
                                        <TableRow key={index} className="k-master-row" alt={index % 2 === 1}>
                                            <TableTd className="k-drag-cell"><Icon icon="reorder" /></TableTd>
                                            <TableTd>Series Name</TableTd>
                                            <TableTd className="k-command-cell">
                                                <Button icon="trash" fillMode="flat" />
                                            </TableTd>
                                        </TableRow>
                                    ))}
                                </TableTbody>
                            </GridTable>
                        </GridContent>
                    </GridContainer>
                </Grid>
            </Fieldset>

            <Fieldset legend="Y Axis (Value)">
                <DropdownList
                    id={`${idPrefix}-value`}
                    aria-label="Y Axis (Value)"
                    value="Current Item"
                    fillMode="outline"
                />
            </Fieldset>
        </Form>
    </ExpansionPanel>
);

const chartWizardWindow = (active: 'Chart' | 'Data', content: ReactNode) => (
    <ChartWizard title="Window Title" style={chartWizardWindowStyle}>
        <ChartWizardSplitter panes={[
            <SplitterPane className="k-chart-wizard-preview-pane" key="preview">
                {chartPreview}
            </SplitterPane>,
            <SplitterPane className="k-chart-wizard-property-pane" flexBasis="300px" collapsible key="properties">
                {tabStrip(active, content)}
            </SplitterPane>,
        ]} />
    </ChartWizard>
);

const chartPanelExamples = (
    <Row className="k-chart-wizard" gap={40} align="start">
        {chartTypes.map(({ title, items }) => (
            <Column key={title} gap={0} align="stretch" style={{ width: 256 }}>
                <ExpansionPanel title={title} expanded>
                    <ChartWizardChartTypesWrapper>
                        {items.map(({ icon, text, selected }) => (
                            <ChartWizardIconTextWrapper
                                key={text}
                                icon={icon}
                                text={text}
                                selected={selected}
                                data-figma-instance="Chart Wizard Type List Item"
                                data-figma-instance-variant={`State=${selected ? 'Selected' : 'Normal'}`}
                            />
                        ))}
                    </ChartWizardChartTypesWrapper>
                </ExpansionPanel>
            </Column>
        ))}
    </Row>
);

const dataPanelExamples = (
    <LayoutGrid columns={2} gap={40} align="start">
        <Column gap={0} align="stretch" style={{ width: 256 }}>
            {dataConfiguration('expanded-data')}
        </Column>
        <Column gap={0} align="stretch" style={{ width: 256 }}>
            {dataConfiguration('expanded-open-data', true)}
        </Column>
    </LayoutGrid>
);

const formatPanelExamples = (
    <LayoutGrid columns={6} gap={40} align="start">
        <Column gap={0} align="stretch" style={{ width: 256 }}>
            <ExpansionPanel title="Chart area" expanded>
                <Form>
                    <Fieldset legend="Margins" layout="grid" cols={2} gutters={{ cols: '16px' }}>
                        <FormField label="Left" editor={<NumericTextbox placeholder="Auto" showClearButton={false} fillMode="outline" />} />
                        <FormField label="Right" editor={<NumericTextbox placeholder="Auto" showClearButton={false} fillMode="outline" />} />
                        <FormField label="Top" editor={<NumericTextbox placeholder="Auto" showClearButton={false} fillMode="outline" />} />
                        <FormField label="Bottom" editor={<NumericTextbox placeholder="Auto" showClearButton={false} fillMode="outline" />} />
                    </Fieldset>
                    <Fieldset legend="Background">
                        <FormField label="Color" editor={<ColorPicker fillMode="outline" />} />
                    </Fieldset>
                </Form>
            </ExpansionPanel>
        </Column>
        <Column gap={0} align="stretch" style={{ width: 256 }}>
            <ExpansionPanel title="Title" expanded>
                <Form layout="grid" cols={2} gutters={{ cols: '16px' }}>
                    <FormField colSpan="2" label="Apply to" editor={<DropdownList placeholder="Chart title" fillMode="outline" />} />
                    <FormField colSpan="2" label="Title" editor={<Textbox placeholder="Chart title" fillMode="outline" />} />
                    <FormField colSpan="2" label="Font" editor={<Combobox placeholder="(Inherited font)" fillMode="outline" />} />
                    <FormField label="Size" editor={<Combobox placeholder="px" fillMode="outline" />} />
                    <FormField label="Color" editor={<ColorPicker fillMode="outline" />} />
                </Form>
            </ExpansionPanel>
        </Column>
        <Column gap={0} align="stretch" style={{ width: 256 }}>
            <ExpansionPanel title="Series" expanded>
                <Form>
                    <FormField label="Apply to" editor={<DropdownList placeholder="All Series" fillMode="outline" />} />
                    <FormField label="Color" editor={<ColorPicker fillMode="outline" />} />
                    <FormField
                        editor={(
                            <>
                                <Checkbox />
                                <label className="k-checkbox-label">Show Labels</label>
                            </>
                        )}
                    />
                </Form>
            </ExpansionPanel>
        </Column>
        <Column gap={0} align="stretch" style={{ width: 256 }}>
            <ExpansionPanel title="Legend" expanded>
                <Form layout="grid" cols={2} gutters={{ cols: '16px' }}>
                    <label className="k-label">Show Legend</label>
                    <Switch onLabel="On" offLabel="Off" checked />
                    <FormField colSpan="2" label="Font" editor={<Combobox placeholder="(Inherited font)" fillMode="outline" />} />
                    <FormField label="Size" editor={<Combobox placeholder="px" fillMode="outline" />} />
                    <FormField label="Color" editor={<ColorPicker fillMode="outline" />} />
                    <FormField colSpan="2" label="Position" editor={<DropdownList value="Top" fillMode="outline" />} />
                </Form>
            </ExpansionPanel>
        </Column>
        <Column gap={0} align="stretch" style={{ width: 256 }}>
            <ExpansionPanel title="Category axis" expanded>
                <Form>
                    <Fieldset legend="Title" layout="grid" cols={2} gutters={{ cols: '16px' }}>
                        <FormField colSpan="2" editor={<Textbox placeholder="Axis Title" fillMode="outline" />} />
                        <FormField colSpan="2" label="Font" editor={<Combobox placeholder="(Inherited font)" fillMode="outline" />} />
                        <FormField label="Size" editor={<Combobox placeholder="px" fillMode="outline" />} />
                        <FormField label="Color" editor={<ColorPicker fillMode="outline" />} />
                    </Fieldset>
                    <Fieldset legend="Labels" layout="grid" cols={2} gutters={{ cols: '16px' }}>
                        <FormField colSpan="2" label="Font" editor={<Combobox placeholder="(Inherited font)" fillMode="outline" />} />
                        <FormField label="Size" editor={<Combobox placeholder="px" fillMode="outline" />} />
                        <FormField label="Color" editor={<ColorPicker fillMode="outline" />} />
                        <FormField label="Rotation" editor={<DropdownList value="0°" fillMode="outline" />} />
                        <span />
                        <FormField
                            colSpan="2"
                            editor={(
                                <>
                                    <Checkbox />
                                    <label className="k-checkbox-label">Reverse order</label>
                                </>
                            )}
                        />
                    </Fieldset>
                </Form>
            </ExpansionPanel>
        </Column>
        <Column gap={0} align="stretch" style={{ width: 256 }}>
            <ExpansionPanel title="Value axis" expanded>
                <Form>
                    <Fieldset legend="Title" layout="grid" cols={2} gutters={{ cols: '16px' }}>
                        <FormField colSpan="2" editor={<Textbox placeholder="Axis Title" fillMode="outline" />} />
                        <FormField colSpan="2" label="Font" editor={<Combobox placeholder="(Inherited font)" fillMode="outline" />} />
                        <FormField label="Size" editor={<Combobox placeholder="px" fillMode="outline" />} />
                        <FormField label="Color" editor={<ColorPicker fillMode="outline" />} />
                    </Fieldset>
                    <Fieldset legend="Labels" layout="grid" cols={2} gutters={{ cols: '16px' }}>
                        <FormField colSpan="2" label="Label Format" editor={<DropdownList value="Number" fillMode="outline" />} />
                        <FormField colSpan="2" label="Font" editor={<Combobox placeholder="(Inherited font)" fillMode="outline" />} />
                        <FormField label="Size" editor={<Combobox placeholder="px" fillMode="outline" />} />
                        <FormField label="Color" editor={<ColorPicker fillMode="outline" />} />
                        <FormField label="Rotation" editor={<DropdownList value="0°" fillMode="outline" />} />
                    </Fieldset>
                </Form>
            </ExpansionPanel>
        </Column>
    </LayoutGrid>
);

function ChartTypeListItem({ state, focus, selected }: ChartTypeListItemState) {
    return (
        <Column gap={0} align="start">
            <ChartWizardIconTextWrapper
                icon="chart-bar-clustered"
                text="Label"
                focus={focus}
                selected={selected}
                data-figma-component="Chart Wizard Type List Item"
                data-figma-variant={`State=${state}`}
            />
            <span data-figma-name="(Optional)" data-figma-hidden="" aria-hidden="true">(Optional)</span>
        </Column>
    );
}

export default function ChartWizardFigmaPage() {
    return (
        <Page name="Chart Wizard">
            <PageHeader>
                <h1>Chart Wizard</h1>
            </PageHeader>
            <Column gap={64}>
                <Row gap={64} align="start">
                    <Example label="Chart Wizard / Chart Panel">
                        {chartWizardWindow('Chart', chartTabContent)}
                    </Example>
                    <Example label="Chart Wizard / Chart Panel Expanded Items">
                        {chartPanelExamples}
                    </Example>
                </Row>
                <Row gap={64} align="start">
                    <Example label="Chart Wizard / Data Panel">
                        {chartWizardWindow('Data', dataConfiguration('wizard-data'))}
                    </Example>
                    <Example label="Chart Wizard / Data Panel Expanded Items">
                        {dataPanelExamples}
                    </Example>
                </Row>
                <Row gap={64} align="start">
                    <Example label="Chart Wizard / Format Panel">
                        <ChartWizardFormat title="Window Title" style={chartWizardWindowStyle} />
                    </Example>
                    <Example label="Chart Wizard / Format Panel Expanded Items">
                        {formatPanelExamples}
                    </Example>
                </Row>
                <ComponentSet name="Chart Wizard Type List Item" label="Chart Type List Item" className="k-chart-wizard" gap={20}>
                    {chartTypeListItemStates.map((state) => (
                        <ChartTypeListItem key={state.state} {...state} />
                    ))}
                </ComponentSet>
            </Column>
        </Page>
    );
}
