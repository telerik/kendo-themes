import { Fragment } from 'react';
import type { ComponentProps } from 'react';
import { ActionButtons } from '../../../src/action-buttons';
import { Button } from '../../../src/button';
import { Chip, ChipAction, ChipList } from '../../../src/chip';
import { Checkbox } from '../../../src/checkbox';
import { ColumnMenu, ColumnMenuExpander, ColumnMenuItem, ColumnMenuItemWrapper, FilterMenu } from '../../../src/column-menu';
import { DropdownList } from '../../../src/dropdownlist';
import { Form } from '../../../src/form';
import { nextId } from '../../../src/misc';
import {
    PivotGrid,
    PivotGridCell,
    PivotGridConfigurator,
    PivotGridConfiguratorButton,
    PivotGridRow,
    PivotGridTable,
    PivotGridTbody,
} from '../../../src/pivotgrid';
import { Popup } from '../../../src/popup';
import { Textbox } from '../../../src/textbox';
import { Treeview, TreeviewGroup, TreeviewItem } from '../../../src/treeview';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type CellState = 'Normal' | 'Hover' | 'Focus';
type CellPanel = 'Collapsed' | 'Expanded' | 'None';
type CellLevel = 'Root' | 'Child' | 'None';
type CellVariant = {
    type: 'Header' | 'Body';
    level: CellLevel;
    panel: CellPanel;
    state: CellState;
};
type TotalCellVariant = {
    type: 'Header Root Cell' | 'Header Child Cell' | 'Body Cell';
    panel: CellPanel;
};
type GridPosition = 'Right' | 'Left' | 'Top' | 'Bottom';
type FormOrientation = 'horizontal' | 'vertical';

function variantKey(values: Record<string, string>) {
    return Object.entries(values).map(([axis, value]) => `${axis}=${value}`).join(', ');
}

const cellStates: CellState[] = [ 'Normal', 'Hover', 'Focus' ];
const headerPanels: CellPanel[] = [ 'Collapsed', 'Expanded', 'None' ];
const cellVariants: CellVariant[] = [
    ...([ 'Root', 'Child' ] as const).flatMap((level) => (
        (level === 'Root' ? headerPanels : headerPanels.filter((panel) => panel !== 'None'))
            .flatMap((panel) => cellStates.map((state) => ({
                type: 'Header' as const,
                level,
                panel,
                state,
            })))
    )),
    ...cellStates.map((state) => ({
        type: 'Header' as const,
        level: 'None' as const,
        panel: 'None' as const,
        state,
    })),
    ...cellStates.map((state) => ({
        type: 'Body' as const,
        level: 'None' as const,
        panel: 'None' as const,
        state,
    })),
];

const totalCellVariants: TotalCellVariant[] = [
    ...([ 'Collapsed', 'Expanded', 'None' ] as const).flatMap((panel) => [
        { type: 'Header Root Cell' as const, panel },
        { type: 'Header Child Cell' as const, panel },
    ]),
    { type: 'Body Cell', panel: 'None' },
];

function makeCell({
    component,
    type,
    level,
    panel = 'None',
    state = 'Normal',
    total = false,
}: {
    component: string;
    type: CellVariant['type'] | TotalCellVariant['type'];
    level?: CellLevel;
    panel?: CellPanel;
    state?: CellState;
    total?: boolean;
}) {
    const header = type !== 'Body' && type !== 'Body Cell';
    const root = type === 'Header Root Cell' || level === 'Root';
    const toggle = panel === 'Collapsed' ? 'down' : panel === 'Expanded' ? 'up' : undefined;
    const axisValues: Record<string, string> = total
        ? { Type: type, Panel: panel }
        : { Type: type, Level: level ?? 'None', Panel: panel, State: state };

    return (
        <PivotGridCell
            data-figma-component={component}
            data-figma-variant={variantKey(axisValues)}
            as={header ? 'th' : 'td'}
            toggle={toggle}
            headerTitle={header ? 'PivotGrid Header Cell' : undefined}
            content={header ? undefined : 'PivotGrid Cell'}
            headerRootCell={root}
            headerTotalCell={total && header}
            totalCell={total && !header}
            focus={state === 'Focus'}
            role={header ? 'columnheader' : 'gridcell'}
        />
    );
}

