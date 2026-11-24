import type { ReactNode } from 'react';
import { ActionButtons } from '../../../src/action-buttons';
import { Button, IconButton } from '../../../src/button';
import { Checkbox } from '../../../src/checkbox';
import { Chip, ChipAction, ChipList } from '../../../src/chip';
import {
    ColumnList,
    ColumnListItem,
    ColumnMenu,
    ColumnMenuExpander,
    ColumnMenuItem,
    ColumnMenuItemWrapper,
    FilterMenu,
} from '../../../src/column-menu';
import { DatePicker } from '../../../src/datepicker';
import { DropdownList } from '../../../src/dropdownlist';
import {
    Grid,
    GridContainer,
    GridContent,
    GridFooter,
    GridFooterTable,
    GridGroupingHeader,
    GridHeader,
    GridHeaderCell,
    GridHeaderTable,
    GridPager,
    GridPinnedContainer,
    GridStickyContainer,
    GridTable,
    GridToolbar,
} from '../../../src/grid';
import { Icon } from '../../../src/icon';
import { List, ListContent, ListItem } from '../../../src/list';
import { NumericTextbox } from '../../../src/numerictextbox';
import { Popup } from '../../../src/popup';
import { SmartBox } from '../../../src/smart-box';
import { TableGroupRow, TableRow, TableTbody, TableTfoot, TableTd, TableThead } from '../../../src/table';
import { Textbox } from '../../../src/textbox';
import './grid.css';

type FilterType = 'Text' | 'Date' | 'DropDown' | 'Numeric';
type GridCellType = 'Default' | 'Edit' | 'Command' | 'Selected' | 'Group' | 'Highlighted';
type GridRowType = 'Basic' | 'Selected' | 'Highlighed' | 'Pinned Row';
type GridState = 'Default' | 'Hover' | 'Selected' | 'Focus';
type ColumnMenuView = 'Basic' | 'Columns Expanded' | 'Filter Expanded' | 'Column Position Expanded';

const gridExampleWidth = 800;

function ColumnGroup({ columns, grouped = false }: { columns: number; grouped?: boolean }) {
    return (
        <colgroup>
            {grouped && <col className="k-group-col" />}
            {Array.from({ length: columns }, (_, index) => <col key={index} />)}
        </colgroup>
    );
}

function HiddenMoreAction() {
    return (
        <ChipAction
            type="more"
            data-figma-hidden=""
            data-fk-preserve-hidden=""
            aria-hidden="true"
            style={{ position: 'absolute', visibility: 'hidden', pointerEvents: 'none' }}
        />
    );
}

function HiddenAlternative({ children, name }: { children: ReactNode; name?: string }) {
    return (
        <div
            data-figma-name={name}
            data-figma-hidden=""
            data-fk-preserve-hidden=""
            aria-hidden="true"
            style={{ position: 'absolute', visibility: 'hidden', pointerEvents: 'none' }}
        >
            {children}
        </div>
    );
}

function FilterField({ type, ariaLabel }: { type: FilterType; ariaLabel: string }) {
    switch (type) {
        case 'Numeric':
            return <NumericTextbox placeholder="..." aria-label={ariaLabel} />;
        case 'DropDown':
            return <DropdownList value="..." aria-label={ariaLabel} />;
        case 'Date':
            return <DatePicker value="1/21/2021" aria-label={ariaLabel} />;
        default:
            return <Textbox placeholder="Input" aria-label={ariaLabel} />;
    }
}

function FilterCell({ type, ariaLabel = 'Filter' }: { type: FilterType; ariaLabel?: string }) {
    return (
        <div className="k-filtercell" data-figma-name="Filter Cell">
            <div className="k-filtercell-wrapper">
                <FilterField type={type} ariaLabel={ariaLabel} />
                <div className="k-filtercell-operator">
                    <DropdownList className="k-dropdown-operator" arrowIconName="filter" aria-label={`${ariaLabel} operator`} />
                    <Button disabled icon="filter-clear" fillMode="flat" aria-label={`Clear ${ariaLabel}`} />
                </div>
            </div>
        </div>
    );
}

function FilterRow({ types }: { types: FilterType[] }) {
    return (
        <TableRow className="k-filter-row" role="row">
            {types.map((type, index) => (
                <TableTd key={`${type}-${index}`} role="gridcell" aria-label={`${type} filter`}>
                    <FilterCell type={type} ariaLabel={`${type} filter`} />
                </TableTd>
            ))}
        </TableRow>
    );
}

function DataRows({
    columns,
    count = 3,
    grouped = false,
    sortedColumn = -1,
}: {
    columns: number;
    count?: number;
    grouped?: boolean;
    sortedColumn?: number;
}) {
    return (
        <TableTbody role="rowgroup">
            {Array.from({ length: count }, (_, row) => (
                <TableRow key={row} className="k-master-row" role="row" alt={!grouped && row % 2 === 1}>
                    {grouped && <TableTd className="k-table-group-td k-group-cell" role="presentation" />}
                    {Array.from({ length: columns }, (_, column) => (
                        <TableTd
                            key={column}
                            className={column === sortedColumn ? 'k-sorted' : undefined}
                            role="gridcell"
                            data-figma-name="Grid Cell"
                            data-figma-instance="Grid Cell"
                            data-figma-instance-variant="Type=Default, State=Normal"
                        >
                            Grid Cell
                        </TableTd>
                    ))}
                </TableRow>
            ))}
        </TableTbody>
    );
}

function CommandButtons() {
    return (
        <div style={{ display: 'flex', gap: 8, width: 'max-content' }} data-figma-instance="Control Buttons">
            <Button size="medium" themeColor="primary">Edit</Button>
            <Button size="medium" themeColor="base">Remove</Button>
        </div>
    );
}

