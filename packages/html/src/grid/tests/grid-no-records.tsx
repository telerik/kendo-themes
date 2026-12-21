import { Grid, GridWithLockedColumns, GridToolbar, GridPager, GridGroupingHeader, GridHeader, GridHeaderTable, GridHeaderCell, GridContainer } from '../../grid';
import { Button } from '../../button';
import { DropdownList } from '../../dropdownlist';
import { Icon } from '../../icon';
import { NumericTextbox } from '../../numerictextbox';
import { Searchbox } from '../../searchbox';
import { TableThead, TableRow, TableTd } from '../../table';
import { Textbox } from '../../textbox';
import { ToolbarSeparator } from '../../toolbar';

const NoRecords = () => (
    <GridContainer>
        <div className="k-grid-norecords-template">
            <div className="k-grid-norecords">
                <Icon icon="data-slash" size="xxxlarge" />
                No records to display
            </div>
        </div>
    </GridContainer>
);

const Toolbar = () => (
    <GridToolbar>
        <Button icon="plus" aria-label="Add"></Button>
        <Button icon="upload" disabled aria-label="Export"></Button>
        <ToolbarSeparator />
        <Button icon="pencil" disabled aria-label="Edit"></Button>
        <Button icon="trash" disabled aria-label="Delete"></Button>
        <ToolbarSeparator />
        <Button icon="arrows-swap" aria-label="Sort"></Button>
        <Button icon="filter" aria-label="Filter"></Button>
        <Button icon="group" aria-label="Group"></Button>
        <Button icon="columns" aria-label="Manage columns"></Button>
        <span className="k-spacer"></span>
        <Searchbox className="k-grid-search" placeholder="Search" />
    </GridToolbar>
);

const EmptyPager = () => (
    <GridPager type="input" currentPage={0} maxPages={0} itemsPerPage={10} refresh={false} info="0 of 0 Items" />
);

const FilterCell = ({ children }: { children: React.ReactNode }) => (
    <TableTd>
        <div className="k-filtercell">
            <div className="k-filtercell-wrapper">
                {children}
                <div className="k-filtercell-operator">
                    <DropdownList className="k-dropdown-operator" arrowIconName="filter" />
                    {' '}
                    <Button icon="filter-clear" disabled></Button>
                </div>
            </div>
        </div>
    </TableTd>
);

const Header = ({ filterRow }: { filterRow?: boolean }) => (
    <GridHeader>
        <div className="k-grid-header-wrap">
            <GridHeaderTable>
                <colgroup>
                    <col />
                    <col />
                    <col />
                    <col />
                </colgroup>
                <TableThead>
                    <TableRow>
                        <GridHeaderCell scope="col" columnTitle="Header Cell"></GridHeaderCell>
                        <GridHeaderCell scope="col" columnTitle="Header Cell"></GridHeaderCell>
                        <GridHeaderCell scope="col" columnTitle="Header Cell"></GridHeaderCell>
                        <GridHeaderCell scope="col" columnTitle="Header Cell"></GridHeaderCell>
                    </TableRow>
                    {filterRow && (
                        <TableRow className="k-filter-row">
                            <FilterCell><Textbox placeholder="Input" disabled /></FilterCell>
                            <FilterCell><Textbox placeholder="Input" disabled /></FilterCell>
                            <FilterCell><DropdownList value="All" disabled /></FilterCell>
                            <FilterCell><NumericTextbox placeholder="Text" disabled /></FilterCell>
                        </TableRow>
                    )}
                </TableThead>
            </GridHeaderTable>
        </div>
    </GridHeader>
);

export default () =>(
    <>
        <div id="test-area">
            <h4>No records - toolbar editing tools</h4>
            <Grid _renderAriaRoot={false} toolbar={<Toolbar />} pager={<EmptyPager />}>
                <Header />
                <NoRecords />
            </Grid>
            <h4>No records - filter row</h4>
            <Grid _renderAriaRoot={false} toolbar={<Toolbar />} pager={<EmptyPager />}>
                <Header filterRow />
                <NoRecords />
            </Grid>
            <h4>Grouping header</h4>
            <Grid _renderAriaRoot={false} groupingHeader={<GridGroupingHeader dropHint="Drag a column header and drop it here to group by that column" />}>
                <Header />
                <NoRecords />
            </Grid>
            <h4>Tall grid</h4>
            <Grid _renderAriaRoot={false} style={{ height: "500px" }}>
                <Header />
                <NoRecords />
            </Grid>
            <h4>Locked columns</h4>
            <GridWithLockedColumns _renderAriaRoot={false} style={{ width: "1000px", height: "250px" }}>
                <GridHeader>
                    <div className="k-grid-header-locked" style={{ width: "250px" }}>
                        <GridHeaderTable>
                            <colgroup>
                                <col style={{ width: "250px" }} />
                            </colgroup>
                            <TableThead>
                                <TableRow>
                                    <GridHeaderCell scope="col" columnTitle="OrderID"></GridHeaderCell>
                                </TableRow>
                            </TableThead>
                        </GridHeaderTable>
                    </div>
                    <div className="k-grid-header-wrap k-auto-scrollable" style={{ width: "750px" }}>
                        <GridHeaderTable style={{ width: "755px" }}>
                            <colgroup>
                                <col style={{ width: "500px" }} />
                                <col style={{ width: "255px" }} />
                            </colgroup>
                            <TableThead>
                                <TableRow>
                                    <GridHeaderCell scope="col" columnTitle="Ship Name"></GridHeaderCell>
                                    <GridHeaderCell scope="col" columnTitle="Freight"></GridHeaderCell>
                                </TableRow>
                            </TableThead>
                        </GridHeaderTable>
                    </div>
                </GridHeader>
                <GridContainer>
                    <div className="k-grid-norecords-template">
                        <div className="k-grid-norecords">
                            <Icon icon="data-slash" size="xxxlarge" />
                            No records to display
                        </div>
                    </div>
                </GridContainer>
            </GridWithLockedColumns>
        </div>
    </>
);