function renderCellContext(cell: ReturnType<typeof makeCell>, header: boolean, rowHover = false) {
    return (
        <div
            className={header ? 'k-pivotgrid-column-headers' : 'k-pivotgrid-values'}
            style={{ display: 'inline-block', width: 'max-content' }}
        >
            <PivotGridTable role="none">
                <PivotGridTbody role="rowgroup">
                    <PivotGridRow role="row" hover={rowHover}>{cell}</PivotGridRow>
                </PivotGridTbody>
            </PivotGridTable>
        </div>
    );
}

function renderCellVariant(variant: CellVariant) {
    const label = `${variant.type} / ${variant.level} / ${variant.panel} / ${variant.state}`;
    return (
        <Example key={variantKey(variant)} label={label}>
            {renderCellContext(
                makeCell({ component: 'PivotGrid Cell', ...variant }),
                variant.type === 'Header',
                variant.state === 'Hover',
            )}
        </Example>
    );
}

function renderTotalCellVariant(variant: TotalCellVariant) {
    return (
        <Example key={variantKey({ Type: variant.type, Panel: variant.panel })} label={`${variant.type} / ${variant.panel}`}>
            {renderCellContext(
                makeCell({
                    component: 'Total PivotGrid Cell',
                    type: variant.type,
                    panel: variant.panel,
                    total: true,
                }),
                variant.type !== 'Body Cell',
            )}
        </Example>
    );
}

function settingsTree(nestedItems = 3) {
    return (
        <Treeview>
            <TreeviewItem showCheckbox hasChildren text="Value" />
            <TreeviewItem showCheckbox hasChildren text="Value" />
            <TreeviewItem
                expanded
                content={(
                    <>
                        <Checkbox indeterminate aria-checked="mixed" aria-label="Value" />
                        <span>Value</span>
                    </>
                )}
            >
                <TreeviewGroup>
                    <TreeviewItem showCheckbox checked text="Value" />
                    {Array.from({ length: nestedItems - 1 }, (_, index) => (
                        <TreeviewItem key={index} showCheckbox text="Value" />
                    ))}
                </TreeviewGroup>
            </TreeviewItem>
            <TreeviewItem showCheckbox hasChildren text="Value" />
        </Treeview>
    );
}

function fieldChip(key: string) {
    return (
        <Chip
            key={key}
            text="[Data].[Fields]"
            actions={(
                <>
                    <ChipAction type="more" />
                    <ChipAction type="remove" />
                </>
            )}
        />
    );
}