function EditingRows({ columns }: { columns: number }) {
    return (
        <TableTbody role="rowgroup">
            {[ 0, 1, 2 ].map((row) => (
                <TableRow key={row} className="k-master-row" role="row" alt={row === 1}>
                    {Array.from({ length: columns - 1 }, (_, column) => (
                        <TableTd
                            key={column}
                            role="gridcell"
                            data-figma-instance="Grid Cell"
                            data-figma-instance-variant="Type=Default, State=Normal"
                        >
                            Grid Cell
                        </TableTd>
                    ))}
                    <TableTd className="k-command-cell" role="gridcell">
                        <CommandButtons />
                    </TableTd>
                </TableRow>
            ))}
        </TableTbody>
    );
}

function GridHeaderCells({
    headers,
    grouped = false,
    sorted = false,
    columnMenu = false,
    filterRow = false,
    columnMenuPopupId,
    draggable = false,
}: {
    headers: string[];
    grouped?: boolean;
    sorted?: boolean;
    columnMenu?: boolean;
    filterRow?: boolean;
    columnMenuPopupId?: string;
    draggable?: boolean;
}) {
    return (
        <GridHeader draggable={draggable}>
            <div className="k-grid-header-wrap">
                <GridHeaderTable role="none">
                    <ColumnGroup columns={headers.length} grouped={grouped} />
                    <TableThead role="rowgroup">
                        <TableRow role="row" aria-rowindex={1}>
                            {grouped && <GridHeaderCell className="k-group-cell" role="presentation" />}
                            {headers.map((title, index) => {
                                const isMenuCell = columnMenu && index === 3;
                                const isSortedCell = sorted && index === 1;
                                const type = isMenuCell ? 'Filterable' : isSortedCell ? 'Sorted' : 'Default';
                                return (
                                    <GridHeaderCell
                                        key={index}
                                        columnTitle={title}
                                        sortable={isSortedCell}
                                        sorted={isSortedCell}
                                        menu={isMenuCell ? 'column' : undefined}
                                        aria-expanded={isMenuCell ? 'true' : undefined}
                                        aria-haspopup={isMenuCell ? 'dialog' : undefined}
                                        aria-controls={isMenuCell ? columnMenuPopupId : undefined}
                                        data-figma-name="Header Cell"
                                        data-figma-instance="Header Cell"
                                        data-figma-instance-variant={`Type=${type}, State=Normal`}
                                    />
                                );
                            })}
                        </TableRow>
                        {filterRow && <FilterRow types={[ 'Text', 'Date', 'DropDown', 'Numeric' ]} />}
                    </TableThead>
                </GridHeaderTable>
            </div>
        </GridHeader>
    );
}

function GridGroupingChips({ instance = false }: { instance?: boolean }) {
    return (
        <GridGroupingHeader
            role="toolbar"
            aria-label="Grouping"
            data-figma-name="Grouping Toolbar"
            data-figma-instance={instance ? '_Base Grouping Toolbar' : undefined}
        >
            <ChipList role="none">
                <Chip
                    icon="sort-asc-small"
                    text={instance ? 'Units In Stock' : 'Units Iin Stock'}
                    role="button"
                    actions={<><HiddenMoreAction /><ChipAction type="remove" /></>}
                />
                <Chip
                    icon="sort-asc-small"
                    text="Units Price"
                    role="button"
                    actions={<><HiddenMoreAction /><ChipAction type="remove" /></>}
                />
            </ChipList>
        </GridGroupingHeader>
    );
}

function GroupSummary({ aggregate }: { aggregate: string }) {
    return (
        <TableRow className="k-group-footer" role="row">
            <TableTd className="k-table-group-td k-group-cell" role="presentation" />
            <TableTd role="gridcell" />
            <TableTd role="gridcell" />
            <TableTd role="gridcell">{aggregate}</TableTd>
            <TableTd role="gridcell">Sum: 1.0</TableTd>
            <TableTd role="gridcell">Sum : 1.0</TableTd>
        </TableRow>
    );
}

function ColumnMenuContents({ view }: { view: ColumnMenuView }) {
    const expandedColumns = view === 'Columns Expanded';
    const expandedFilter = view === 'Filter Expanded';
    const expandedPosition = view === 'Column Position Expanded';
    return (
        <ColumnMenu>
            <ColumnMenuItemWrapper>
                <ColumnMenuItem text="Sort Ascending" />
                <ColumnMenuItem text="Sort Descending" />
            </ColumnMenuItemWrapper>
            <ColumnMenuItemWrapper>
                <ColumnMenuExpander
                    itemText="Columns"
                    expanded={expandedColumns}
                    itemContent={
                        <>
                            <ColumnList aria-label="Columns">
                                <ColumnListItem label="Column 1" focus />
                                <ColumnListItem label="Column 2" />
                                <ColumnListItem label="Column 3" />
                            </ColumnList>
                            <List size="medium">
                                <ListContent aria-label="Aggregates">
                                    <ListItem text="Aggregate: 45" />
                                </ListContent>
                            </List>
                            <ActionButtons alignment="stretched">
                                <Button icon="check" themeColor="primary">Apply</Button>
                                <Button icon="undo">Reset</Button>
                            </ActionButtons>
                        </>
                    }
                />
            </ColumnMenuItemWrapper>
            <ColumnMenuItemWrapper>
                <ColumnMenuExpander
                    itemText="Filter"
                    expanded={expandedFilter}
                    itemContent={
                        <FilterMenu>
                            <DropdownList value="Is Equal To" aria-label="Filter operator" />
                            <Textbox value="Text" aria-label="Filter value" />
                            <DropdownList value="And" className="k-filter-and" aria-label="Logic operator" />
                            <Textbox value="Text" aria-label="Second filter value" />
                            <DropdownList value="Dropdown List" aria-label="Filter value type" />
                            <div className="k-filter-menu-actions">
                                <Button icon="filter" themeColor="primary">Filter</Button>
                                <Button icon="filter-clear">Clear</Button>
                            </div>
                        </FilterMenu>
                    }
                />
            </ColumnMenuItemWrapper>
            <ColumnMenuItemWrapper>
                <ColumnMenuItem text="Group Column" />
            </ColumnMenuItemWrapper>
            <ColumnMenuItemWrapper>
                <ColumnMenuExpander
                    itemText="Set Column Position"
                    expanded={expandedPosition}
                    itemContent={
                        <>
                            <ColumnMenuItem text="Lock Column" />
                            <ColumnMenuItem text="Menu Item" endIcon="chevron-right" className="k-disabled" />
                            <ColumnMenuItem text="Stick Column" />
                            <ColumnMenuItem text="Menu Item" endIcon="chevron-right" className="k-disabled" />
                        </>
                    }
                />
            </ColumnMenuItemWrapper>
        </ColumnMenu>
    );
}

