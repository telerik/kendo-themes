import { Button } from '../../button';
import { Grid, GridNormal, GridHeader, GridHeaderCell, GridHeaderTable, GridContainer, GridContent, GridTable, GridToolbar } from '../../grid';
import { TableThead, TableTbody, TableRow, TableTd } from '../../table';
import { Textbox } from '../../textbox';

const HeaderRow = () => (
    <TableRow>
        <GridHeaderCell focus columnTitle="Name" />
        <GridHeaderCell columnTitle="City" />
        <GridHeaderCell focus columnTitle="Country" />
    </TableRow>
);

const Body = ({ focus = false }: { focus?: boolean }) => (
    <TableTbody>
        <TableRow className="k-master-row">
            <TableTd focus={focus}>Maria Anders</TableTd>
            <TableTd>Berlin</TableTd>
            <TableTd focus={focus}>Germany</TableTd>
        </TableRow>
        <TableRow className="k-master-row" alt>
            <TableTd>Ana Trujillo</TableTd>
            <TableTd>México</TableTd>
            <TableTd>Mexico</TableTd>
        </TableRow>
        <TableRow className="k-master-row">
            <TableTd>Thomas Hardy</TableTd>
            <TableTd>London</TableTd>
            <TableTd>UK</TableTd>
        </TableRow>
    </TableTbody>
);

const NonScrollable = ({ dir, angular = false, multicolumn = false, filter = false }: { dir?: 'rtl'; angular?: boolean; multicolumn?: boolean; filter?: boolean }) => (
    <Grid _renderAriaRoot dir={dir}>
        <GridTable>
            <TableThead className={angular ? 'k-grid-header' : undefined}>
                {multicolumn && <TableRow><GridHeaderCell colspan={3} columnTitle="Contact details" /></TableRow>}
                <HeaderRow />
                {filter && (
                    <TableRow className="k-filter-row">
                        {['Name', 'City', 'Country'].map(column => (
                            <TableTd key={column}>
                                <div className="k-filtercell"><div className="k-filtercell-wrapper"><Textbox placeholder={column} /></div></div>
                            </TableTd>
                        ))}
                    </TableRow>
                )}
            </TableThead>
            <Body />
        </GridTable>
    </Grid>
);

const Headerless = ({ dir, scrollable = false, toolbar = false }: { dir?: 'rtl'; scrollable?: boolean; toolbar?: boolean }) => (
    <Grid _renderAriaRoot dir={dir} toolbar={toolbar ? <GridToolbar><Button icon="plus">Add new</Button></GridToolbar> : undefined}>
        {scrollable ? (
            <GridContainer>
                <GridContent>
                    <GridTable><Body focus /></GridTable>
                </GridContent>
            </GridContainer>
        ) : (
            <GridTable><Body focus /></GridTable>
        )}
    </Grid>
);

const HeaderlessLocked = ({ dir }: { dir?: 'rtl' }) => (
    <Grid _renderAriaRoot dir={dir} className="k-grid-lockedcolumns">
        <GridContainer>
            <div className="k-grid-content-locked" style={{ width: '33%' }}>
                <GridTable>
                    <TableTbody>
                        <TableRow className="k-master-row"><TableTd focus>Maria Anders</TableTd></TableRow>
                        <TableRow className="k-master-row" alt><TableTd>Ana Trujillo</TableTd></TableRow>
                        <TableRow className="k-master-row"><TableTd>Tom Hardy</TableTd></TableRow>
                    </TableTbody>
                </GridTable>
            </div>
            <GridContent>
                <GridTable>
                    <TableTbody>
                        <TableRow className="k-master-row">
                            <TableTd focus>Berlin</TableTd>
                            <TableTd focus>Germany</TableTd>
                        </TableRow>
                        <TableRow className="k-master-row" alt><TableTd>México</TableTd><TableTd>Mexico</TableTd></TableRow>
                        <TableRow className="k-master-row"><TableTd>London</TableTd><TableTd>UK</TableTd></TableRow>
                    </TableTbody>
                </GridTable>
            </GridContent>
        </GridContainer>
    </Grid>
);