function renderConfiguratorContent(orientation: FormOrientation) {
    const horizontal = orientation === 'horizontal';
    const fieldsId = nextId('pivotgrid-fields');
    const columnsId = nextId('pivotgrid-columns');
    const rowsId = nextId('pivotgrid-rows');
    const valuesId = nextId('pivotgrid-values');
    const fieldTree = <div className="k-fields-list-wrapper">{settingsTree()}</div>;

    return (
        <Form orientation={orientation} className={horizontal ? 'k-form-horizontal' : undefined}>
            {horizontal ? (
                <>
                    <div className="k-form-field-wrapper">
                        <div className="k-form-field">
                            <label className="k-label" id={fieldsId}>Field</label>
                        </div>
                        <div className="k-form-field">{fieldTree}</div>
                    </div>
                    <div className="k-form-field-wrapper">
                        <div className="k-form-field">
                            <label className="k-label" id={columnsId}>Columns</label>
                        </div>
                        <ChipList className="k-column-fields" aria-labelledby={columnsId}>
                            {fieldChip('column-1')}
                            {fieldChip('column-2')}
                        </ChipList>
                        <div className="k-form-field">
                            <label className="k-label" id={rowsId}>Rows</label>
                        </div>
                        <ChipList className="k-row-fields" aria-labelledby={rowsId}>
                            {fieldChip('row-1')}
                        </ChipList>
                    </div>
                    <div className="k-form-field-wrapper">
                        <div className="k-form-field">
                            <label className="k-label" id={valuesId}>Values</label>
                        </div>
                        <ChipList className="k-filter-fields" aria-labelledby={valuesId}>
                            {fieldChip('value-1')}
                        </ChipList>
                    </div>
                </>
            ) : (
                <>
                    <div className="k-form-field">
                        <label className="k-label" id={fieldsId}>Field</label>
                    </div>
                    <div className="k-form-field">{fieldTree}</div>
                    <div className="k-form-field">
                        <label className="k-label" id={columnsId}>Columns</label>
                    </div>
                    <ChipList className="k-column-fields" aria-labelledby={columnsId}>
                        {fieldChip('column-1')}
                        {fieldChip('column-2')}
                    </ChipList>
                    <div className="k-form-field">
                        <label className="k-label" id={rowsId}>Rows</label>
                    </div>
                    <ChipList className="k-row-fields" aria-labelledby={rowsId}>
                        {fieldChip('row-1')}
                    </ChipList>
                    <div className="k-form-field">
                        <label className="k-label" id={valuesId}>Values</label>
                    </div>
                    <ChipList className="k-filter-fields" aria-labelledby={valuesId}>
                        {fieldChip('value-1')}
                    </ChipList>
                </>
            )}
        </Form>
    );
}

const configuratorVariants: {
    orientation: 'Vertical' | 'Horizontal';
    width: number;
    height: number;
    formOrientation: FormOrientation;
}[] = [
    { orientation: 'Vertical', width: 320, height: 646, formOrientation: 'vertical' },
    { orientation: 'Horizontal', width: 844, height: 400, formOrientation: 'horizontal' },
];

const positionClass: Record<GridPosition, string> = {
    Right: 'k-d-flex k-flex-row k-pos-relative',
    Left: 'k-d-flex k-flex-row-reverse k-pos-relative',
    Top: 'k-d-flex k-flex-col-reverse k-pos-relative',
    Bottom: 'k-d-flex k-flex-col k-pos-relative',
};

const nativePosition: Record<GridPosition, 'right' | 'left' | 'top' | 'bottom'> = {
    Right: 'right',
    Left: 'left',
    Top: 'top',
    Bottom: 'bottom',
};

function gridStyle(width: number, height: number) {
    return {
        width,
        height,
        gridTemplateRows: 'auto 1fr',
        gridTemplateColumns: '294px 1fr',
    };
}

function gridHeaderCell(props: ComponentProps<typeof PivotGridCell>) {
    const { role = 'columnheader', ...attributes } = props;
    return <PivotGridCell as="th" {...attributes} role={role} />;
}

function gridValueCell(content = 'PivotGrid Cell', total = false) {
    return <PivotGridCell as="td" role="gridcell" content={content} totalCell={total} />;
}