function NoRecordsRow({ columns, rowIndex }: { columns: number; rowIndex: number }) {
    return (
        <TableRow className="k-grid-norecords" role="row" aria-rowindex={rowIndex}>
            <TableTd colspan={columns} role="gridcell" aria-colindex={1} data-figma-instance="_Base Grid Cell" data-figma-instance-variant="Size=Medium">
                No Records Available
            </TableTd>
        </TableRow>
    );
}

function ToolbarFor({ type }: { type: 'Editing' | 'Smart Search' }) {
    if (type === 'Editing') {
        return (
            <GridToolbar role="toolbar" aria-label="Grid toolbar" data-figma-name="Grid Toolbar" data-figma-instance="_Base Grid Toolbar">
                <Button icon="plus" themeColor="primary">Add New</Button>
            </GridToolbar>
        );
    }
    return (
        <GridToolbar role="toolbar" aria-label="Grid toolbar" data-figma-name="Grid Toolbar" data-figma-instance="_Base Grid Toolbar">
            <SmartBox
                separators={false}
                placeholder="Ask AI About Your Data Grid"
                inputAriaLabel="Ask AI About Your Data Grid"
                prefix={<Icon icon="sparkles" className="k-accent-icon" />}
                suffix={
                    <>
                        <IconButton icon="microphone" fillMode="clear" rounded="full" size="small" aria-label="Use voice input" />
                        <IconButton icon="arrow-up" rounded="full" size="small" disabled aria-label="Send prompt" />
                    </>
                }
            />
        </GridToolbar>
    );
}

function GridTableContents({ columns, grouped = false, children }: { columns: number; grouped?: boolean; children: ReactNode }) {
    return (
        <GridContainer>
            <GridContent>
                <GridTable role="none">
                    <ColumnGroup columns={columns} grouped={grouped} />
                    {children}
                </GridTable>
            </GridContent>
        </GridContainer>
    );
}

function BasicGridContent() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    return (
        <>
            <GridHeaderCells headers={headers} />
            <GridTableContents columns={headers.length}>
                <DataRows columns={headers.length} />
            </GridTableContents>
        </>
    );
}

export function GridBasic() {
    return (
        <Grid
            style={{ width: gridExampleWidth }}
            data-figma-component="Grid"
            data-figma-variant="Type=Basic"
            ariaColCount={4}
            ariaRowCount={5}
            _renderAriaRoot
            pager={<GridPager itemsPerPage={3} maxPages={3} info="1 - 3 of 10 Items" refresh={false} />}
        >
            <BasicGridContent />
        </Grid>
    );
}

export function GridEditing() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    return (
        <Grid
            style={{ width: gridExampleWidth }}
            data-figma-component="Grid"
            data-figma-variant="Type=Editing"
            ariaColCount={4}
            ariaRowCount={5}
            _renderAriaRoot
            toolbar={<ToolbarFor type="Editing" />}
        >
            <>
                <GridHeaderCells headers={headers} />
                <GridTableContents columns={headers.length}>
                    <EditingRows columns={headers.length} />
                </GridTableContents>
            </>
        </Grid>
    );
}

export function GridFiltering() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    return (
        <Grid
            style={{ width: gridExampleWidth }}
            data-figma-component="Grid"
            data-figma-variant="Type=Filtering"
            ariaColCount={4}
            ariaRowCount={5}
            _renderAriaRoot
        >
            <>
                <GridHeaderCells headers={headers} filterRow />
                <GridTableContents columns={headers.length}>
                    <DataRows columns={headers.length} />
                </GridTableContents>
            </>
        </Grid>
    );
}

export function GridNoRecords() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    return (
        <Grid
            style={{ width: gridExampleWidth }}
            data-figma-component="Grid"
            data-figma-variant="Type=No Records"
            ariaColCount={4}
            ariaRowCount={3}
            _renderAriaRoot
        >
            <>
                <GridHeaderCells headers={headers} filterRow />
                <GridTableContents columns={headers.length}>
                    <TableTbody role="rowgroup">
                        <NoRecordsRow columns={headers.length} rowIndex={3} />
                    </TableTbody>
                </GridTableContents>
            </>
        </Grid>
    );
}

export function GridColumnMenuView() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    const popupId = 'grid-column-menu-open';
    return (
        <div
            style={{ width: gridExampleWidth, minWidth: 0, display: 'grid' }}
            data-figma-component="Grid"
            data-figma-variant="Type=Column Menu"
            data-fk-grid-menu-scene=""
        >
            <div style={{ gridArea: '1 / 1' }}>
                <Grid style={{ width: '100%' }} ariaColCount={4} ariaRowCount={5} _renderAriaRoot>
                    <>
                        <GridHeaderCells headers={headers} columnMenu columnMenuPopupId={popupId} />
                        <GridTableContents columns={headers.length}>
                            <DataRows columns={headers.length} />
                        </GridTableContents>
                    </>
                </Grid>
            </div>
            <div
                data-fk-grid-menu-popup=""
                style={{ gridArea: '1 / 1', alignSelf: 'start', justifySelf: 'end', zIndex: 1 }}
            >
                <Popup
                    containerClassName="k-animation-container-relative"
                    className="k-grid-columnmenu-popup"
                    id={popupId}
                    role="dialog"
                    aria-label="Grid column menu"
                    data-figma-name="Grid Column Menu Popup"
                >
                    <div data-figma-instance="Grid Column Menu" data-figma-instance-variant="View=Basic">
                        <ColumnMenuContents view="Basic" />
                    </div>
                </Popup>
            </div>
        </div>
    );
}