export default () => (
    <div id="test-area" className="k-d-grid k-grid-cols-2 k-gap-4">
        <span className="k-col-span-2">Header cell states</span>
        <GridNormal className="k-col-span-2" groupingHeader={false} pager={false}>
            <GridHeader>
                <div className="k-grid-header-wrap">
                    <GridHeaderTable>
                        <colgroup>
                            <col />
                            <col />
                            <col />
                            <col />
                            <col />
                        </colgroup>
                        <TableThead>
                            <TableRow>
                                <GridHeaderCell focus columnTitle="Name" />
                                <GridHeaderCell columnTitle="City" />
                                <GridHeaderCell hover columnTitle="Title" />
                                <GridHeaderCell active columnTitle="Company" />
                                <GridHeaderCell sortable sorted columnTitle="Country" />
                            </TableRow>
                        </TableThead>
                    </GridHeaderTable>
                </div>
            </GridHeader>
            <GridContainer>
                <GridContent>
                    <GridTable>
                        <colgroup>
                            <col />
                            <col />
                            <col />
                            <col />
                            <col />
                        </colgroup>
                        <TableTbody>
                            <TableRow className="k-master-row">
                                <TableTd>Maria Anders</TableTd>
                                <TableTd>Berlin</TableTd>
                                <TableTd>Sales Representative</TableTd>
                                <TableTd>Alfreds Futterkiste</TableTd>
                                <TableTd>Germany</TableTd>
                            </TableRow>
                            <TableRow className="k-master-row" alt>
                                <TableTd>Ana Trujillo</TableTd>
                                <TableTd>México</TableTd>
                                <TableTd>Owner</TableTd>
                                <TableTd>Ana Trujillo Emparedados</TableTd>
                                <TableTd>Mexico</TableTd>
                            </TableRow>
                        </TableTbody>
                    </GridTable>
                </GridContent>
            </GridContainer>
        </GridNormal>
        <span>Header with filter row</span>
        <span>Multicolumn header</span>
        <GridNormal groupingHeader={false} pager={false}>
            <GridHeader>
                <div className="k-grid-header-wrap">
                    <GridHeaderTable>
                        <colgroup>
                            <col style={{ width: "50%" }} />
                            <col style={{ width: "50%" }} />
                        </colgroup>
                        <TableThead>
                            <TableRow>
                                <GridHeaderCell focus columnTitle="Name" />
                                <GridHeaderCell columnTitle="Country" />
                            </TableRow>
                            <TableRow className="k-filter-row">
                                <TableTd>
                                    <div className="k-filtercell">
                                        <div className="k-filtercell-wrapper">
                                            <Textbox placeholder="Filter" />
                                        </div>
                                    </div>
                                </TableTd>
                                <TableTd>
                                    <div className="k-filtercell">
                                        <div className="k-filtercell-wrapper">
                                            <Textbox placeholder="Filter" />
                                        </div>
                                    </div>
                                </TableTd>
                            </TableRow>
                        </TableThead>
                    </GridHeaderTable>
                </div>
            </GridHeader>
            <GridContainer>
                <GridContent>
                    <GridTable>
                        <colgroup>
                            <col style={{ width: "50%" }} />
                            <col style={{ width: "50%" }} />
                        </colgroup>
                        <TableTbody>
                            <TableRow className="k-master-row">
                                <TableTd>Maria Anders</TableTd>
                                <TableTd>Germany</TableTd>
                            </TableRow>
                            <TableRow className="k-master-row" alt>
                                <TableTd>Ana Trujillo</TableTd>
                                <TableTd>Mexico</TableTd>
                            </TableRow>
                        </TableTbody>
                    </GridTable>
                </GridContent>
            </GridContainer>
        </GridNormal>
        <GridNormal groupingHeader={false} pager={false}>
            <GridHeader>
                <div className="k-grid-header-wrap">
                    <GridHeaderTable>
                        <colgroup>
                            <col style={{ width: "50%" }} />
                            <col style={{ width: "50%" }} />
                        </colgroup>
                        <TableThead>
                            <TableRow>
                                <GridHeaderCell colspan={2} columnTitle="Contact details" />
                            </TableRow>
                            <TableRow>
                                <GridHeaderCell focus columnTitle="Name" />
                                <GridHeaderCell columnTitle="Country" />
                            </TableRow>
                        </TableThead>
                    </GridHeaderTable>
                </div>
            </GridHeader>
            <GridContainer>
                <GridContent>
                    <GridTable>
                        <colgroup>
                            <col style={{ width: "50%" }} />
                            <col style={{ width: "50%" }} />
                        </colgroup>
                        <TableTbody>
                            <TableRow className="k-master-row">
                                <TableTd>Maria Anders</TableTd>
                                <TableTd>Germany</TableTd>
                            </TableRow>
                            <TableRow className="k-master-row" alt>
                                <TableTd>Ana Trujillo</TableTd>
                                <TableTd>Mexico</TableTd>
                            </TableRow>
                        </TableTbody>
                    </GridTable>
                </GridContent>
            </GridContainer>
        </GridNormal>
        <span>Scrollable header, RTL</span>
        <span>Non-scrollable header</span>
        <Grid _renderAriaRoot dir="rtl">
            <GridHeader>
                <div className="k-grid-header-wrap">
                    <GridHeaderTable>
                        <colgroup><col style={{ width: '42%' }} /><col style={{ width: '28%' }} /><col style={{ width: '30%' }} /></colgroup>
                        <TableThead><HeaderRow /></TableThead>
                    </GridHeaderTable>
                </div>
            </GridHeader>
            <GridContainer>
                <GridContent>
                    <GridTable>
                        <colgroup><col style={{ width: '42%' }} /><col style={{ width: '28%' }} /><col style={{ width: '30%' }} /></colgroup>
                        <Body />
                    </GridTable>
                </GridContent>
            </GridContainer>
        </Grid>
        <NonScrollable />
        <span>Non-scrollable header, RTL</span>
        <span>Non-scrollable Angular header</span>
        <NonScrollable dir="rtl" />
        <NonScrollable angular />
        <span>Non-scrollable Angular header, RTL</span>
        <span>Headerless with toolbar</span>
        <NonScrollable angular dir="rtl" />
        <Headerless toolbar />
        <span>Headerless, non-scrollable</span>
        <span>Headerless, non-scrollable RTL</span>
        <Headerless />
        <Headerless dir="rtl" />
        <span>Headerless, scrollable</span>
        <span>Headerless, scrollable RTL</span>
        <Headerless scrollable />
        <Headerless scrollable dir="rtl" />
        <span>Non-scrollable multicolumn header</span>
        <span>Non-scrollable multicolumn header, RTL</span>
        <NonScrollable multicolumn />
        <NonScrollable multicolumn dir="rtl" />
        <span>Headerless with locked column</span>
        <span>Headerless with locked column, RTL</span>
        <HeaderlessLocked />
        <HeaderlessLocked dir="rtl" />
        <span>Non-scrollable header with filters</span>
        <span>Non-scrollable header with filters, RTL</span>
        <NonScrollable filter />
        <NonScrollable filter dir="rtl" />
    </div>
);