function renderGridContent() {
    const rowHeaders = (
        <PivotGridTable role="none">
            <colgroup><col width="174" /><col width="120" /></colgroup>
            <PivotGridTbody role="rowgroup">
                {Array.from({ length: 5 }, (_, index) => (
                    <PivotGridRow key={index} role="row">
                        {index === 0 && gridHeaderCell({
                            rowSpan: 5,
                            toggle: 'up',
                            headerTitle: 'Header Root Cell',
                            headerRootCell: true,
                            role: 'rowheader',
                        })}
                        {gridHeaderCell({ headerTitle: 'Header Cell', role: 'rowheader' })}
                    </PivotGridRow>
                ))}
            </PivotGridTbody>
        </PivotGridTable>
    );
    const columnHeaders = (
        <PivotGridTable role="none">
            <colgroup>{Array.from({ length: 4 }, (_, index) => <col key={index} width="130" />)}</colgroup>
            <PivotGridTbody role="rowgroup">
                <PivotGridRow role="row">
                    {gridHeaderCell({
                        colSpan: 3,
                        toggle: 'down',
                        headerTitle: 'PivotGrid Header Cell',
                        headerRootCell: true,
                    })}
                    {gridHeaderCell({
                        rowSpan: 3,
                        headerTitle: 'Total Header Root',
                        headerRootCell: true,
                        headerTotalCell: true,
                    })}
                </PivotGridRow>
                <PivotGridRow role="row">
                    {gridHeaderCell({
                        colSpan: 3,
                        toggle: 'up',
                        headerTitle: 'PivotGrid Header Cell',
                        headerRootCell: true,
                    })}
                </PivotGridRow>
                <PivotGridRow role="row">
                    {Array.from({ length: 3 }, (_, index) => (
                        <Fragment key={index}>{gridHeaderCell({ headerTitle: 'Header Cell' })}</Fragment>
                    ))}
                </PivotGridRow>
            </PivotGridTbody>
        </PivotGridTable>
    );
    const values = (
        <PivotGridTable role="none">
            <colgroup>{Array.from({ length: 4 }, (_, index) => <col key={index} width="130" />)}</colgroup>
            <PivotGridTbody role="rowgroup">
                {Array.from({ length: 5 }, (_, row) => (
                    <PivotGridRow key={row} role="row">
                        {Array.from({ length: 3 }, (_, column) => (
                            <Fragment key={column}>{gridValueCell()}</Fragment>
                        ))}
                        {gridValueCell('Total Header Cell', true)}
                    </PivotGridRow>
                ))}
            </PivotGridTbody>
        </PivotGridTable>
    );
    return { rowHeaders, columnHeaders, values };
}

function renderGridExample(position: GridPosition) {
    const { rowHeaders, columnHeaders, values } = renderGridContent();
    const vertical = position === 'Right' || position === 'Left';
    const height = vertical ? 377 : 411;
    const gridWidth = vertical ? 816 : 846;

    return (
        <Example key={position} label={`Expander Position=${position}`}>
            <div
                data-figma-component="PivotGrid"
                data-figma-variant={variantKey({ 'Expander Position': position })}
                className={positionClass[position]}
                style={{ width: 846, height }}
            >
                <PivotGrid
                    configuratorPosition={nativePosition[position]}
                    configuratorDisplay="none"
                    style={gridStyle(gridWidth, 377)}
                    columnHeaders={columnHeaders}
                    rowHeaders={rowHeaders}
                >
                    {values}
                </PivotGrid>
                <PivotGridConfiguratorButton
                    data-figma-instance="Configurator Button"
                    data-figma-name="Configurator Button"
                    data-figma-instance-variant={vertical
                        ? `Orientation=Vertical, Position=${position}`
                        : 'Orientation=Horizontal, Position=Top&Bottom'}
                />
            </div>
        </Example>
    );
}

function renderPushPanelExample(position: GridPosition) {
    const { rowHeaders, columnHeaders, values } = renderGridContent();
    const vertical = position === 'Right' || position === 'Left';
    const gridWidth = vertical ? 814 : 844;
    const panelWidth = vertical ? 313 : 844;
    const panelHeight = vertical ? 646 : 400;
    const orientation: FormOrientation = vertical ? 'vertical' : 'horizontal';

    return (
        <Example key={position} label={`Push Panel Position=${position}`}>
            <div
                data-figma-component="PivotGrid with Push Panel"
                data-figma-variant={variantKey({ 'Push Panel Position': position })}
            >
                <PivotGrid
                    data-figma-instance="PivotGrid"
                    data-figma-name="PivotGrid"
                    data-figma-instance-variant={`Expander Position=${position}`}
                    configuratorPosition={nativePosition[position]}
                    configuratorDisplay="opened"
                    configurator={(
                        <PivotGridConfigurator
                            orientation={orientation}
                            mode="push"
                            data-figma-instance="PivotGrid Configurator"
                            data-figma-name="PivotGrid Configurator"
                            data-figma-instance-variant={`Orientation=${vertical ? 'Vertical' : 'Horizontal'}`}
                            style={{ width: panelWidth, height: panelHeight }}
                        >
                            {renderConfiguratorContent(orientation)}
                        </PivotGridConfigurator>
                    )}
                    style={gridStyle(gridWidth, 375)}
                    columnHeaders={columnHeaders}
                    rowHeaders={rowHeaders}
                >
                    {values}
                </PivotGrid>
            </div>
        </Example>
    );
}