export function GridGrouping() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    return (
        <Grid
            style={{ width: gridExampleWidth }}
            data-figma-component="Grid"
            data-figma-variant="Type=Grouping"
            ariaColCount={headers.length}
            ariaRowCount={5}
            _renderAriaRoot
            groupingHeader={<GridGroupingChips instance />}
        >
            <>
                <GridHeaderCells headers={headers} grouped draggable />
                <GridTableContents columns={headers.length} grouped>
                    <TableTbody role="rowgroup">
                        <TableGroupRow className="k-grouping-row" role="row">
                            <TableTd colspan={headers.length + 1} role="gridcell" aria-expanded="true">
                                <div className="k-grouping-row-content" data-figma-name="Grouping Row Content">
                                    <Icon icon="chevron-down" data-figma-instance="Grouping Row Icon" data-figma-instance-variant="State=Expanded" />
                                    <span className="k-grouping-row-text">1</span>
                                </div>
                            </TableTd>
                        </TableGroupRow>
                    </TableTbody>
                    <DataRows columns={headers.length} count={3} grouped />
                    <TableTfoot><GroupSummary aggregate="Aggregate: 45" /></TableTfoot>
                </GridTableContents>
            </>
        </Grid>
    );
}

export function GridSorting() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    return (
        <Grid
            style={{ width: gridExampleWidth }}
            data-figma-component="Grid"
            data-figma-variant="Type=Sorting"
            ariaColCount={headers.length}
            ariaRowCount={5}
            _renderAriaRoot
        >
            <>
                <GridHeaderCells headers={headers} sorted />
                <GridTableContents columns={headers.length}>
                    <DataRows columns={headers.length} sortedColumn={1} />
                </GridTableContents>
            </>
        </Grid>
    );
}

export function GridSmartSearch() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    return (
        <Grid
            style={{ width: gridExampleWidth }}
            data-figma-component="Grid"
            data-figma-variant="Type=Smart Search"
            ariaColCount={4}
            ariaRowCount={5}
            _renderAriaRoot
            toolbar={<ToolbarFor type="Smart Search" />}
            pager={<GridPager itemsPerPage={3} maxPages={3} info="1 - 3 of 10 Items" refresh={false} />}
        >
            <>
                <GridHeaderCells headers={headers} />
                <GridTableContents columns={headers.length}>
                    <DataRows columns={headers.length} />
                </GridTableContents>
            </>
        </Grid>
    );
}

function PinnedHeader({ headers }: { headers: string[] }) {
    return (
        <GridHeader>
            <div className="k-grid-header-wrap">
                <GridHeaderTable role="none">
                    <ColumnGroup columns={headers.length + 1} />
                    <TableThead role="rowgroup">
                        <TableRow role="row">
                            <GridHeaderCell accessibleLabel="Row actions" role="columnheader" />
                            {headers.map((title, index) => <GridHeaderCell key={index} columnTitle={title} />)}
                        </TableRow>
                    </TableThead>
                </GridHeaderTable>
            </div>
        </GridHeader>
    );
}

export function GridPinned() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    return (
        <Grid
            style={{ width: gridExampleWidth }}
            data-figma-component="Grid"
            data-figma-variant="Type=Pinned Row"
            ariaColCount={headers.length + 1}
            ariaRowCount={5}
            _renderAriaRoot
            pager={<GridPager itemsPerPage={3} maxPages={3} info="1 - 3 of 10 Items" refresh={false} />}
        >
            <>
                <PinnedHeader headers={headers} />
                <GridPinnedContainer role="none">
                    <div className="k-grid-pinned-wrap" role="none">
                        <GridTable role="none">
                            <ColumnGroup columns={headers.length + 1} />
                            <TableTbody role="rowgroup">
                                <TableRow className="k-master-row" role="row">
                                    <TableTd role="gridcell"><Icon icon="unpin" /></TableTd>
                                    {headers.map((_, index) => (
                                        <TableTd
                                            key={index}
                                            role="gridcell"
                                            data-figma-instance="Grid Cell"
                                            data-figma-instance-variant="Type=Default, State=Normal"
                                        >
                                            <strong>Grid Cell</strong>
                                        </TableTd>
                                    ))}
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </div>
                </GridPinnedContainer>
                <GridContainer>
                    <GridContent>
                        <GridTable role="none">
                            <ColumnGroup columns={headers.length + 1} />
                            <TableTbody role="rowgroup">
                                {[ 'Grid Cell', 'Grid Cell', 'Grid Cell' ].map((text, row) => (
                                    <TableRow
                                        key={row}
                                        className={row === 1 ? 'k-master-row k-pinned-source' : 'k-master-row'}
                                        role="row"
                                        alt={row === 1}
                                    >
                                        <TableTd role="gridcell"><Icon icon={row === 1 ? 'unpin' : 'pin'} /></TableTd>
                                        {headers.map((_, index) => (
                                            <TableTd
                                                key={index}
                                                role="gridcell"
                                                data-figma-instance="Grid Cell"
                                                data-figma-instance-variant="Type=Default, State=Normal"
                                            >
                                                {text}
                                            </TableTd>
                                        ))}
                                    </TableRow>
                                ))}
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                </GridContainer>
            </>
        </Grid>
    );
}

