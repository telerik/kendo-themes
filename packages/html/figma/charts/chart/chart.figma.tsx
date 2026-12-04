import type { CSSProperties, ReactNode } from 'react';
import { ChartDemo } from '../../../src/chart';
import { Button } from '../../../src/button';
import { DropdownList } from '../../../src/dropdownlist';
import { ExpansionPanel } from '../../../src/expansion-panel';
import { Fieldset, Form } from '../../../src/form';
import { Icon } from '../../../src/icon';
import { List, ListContent, ListItem } from '../../../src/list';
import { ChartWizard, ChartWizardChartTypesWrapper, ChartWizardIconTextWrapper, ChartWizardPreviewPanelContent, ChartWizardSplitter } from '../../../src/chart-wizard';
import { ChartWizardFormat } from '../../../src/chart-wizard/templates/chart-wizard-format';
import { TabStrip, TabStripContent, TabStripItem } from '../../../src/tabstrip';
import { TableRow, TableTbody, TableTd } from '../../../src/table';
import { Grid, GridContainer, GridContent, GridTable, GridToolbar } from '../../../src/grid';
import { SplitterPane } from '../../../src/splitter';
import FormatPanelExamples from '../../../src/chart-wizard/tests/tab-format-sections-expanded';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './chart.css';
import '../chart-wizard/axis-popup.css';

type ChartTypeItemDefinition = {
    icon: string;
    text: string;
    selected?: boolean;
};

type ChartTypeGroup = {
    title: string;
    items: ChartTypeItemDefinition[];
};

type ListItemState = {
    state: string;
    focus?: boolean;
    selected?: boolean;
};

const chartTypes: ChartTypeGroup[] = [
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
        items: [{ icon: 'chart-pie', text: 'Pie' }],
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
        items: [{ icon: 'chart-scatter', text: 'Scatter' }],
    },
];

const listItemStates: ListItemState[] = [
    { state: 'Normal' },
    { state: 'Focus', focus: true },
    { state: 'Selected', selected: true },
];

const wizardWindowStyle: CSSProperties = {
    position: 'relative',
    width: 1260,
    height: 661,
    overflow: 'hidden',
};

const chartPreview = (
    <ChartWizardPreviewPanelContent>
        <ChartDemo />
    </ChartWizardPreviewPanelContent>
);

function ChartTypeItem({ icon, text, selected }: ChartTypeItemDefinition) {
    return (
        <ChartWizardIconTextWrapper
            icon={icon}
            text={text}
            selected={selected}
            data-figma-instance="Chart Type List Item"
            data-figma-instance-variant={`State=${selected ? 'Selected' : 'Normal'}`}
        />
    );
}

function ChartTabContent() {
    return (
        <>
            {chartTypes.map(({ title, items }, sectionIndex) => (
                <ExpansionPanel key={title} title={title} expanded={sectionIndex === 0}>
                    {sectionIndex === 0 && (
                        <ChartWizardChartTypesWrapper>
                            {items.map(item => (
                                <ChartTypeItem key={item.text} {...item} />
                            ))}
                        </ChartWizardChartTypesWrapper>
                    )}
                </ExpansionPanel>
            ))}
        </>
    );
}

function TabStripView({ active, children }: { active: 'Chart' | 'Data'; children: ReactNode }) {
    return (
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
}

const axisOptions = (
    <List>
        <ListContent aria-label="Chart axis options">
            {[0, 1, 2, 3].map(item => (
                <ListItem key={item} text="List Item" selected={item === 1} />
            ))}
        </ListContent>
    </List>
);

function dataConfiguration(idPrefix: string, openAxis = false) {
    return (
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
                                        {[0, 1, 2, 3, 4].map(index => (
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
}

function WizardWindow({ active, children }: { active: 'Chart' | 'Data'; children: ReactNode }) {
    return (
        <ChartWizard title="Window Title" style={wizardWindowStyle}>
            <ChartWizardSplitter panes={[
                <SplitterPane className="k-chart-wizard-preview-pane" key="preview">
                    {chartPreview}
                </SplitterPane>,
                <SplitterPane className="k-chart-wizard-property-pane" flexBasis="300px" collapsible key="properties">
                    <TabStripView active={active}>{children}</TabStripView>
                </SplitterPane>,
            ]} />
        </ChartWizard>
    );
}

function ChartPanelExamples() {
    return (
        <Example label="Chart Wizard / Chart Panel Expanded Items">
            <Row name="Expanded chart type panels" gap={40} align="start">
                {chartTypes.map(({ title, items }) => (
                    <Frame key={title} name={`${title} panel`} gap={0} style={{ width: 256 }}>
                        <div className="k-chart-wizard">
                            <ExpansionPanel title={title} expanded style={{ width: 256 }}>
                                <ChartWizardChartTypesWrapper>
                                    {items.map(item => (
                                        <ChartTypeItem key={item.text} {...item} />
                                    ))}
                                </ChartWizardChartTypesWrapper>
                            </ExpansionPanel>
                        </div>
                    </Frame>
                ))}
            </Row>
        </Example>
    );
}

function DataPanelExamples() {
    return (
        <Example label="Chart Wizard / Data Panel Expanded Items">
            <Row name="Expanded data configurations" gap={40} align="start">
                <Frame name="Configuration" gap={0} style={{ width: 256 }}>
                    {dataConfiguration('expanded-data')}
                </Frame>
                <Frame name="Configuration with open axis" gap={0} style={{ width: 256 }}>
                    {dataConfiguration('expanded-open-data', true)}
                </Frame>
            </Row>
        </Example>
    );
}

function TypeListItem({ state, focus, selected }: ListItemState) {
    return (
        <div
            className="k-chart-wizard"
            data-figma-component="Chart Type List Item"
            data-figma-variant={`State=${state}`}
            style={{ position: 'relative', display: 'inline-flex' }}
        >
            <ChartWizardIconTextWrapper
                icon="chart-bar-clustered"
                text="Label"
                focus={focus}
                selected={selected}
            />
        </div>
    );
}

export default function ChartFigmaPage() {
    return (
        <Page name="Chart Wizard page" padding={96} gap={96}>
            <PageHeader name="Chart Wizard header" style={{ paddingBottom: 0, borderBottom: 0 }}>
                <h1>Chart Wizard</h1>
            </PageHeader>

            <Row name="Chart Wizard composition" gap={64} align="start">
                <Column name="Chart Wizard windows" gap={156}>
                    <Example label="Chart Wizard / Chart Panel">
                        <WizardWindow active="Chart">
                            <ChartTabContent />
                        </WizardWindow>
                    </Example>
                    <Example label="Chart Wizard / Data Panel">
                        <WizardWindow active="Data">
                            {dataConfiguration('wizard-data')}
                        </WizardWindow>
                    </Example>
                    <Example label="Chart Wizard / Format Panel">
                        <ChartWizardFormat title="Window Title" style={wizardWindowStyle} />
                    </Example>
                </Column>

                <Column name="Expanded Chart Wizard panels" gap={64}>
                    <ChartPanelExamples />
                    <DataPanelExamples />
                    <Example label="Chart Wizard / Format Panel Expanded Items">
                        <FormatPanelExamples />
                    </Example>
                </Column>

                <ComponentSet name="Chart Type List Item" layout="column" gap={20} padding={20}>
                    {listItemStates.map(item => (
                        <TypeListItem key={item.state} {...item} />
                    ))}
                </ComponentSet>
            </Row>
        </Page>
    );
}