function includeFieldsContent() {
    return (
        <>
            <div className="k-column-list-wrapper">
                <div className="k-column-list">{settingsTree(2)}</div>
            </div>
            <ActionButtons alignment="stretched">
                <Button>Reset</Button>
                <Button themeColor="primary">Apply</Button>
            </ActionButtons>
        </>
    );
}

function filterMenuContent() {
    return (
        <FilterMenu>
            <DropdownList value="Contains" aria-label="Filter operator" />
            <Textbox placeholder="Input Value" aria-label="Filter value" />
            <ActionButtons alignment="stretched">
                <Button>Reset</Button>
                <Button themeColor="primary">Apply</Button>
            </ActionButtons>
        </FilterMenu>
    );
}

function renderColumnMenuContent({
    includeFields = false,
    filterFields = false,
    moveOnly = false,
}: {
    includeFields?: boolean;
    filterFields?: boolean;
    moveOnly?: boolean;
} = {}) {
    return (
        <ColumnMenu>
            {!moveOnly && (
                <>
                    <ColumnMenuItemWrapper>
                        <ColumnMenuItem text="Sort Ascending" />
                        <ColumnMenuItem text="Sort Descending" />
                    </ColumnMenuItemWrapper>
                    <ColumnMenuItemWrapper>
                        <ColumnMenuExpander
                            itemText="Include Fields"
                            expanded={includeFields}
                            itemContent={includeFields ? includeFieldsContent() : undefined}
                        />
                    </ColumnMenuItemWrapper>
                    <ColumnMenuItemWrapper>
                        <ColumnMenuExpander
                            itemText="Filter Fields"
                            expanded={filterFields}
                            itemContent={filterFields ? filterMenuContent() : undefined}
                        />
                    </ColumnMenuItemWrapper>
                </>
            )}
            <ColumnMenuItemWrapper>
                {!moveOnly && (
                    <>
                        <ColumnMenuItem text="Move To Columns" />
                        <ColumnMenuItem text="Move To Rows" />
                    </>
                )}
                <ColumnMenuItem text="Move Previous" />
                <ColumnMenuItem text="Move Next" />
            </ColumnMenuItemWrapper>
        </ColumnMenu>
    );
}

function renderConfiguratorMenuInstance(horizontal: boolean) {
    return (
        <Popup
            className="k-grid-columnmenu-popup"
            containerClassName="k-animation-container-relative"
            animationStyle={{ position: 'relative' }}
            data-figma-instance="PivotGrid Column Menu "
            data-figma-name="PivotGrid Column Menu "
            data-figma-instance-variant="View=Collapsed"
        >
            {renderColumnMenuContent({ moveOnly: !horizontal })}
        </Popup>
    );
}

function renderConfiguratorExample(variant: (typeof configuratorVariants)[number]) {
    const horizontal = variant.orientation === 'Horizontal';

    return (
        <Example key={variant.orientation} label={`Orientation=${variant.orientation}`}>
            <Row
                data-figma-component="PivotGrid Configurator"
                data-figma-variant={variantKey({ Orientation: variant.orientation })}
                align="start"
                gap={24}
            >
                <PivotGridConfigurator
                    orientation={variant.formOrientation}
                    mode="push"
                    style={{ width: variant.width, height: variant.height }}
                >
                    {renderConfiguratorContent(variant.formOrientation)}
                </PivotGridConfigurator>
                {renderConfiguratorMenuInstance(horizontal)}
            </Row>
        </Example>
    );
}

const columnMenuVariants = [
    { view: 'Collapsed' },
    { view: 'Include Fields Expanded' },
    { view: 'Filter Fields Expanded' },
] as const;