export function GridSticky() {
    const headers = [ 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell', 'Header Cell' ];
    return (
        <div style={{ width: gridExampleWidth, height: 336, minWidth: 0, display: 'grid' }} data-figma-component="Grid" data-figma-variant="Type=Sticky Group Header and Footer">
            <Grid
                style={{ width: '100%', height: '100%' }}
                ariaColCount={headers.length}
                ariaRowCount={5}
                _renderAriaRoot
                groupingHeader={<GridGroupingChips instance />}
            >
                <>
                    <GridHeaderCells headers={headers} grouped />
                    <GridContainer>
                        <GridStickyContainer role="none">
                            <GridTable className="k-grid-group-sticky-header-table" role="none">
                                <ColumnGroup columns={headers.length} grouped />
                                <TableTbody role="rowgroup">
                                    <TableGroupRow className="k-grouping-row" role="row">
                                        <TableTd colspan={headers.length + 1} role="gridcell" aria-expanded="false">
                                            <div className="k-grouping-row-content" data-figma-name="Grouping Row Content">
                                                <Icon icon="chevron-right" data-figma-instance="Grouping Row Icon" data-figma-instance-variant="State=Collapsed" />
                                                <span className="k-grouping-row-text">1</span>
                                            </div>
                                        </TableTd>
                                    </TableGroupRow>
                                </TableTbody>
                            </GridTable>
                        </GridStickyContainer>
                        <div style={{ width: '100%', paddingTop: 47, paddingBottom: 47 }}>
                            <div style={{ height: 142, overflow: 'hidden' }}>
                                <GridContent>
                                    <GridTable role="none">
                                        <ColumnGroup columns={headers.length} grouped />
                                        <DataRows columns={headers.length} count={4} grouped />
                                    </GridTable>
                                </GridContent>
                            </div>
                        </div>
                        <GridStickyContainer position="bottom" role="none">
                            <GridTable className="k-grid-group-sticky-footer-table" role="none">
                                <ColumnGroup columns={headers.length} grouped />
                                <TableTbody role="rowgroup"><GroupSummary aggregate="Aggregate: 4" /></TableTbody>
                            </GridTable>
                        </GridStickyContainer>
                    </GridContainer>
                </>
            </Grid>
        </div>
    );
}

export function GridColumnExample({ state }: { state: 'Normal' | 'Sorted' }) {
    return (
        <div style={{ width: 160, height: 141, minWidth: 0 }} data-figma-component="Grid Column" data-figma-variant={`State=${state}`}>
            <Grid style={{ width: 160 }} data-figma-component-part=".k-grid-table" data-fk-grid-context="isolated">
                <GridTable data-figma-name="Grid Column" style={{ width: '100%' }}>
                    <ColumnGroup columns={1} />
                    <TableTbody>
                        {[ 1, 2, 3 ].map((row) => (
                            <TableRow key={row}>
                                <TableTd
                                    className={state === 'Sorted' ? 'k-sorted' : undefined}
                                    data-figma-instance="Grid Cell"
                                    data-figma-instance-variant="Type=Default, State=Normal"
                                >
                                    Grid Cell
                                </TableTd>
                            </TableRow>
                        ))}
                    </TableTbody>
                </GridTable>
            </Grid>
        </div>
    );
}

export function GridRowExample({ type, state }: { type: GridRowType; state: GridState }) {
    const nestedType = type === 'Highlighed' ? 'Highlighted' : type === 'Selected' ? 'Selected' : 'Default';
    const pinned = type === 'Pinned Row';
    return (
        <div
            style={{ width: 480, height: 47, minWidth: 0 }}
            data-figma-component="Grid Row"
            data-figma-variant={`Type=${type}, State=${state}`}
        >
            <Grid style={{ width: 480 }} data-figma-component-part=".k-table-row" data-fk-grid-context="isolated">
                <GridContainer>
                    <GridContent>
                        <GridTable style={{ width: '100%' }}>
                            <colgroup>
                                {pinned && <col style={{ width: 32 }} />}
                                {[ 1, 2, 3 ].map((index) => <col key={index} />)}
                            </colgroup>
                            <TableTbody>
                                <TableRow
                                    data-figma-name="Grid Row"
                                    hover={state === 'Hover'}
                                    selected={type === 'Selected' || state === 'Selected'}
                                    highlighted={type === 'Highlighed'}
                                >
                                    {pinned && <TableTd><Icon icon="pin" /></TableTd>}
                                    {[ 1, 2, 3 ].map((index) => (
                                        <TableTd
                                            key={index}
                                            selected={nestedType === 'Selected'}
                                            highlighted={nestedType === 'Highlighted'}
                                            data-figma-name="Grid Cell"
                                            data-figma-instance="Grid Cell"
                                            data-figma-instance-variant={`Type=${nestedType}, State=Normal`}
                                        >
                                            {pinned ? <strong>Grid Cell</strong> : 'Grid Cell'}
                                        </TableTd>
                                    ))}
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                </GridContainer>
            </Grid>
        </div>
    );
}

export function FilterCellExample({ type }: { type: FilterType }) {
    return (
        <div
            style={{ width: 164, height: 47, minWidth: 0, display: 'flex', alignItems: 'center' }}
            data-figma-component="Filter Cell"
            data-figma-variant={`Type=${type}`}
        >
            <Grid style={{ width: 164 }} data-figma-component-part=".k-grid-header" data-fk-grid-context="isolated">
                <GridHeader data-figma-name="Grid Header">
                    <div className="k-grid-header-wrap">
                        <GridHeaderTable style={{ width: 180 }}>
                            <colgroup><col style={{ width: 180 }} /></colgroup>
                            <TableThead>
                                <TableRow className="k-filter-row">
                                    <TableTd role="gridcell" aria-label={`${type} filter`}>
                                        <FilterCell type={type} ariaLabel={`${type} filter`} />
                                    </TableTd>
                                </TableRow>
                            </TableThead>
                        </GridHeaderTable>
                    </div>
                </GridHeader>
            </Grid>
        </div>
    );
}

export function GroupingRowIconExample({ state }: { state: 'Collapsed' | 'Expanded' }) {
    const icon = state === 'Collapsed' ? 'chevron-right' : 'chevron-down';
    return (
        <div style={{ width: 16, height: 16, display: 'flex', alignItems: 'center' }} data-figma-component="Grouping Row Icon" data-figma-variant={`State=${state}`}>
            <Icon icon={icon} data-figma-instance={icon} data-figma-instance-variant="Style=Outline" />
        </div>
    );
}

function GridCellContent({ type }: { type: GridCellType }) {
    switch (type) {
        case 'Edit':
            return <Textbox value="Input Value" aria-label="Edit cell value" />;
        case 'Command':
            return <CommandButtons />;
        case 'Group':
            return <strong>Grid Cell</strong>;
        default:
            return 'Grid Cell';
    }
}

export function GridCellExample({ type, state }: { type: GridCellType; state: 'Normal' | 'Focus' }) {
    return (
        <div
            style={{ width: 160, height: 47, minWidth: 0 }}
            data-figma-component="Grid Cell"
            data-figma-variant={`Type=${type}, State=${state}`}
        >
            <Grid style={{ width: 160 }} data-figma-component-part=".k-table-td" data-fk-grid-context="isolated">
                <GridContainer>
                    <GridContent>
                        <GridTable style={{ width: '100%' }}>
                            <ColumnGroup columns={1} />
                            <TableTbody>
                                <TableRow>
                                    <TableTd
                                        focus={state === 'Focus'}
                                        selected={type === 'Selected'}
                                        highlighted={type === 'Highlighted'}
                                        className={type === 'Command' ? 'k-command-cell' : type === 'Edit' ? 'k-edit-cell' : type === 'Group' ? 'k-group-cell' : undefined}
                                        data-figma-name="Grid Cell"
                                        data-figma-instance="_Base Grid Cell"
                                        data-figma-instance-variant="Size=Medium"
                                    >
                                        <GridCellContent type={type} />
                                    </TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                </GridContainer>
            </Grid>
        </div>
    );
}

export function SortIconExample({ type }: { type: 'Ascending' | 'Descending' }) {
    const icon = type === 'Ascending' ? 'sort-asc-small' : 'sort-desc-small';
    return (
        <div style={{ width: 16, height: 20, display: 'flex', alignItems: 'center' }} data-figma-component="Sort Icon" data-figma-variant={`Type=${type}`}>
            <Icon icon={icon} data-figma-instance={icon} data-figma-instance-variant="Style=Outline" />
        </div>
    );
}

export function HeaderCellExample({ type, state }: { type: string; state: 'Normal' | 'Focus' }) {
    const sorted = type.includes('Sorted');
    const filterable = type.includes('Filterable');
    const width = type === 'Sorted' ? 144 : 160;
    return (
        <div
            style={{ width, height: 47, minWidth: 0 }}
            data-figma-component="Header Cell"
            data-figma-variant={`Type=${type}, State=${state}`}
        >
            <Grid style={{ width }} data-figma-component-part=".k-grid-header" data-fk-grid-context="isolated">
                <GridHeader>
                    <div className="k-grid-header-wrap">
                        <GridHeaderTable style={{ width }}>
                            <colgroup><col style={{ width }} /></colgroup>
                            <TableThead>
                                <TableRow>
                                    <GridHeaderCell
                                        columnTitle={filterable ? 'Product Id' : 'Header Cell'}
                                        sortable={sorted}
                                        sorted={sorted}
                                        menu={filterable ? 'column' : undefined}
                                        focus={state === 'Focus'}
                                        data-figma-name="Header Cell"
                                        data-figma-instance={filterable ? '_Base Column Menu' : '_Base Grid Header Cell'}
                                        {...(sorted && filterable ? { sortOrder: 1 } : {})}
                                    />
                                </TableRow>
                            </TableThead>
                        </GridHeaderTable>
                    </div>
                </GridHeader>
            </Grid>
        </div>
    );
}

export function DeleteGroupButtonExample({ state }: { state: 'Normal' | 'Hover' }) {
    return (
        <div style={{ width: 16, height: 20, display: 'flex', alignItems: 'center' }} data-figma-component="Delete Group Button" data-figma-variant={`State=${state}`}>
            <Icon icon="x" data-figma-instance="x" data-figma-instance-variant="Style=Outline" />
        </div>
    );
}

export function GroupSortIconExample({ type }: { type: 'Ascending' | 'Descending' }) {
    const icon = type === 'Ascending' ? 'sort-asc-small' : 'sort-desc-small';
    return (
        <div style={{ width: 16, height: 20, display: 'flex', alignItems: 'center' }} data-figma-component="Group Sort Icon" data-figma-variant={`Type=${type}`}>
            <Icon icon={icon} data-figma-instance={icon} data-figma-instance-variant="Style=Outline" />
        </div>
    );
}

export function GridColumnMenuExample({ view }: { view: ColumnMenuView }) {
    return (
        <div style={{ width: 232, minWidth: 0, display: 'grid' }} data-figma-component="Grid Column Menu" data-figma-variant={`View=${view}`}>
            <Popup
                containerClassName="k-animation-container-relative"
                role="dialog"
                aria-label={`Column menu ${view}`}
                animationStyle={{ width: '100%' }}
            >
                <ColumnMenuContents view={view} />
            </Popup>
        </div>
    );
}

export function GroupingRowExample({ type }: { type: 'Default' | 'Sticky' }) {
    const sticky = type === 'Sticky';
    return (
        <div
            style={{ width: 480, height: sticky ? 47 : 46, minWidth: 0, display: 'grid' }}
            data-figma-component="Grouping Row"
            data-figma-variant={`Type=${type}`}
        >
            {sticky ? (
                <Grid style={{ width: 480, height: 47 }} data-figma-component-part=".k-table-group-row" data-fk-grid-context="isolated">
                    <GridContainer>
                        <GridStickyContainer position="bottom">
                            <GridTable>
                                <ColumnGroup columns={1} />
                                <TableTbody>
                                    <TableRow className="k-table-group-row k-grouping-row" data-figma-name="Grouping Row">
                                        <TableTd role="gridcell" aria-expanded="false">
                                            <div className="k-grouping-row-content" data-figma-name="Grouping Row Content">
                                                <Icon icon="chevron-right" data-figma-instance="_Base Grouping Row" />
                                                <span className="k-grouping-row-text">0</span>
                                            </div>
                                        </TableTd>
                                    </TableRow>
                                </TableTbody>
                            </GridTable>
                        </GridStickyContainer>
                    </GridContainer>
                </Grid>
            ) : (
                <Grid style={{ width: 480 }} data-figma-component-part=".k-table-group-row" data-fk-grid-context="isolated">
                    <GridContainer>
                        <GridContent>
                            <GridTable>
                                <ColumnGroup columns={1} />
                                <TableTbody>
                                    <TableRow className="k-table-group-row k-grouping-row" data-figma-name="Grouping Row">
                                        <TableTd role="gridcell" aria-expanded="false">
                                            <div className="k-grouping-row-content" data-figma-name="Grouping Row Content">
                                                <Icon icon="chevron-right" data-figma-instance="_Base Grouping Row" />
                                                <span className="k-grouping-row-text">GroupTile</span>
                                            </div>
                                        </TableTd>
                                    </TableRow>
                                </TableTbody>
                            </GridTable>
                        </GridContent>
                    </GridContainer>
                </Grid>
            )}
        </div>
    );
}

export function StandaloneGridToolbar() {
    return (
        <div style={{ width: 600, height: 55, minWidth: 0 }} data-figma-component="Grid Toolbar">
            <Grid style={{ width: 600 }} data-figma-component-part=".k-grid-toolbar" data-fk-grid-context="isolated">
                <GridToolbar data-figma-name="Grid Toolbar" role="toolbar" aria-label="Grid toolbar">
                    <Button themeColor="primary">Add New</Button>
                </GridToolbar>
            </Grid>
        </div>
    );
}

export function StandaloneGroupingToolbar() {
    return (
        <div style={{ width: 307, height: 51, minWidth: 0 }} data-figma-component="Grouping Toolbar">
            <Grid style={{ width: 307 }} data-figma-component-part=".k-grouping-header" data-fk-grid-context="isolated">
                <GridGroupingHeader data-figma-name="Grouping Toolbar" role="toolbar" aria-label="Grouping">
                    <ChipList role="none">
                        <Chip icon="sort-asc-small" text="Units In Stock" role="button" actions={<><HiddenMoreAction /><ChipAction type="remove" /></>} />
                        <Chip icon="sort-asc-small" text="Units Price" role="button" actions={<><HiddenMoreAction /><ChipAction type="remove" /></>} />
                    </ChipList>
                </GridGroupingHeader>
            </Grid>
        </div>
    );
}

export function StandaloneControlButtons() {
    return (
        <div style={{ width: 145, height: 38, minWidth: 0 }} data-figma-component="Control Buttons">
            <CommandButtons />
        </div>
    );
}

export function StandaloneGridPager() {
    return (
        <div style={{ width: 600, height: 59, minWidth: 0 }} data-figma-component="Grid Pager">
            <Grid style={{ width: 600 }} data-figma-component-part=".k-grid-pager" data-fk-grid-context="isolated">
                <GridPager data-figma-name="Grid Pager" itemsPerPage={3} maxPages={3} info="1 - 3 of 10 Items" refresh={false} />
            </Grid>
        </div>
    );
}

export function StandaloneHeaderRow() {
    return (
        <div style={{ width: 480, height: 47, minWidth: 0 }} data-figma-component="Header Row">
            <Grid style={{ width: 480 }} data-figma-component-part=".k-grid-header" data-fk-grid-context="isolated">
                <GridHeader>
                    <div className="k-grid-header-wrap">
                        <GridHeaderTable>
                            <ColumnGroup columns={3} />
                            <TableThead>
                                <TableRow data-figma-name="Header Row">
                                    {[ 0, 1, 2 ].map((index) => (
                                        <GridHeaderCell
                                            key={index}
                                            columnTitle="Header Cell"
                                            data-figma-instance="Header Cell"
                                            data-figma-instance-variant="Type=Default, State=Normal"
                                        />
                                    ))}
                                </TableRow>
                            </TableThead>
                        </GridHeaderTable>
                    </div>
                </GridHeader>
            </Grid>
        </div>
    );
}

export function StandaloneFilterRow() {
    return (
        <div style={{ width: 488, height: 47, minWidth: 0 }} data-figma-component="Filter Row">
            <Grid style={{ width: 488 }} data-figma-component-part=".k-grid-header" data-fk-grid-context="isolated">
                <GridHeader>
                    <div className="k-grid-header-wrap">
                        <GridHeaderTable>
                            <colgroup><col style={{ width: 160 }} /><col /><col /></colgroup>
                            <TableThead>
                                <TableRow className="k-filter-row" data-figma-name="Filter Row">
                                    <TableTd />
                                    <TableTd><FilterCell type="Text" ariaLabel="Text filter" /></TableTd>
                                    <TableTd><FilterCell type="Date" ariaLabel="Date filter" /></TableTd>
                                </TableRow>
                            </TableThead>
                        </GridHeaderTable>
                    </div>
                </GridHeader>
            </Grid>
        </div>
    );
}

export function StandaloneNoRecordRow() {
    return (
        <div style={{ width: 480, height: 47, minWidth: 0 }} data-figma-component="No Record Row">
            <Grid style={{ width: 480 }} data-figma-component-part=".k-grid-norecords" data-fk-grid-context="isolated">
                <GridContainer>
                    <GridContent>
                        <GridTable role="none">
                            <ColumnGroup columns={1} />
                            <TableTbody role="rowgroup"><NoRecordsRow columns={1} rowIndex={1} /></TableTbody>
                        </GridTable>
                    </GridContent>
                </GridContainer>
            </Grid>
        </div>
    );
}

export function BaseGridToolbar() {
    return (
        <div style={{ width: 840, height: 58, minWidth: 0, display: 'flex', alignItems: 'center' }} data-figma-component="_Base Grid Toolbar">
            <GridToolbar role="toolbar" aria-label="Grid toolbar" data-figma-name="Grid Toolbar">
                <HiddenAlternative name="DropDown List">
                    <span>Locale:</span>
                    <DropdownList value="English" aria-label="Locale" />
                </HiddenAlternative>
                <HiddenAlternative>
                    <Textbox value="Search" prefix={<Icon icon="search" />} aria-label="Search" />
                </HiddenAlternative>
                <Button icon="plus" themeColor="primary">Add New</Button>
                <Button icon="file-export" themeColor="primary">Export</Button>
            </GridToolbar>
        </div>
    );
}

export function BaseGroupingToolbar() {
    return (
        <div style={{ width: 840, height: 50, minWidth: 0, display: 'flex', alignItems: 'center' }} data-figma-component="_Base Grouping Toolbar">
            <GridGroupingHeader role="toolbar" aria-label="Grouping" data-figma-name="Grouping Toolbar">
                <ChipList role="none">
                    <Chip icon="sort-asc-small" text="Units In Stock" role="button" actions={<><HiddenMoreAction /><ChipAction type="remove" /></>} />
                    <Chip icon="sort-asc-small" text="Units Price" role="button" actions={<><HiddenMoreAction /><ChipAction type="remove" /></>} />
                </ChipList>
            </GridGroupingHeader>
        </div>
    );
}

export function BaseGroupingRow() {
    return (
        <div style={{ width: 840, height: 40 }} data-figma-component="_Base Grouping Row">
            <GridTable style={{ width: 840 }}>
                <ColumnGroup columns={1} />
                <TableTbody>
                    <TableGroupRow className="k-grouping-row" data-figma-name="Grouping Row">
                        <TableTd>
                            <div className="k-grouping-row-content" data-figma-name="Grouping Row Content">
                                <Icon icon="chevron-right" data-figma-name="Grouping Row Icon" data-figma-instance="Grouping Row Icon" data-figma-instance-variant="State=Collapsed" />
                                <span className="k-grouping-row-text">0</span>
                            </div>
                        </TableTd>
                    </TableGroupRow>
                </TableTbody>
            </GridTable>
        </div>
    );
}

export function BaseColumnMenu() {
    return (
        <div style={{ width: 160, height: 46 }} data-figma-component="_Base Column Menu">
            <Grid>
                <GridHeader>
                    <div className="k-grid-header-wrap">
                        <GridHeaderTable style={{ width: 160 }}>
                            <colgroup><col style={{ width: 160 }} /></colgroup>
                            <TableThead>
                                <TableRow>
                                    <GridHeaderCell columnTitle="Product Id" sortable sortOrder={1} menu="column" />
                                </TableRow>
                            </TableThead>
                        </GridHeaderTable>
                    </div>
                </GridHeader>
            </Grid>
        </div>
    );
}

export function BaseGridHeaderCell() {
    return (
        <div style={{ width: 144, height: 46 }} data-figma-component="_Base Grid Header Cell">
            <Grid>
                <GridHeader>
                    <div className="k-grid-header-wrap">
                        <GridHeaderTable style={{ width: 144 }}>
                            <colgroup><col style={{ width: 144 }} /></colgroup>
                            <TableThead>
                                <TableRow>
                                    <GridHeaderCell columnTitle="Text" sortable sortOrder={1}>
                                        <HiddenAlternative>
                                            <Checkbox aria-label="Select all rows" />
                                        </HiddenAlternative>
                                    </GridHeaderCell>
                                </TableRow>
                            </TableThead>
                        </GridHeaderTable>
                    </div>
                </GridHeader>
            </Grid>
        </div>
    );
}

export function BaseGroupingFooter() {
    return (
        <div style={{ width: 160, height: 36 }} data-figma-component="_Base Grouping Footer">
            <GridFooter>
                <GridFooterTable style={{ width: 160 }}>
                    <TableTfoot><TableRow><TableTd>Aggregate: 45.88</TableTd></TableRow></TableTfoot>
                </GridFooterTable>
            </GridFooter>
        </div>
    );
}

export function BaseFilterCell() {
    return (
        <div style={{ width: 160, height: 46 }} data-figma-component="_Base Filter Cell">
            <GridTable style={{ width: 160 }}>
                <ColumnGroup columns={1} />
                <TableTbody><TableRow><TableTd><FilterCell type="Text" /></TableTd></TableRow></TableTbody>
            </GridTable>
        </div>
    );
}

export function BaseGridCell({ size }: { size: 'Medium' | 'Small' }) {
    const height = size === 'Medium' ? 46 : 36;
    return (
        <div style={{ width: 160, height }} data-figma-component="_Base Grid Cell" data-figma-variant={`Size=${size}`}>
            <GridTable style={{ width: 160 }}>
                <ColumnGroup columns={1} />
                <TableTbody>
                    <TableRow>
                        <TableTd><span data-figma-name="_Base Placeholder">Grid Cell</span></TableTd>
                    </TableRow>
                </TableTbody>
            </GridTable>
        </div>
    );
}