function renderColumnMenu(view: (typeof columnMenuVariants)[number]['view']) {
    const includeFields = view === 'Include Fields Expanded';
    const filterFields = view === 'Filter Fields Expanded';

    return (
        <Example key={view} label={`View=${view}`}>
            <Popup
                className="k-grid-columnmenu-popup"
                containerClassName="k-animation-container-relative"
                animationStyle={{ position: 'relative' }}
                data-figma-component="PivotGrid Column Menu "
                data-figma-variant={variantKey({ View: view })}
            >
                {renderColumnMenuContent({ includeFields, filterFields })}
            </Popup>
        </Example>
    );
}

export default function PivotGridFigmaPage() {
    return (
        <Page name="PivotGrid page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder (artwork out of scope)"
                    aria-hidden="true"
                    style={{
                        width: 497,
                        height: 266,
                        border: '1px solid var(--kendo-color-border)',
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column name="Header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1>PivotGrid</h1>
                    <p>The PivotGrid represents multidimensional data in a cross-table format.</p>
                </Column>
            </PageHeader>
            <LayoutGrid columns={2} gap={64} align="start">
                <Column gap={64}>
                    <ComponentSet name="PivotGrid Cell">
                        <LayoutGrid columns={3} gap={32} align="start">
                            {cellVariants.map(renderCellVariant)}
                        </LayoutGrid>
                    </ComponentSet>
                    <ComponentSet name="Total PivotGrid Cell">
                        <LayoutGrid columns={3} gap={32} align="start">
                            {totalCellVariants.map(renderTotalCellVariant)}
                        </LayoutGrid>
                    </ComponentSet>
                    <ComponentSet name="Configurator Button">
                        <LayoutGrid columns={3} gap={32} align="start">
                            <Example label="Orientation=Vertical, Position=Right">
                                <div className="k-d-flex k-flex-row k-pos-relative" style={{ width: 30, height: 240 }}>
                                    <PivotGridConfiguratorButton
                                        data-figma-component="Configurator Button"
                                        data-figma-variant="Orientation=Vertical, Position=Right"
                                    />
                                </div>
                            </Example>
                            <Example label="Orientation=Vertical, Position=Left">
                                <div className="k-d-flex k-flex-row-reverse k-pos-relative" style={{ width: 30, height: 240 }}>
                                    <PivotGridConfiguratorButton
                                        data-figma-component="Configurator Button"
                                        data-figma-variant="Orientation=Vertical, Position=Left"
                                    />
                                </div>
                            </Example>
                            <Example label="Orientation=Horizontal, Position=Top&Bottom">
                                <div className="k-d-flex k-flex-col k-pos-relative" style={{ width: 288, height: 34 }}>
                                    <PivotGridConfiguratorButton
                                        data-figma-component="Configurator Button"
                                        data-figma-variant="Orientation=Horizontal, Position=Top&Bottom"
                                    />
                                </div>
                            </Example>
                        </LayoutGrid>
                    </ComponentSet>
                </Column>
                <Column gap={64}>
                    <ComponentSet name="PivotGrid">
                        <LayoutGrid columns={2} gap={40} align="start">
                            {([ 'Right', 'Left', 'Top', 'Bottom' ] as const).map(renderGridExample)}
                        </LayoutGrid>
                    </ComponentSet>
                    <ComponentSet name="PivotGrid Configurator">
                        <Row gap={40} align="start">
                            {configuratorVariants.map(renderConfiguratorExample)}
                        </Row>
                    </ComponentSet>
                    <ComponentSet name="PivotGrid with Push Panel">
                        <LayoutGrid columns={2} gap={40} align="start">
                            {([ 'Right', 'Left', 'Top', 'Bottom' ] as const).map(renderPushPanelExample)}
                        </LayoutGrid>
                    </ComponentSet>
                    <ComponentSet name="PivotGrid Column Menu ">
                        <Row gap={32} align="start">
                            {columnMenuVariants.map(({ view }) => renderColumnMenu(view))}
                        </Row>
                    </ComponentSet>
                </Column>
            </LayoutGrid>
        </Page>
    );
}
