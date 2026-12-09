import { Grid, GridHeader, GridContainer, GridContent, GridHeaderTable, GridHeaderCell, GridTable, GridDataRow, GridFilterRow, GridFilterCell } from '../../grid';
import { TableTd, TableThead, TableRow, TableTbody } from '../../table';
import { Button } from '../../button';
import { DropdownList } from '../../dropdownlist';
import { Textbox } from '../../textbox';

/**
 * The KendoReact Grid "Getting Started" demo: four text columns, a filter row, no pager.
 * Shared fixture for the rendering comparison and the behavior scenarios (RFC-0001 §8).
 */
export const GridGettingStarted = ({ contentClassName, ...other }: any) => (
    <Grid _renderAriaRoot
        children={(
            <>
                <GridHeader>
                    <div className="k-grid-header-wrap">
                        <GridHeaderTable role="none">
                            <colgroup>
                                <col />
                                <col />
                                <col />
                                <col />
                            </colgroup>
                            <TableThead role="rowgroup">
                                <TableRow role="row">
                                    <GridHeaderCell rowspan={1} colspan={1} columnTitle="Employee" role="columnheader"></GridHeaderCell>
                                    <GridHeaderCell rowspan={1} colspan={1} columnTitle="Role" role="columnheader"></GridHeaderCell>
                                    <GridHeaderCell rowspan={1} colspan={1} columnTitle="Department" role="columnheader"></GridHeaderCell>
                                    <GridHeaderCell rowspan={1} colspan={1} columnTitle="Office" role="columnheader"></GridHeaderCell>
                                </TableRow>
                                <GridFilterRow role="row">
                                    <TableTd role="gridcell" aria-label="Employee filter">
                                        <GridFilterCell>
                                            <Textbox aria-label="Employee filter" />
                                            <div className="k-filtercell-operator">
                                                <DropdownList className="k-dropdown-operator" arrowIconName="filter" aria-label="Employee filter operator" />
                                                {' '}
                                                <Button disabled icon="filter-clear" aria-label="Clear Employee filter"></Button>
                                            </div>
                                        </GridFilterCell>
                                    </TableTd>
                                    <TableTd role="gridcell" aria-label="Role filter">
                                        <GridFilterCell>
                                            <Textbox aria-label="Role filter" />
                                            <div className="k-filtercell-operator">
                                                <DropdownList className="k-dropdown-operator" arrowIconName="filter" aria-label="Role filter operator" />
                                                {' '}
                                                <Button disabled icon="filter-clear" aria-label="Clear Role filter"></Button>
                                            </div>
                                        </GridFilterCell>
                                    </TableTd>
                                    <TableTd role="gridcell" aria-label="Department filter">
                                        <GridFilterCell>
                                            <Textbox aria-label="Department filter" />
                                            <div className="k-filtercell-operator">
                                                <DropdownList className="k-dropdown-operator" arrowIconName="filter" aria-label="Department filter operator" />
                                                {' '}
                                                <Button disabled icon="filter-clear" aria-label="Clear Department filter"></Button>
                                            </div>
                                        </GridFilterCell>
                                    </TableTd>
                                    <TableTd role="gridcell" aria-label="Office filter">
                                        <GridFilterCell>
                                            <Textbox aria-label="Office filter" />
                                            <div className="k-filtercell-operator">
                                                <DropdownList className="k-dropdown-operator" arrowIconName="filter" aria-label="Office filter operator" />
                                                {' '}
                                                <Button disabled icon="filter-clear" aria-label="Clear Office filter"></Button>
                                            </div>
                                        </GridFilterCell>
                                    </TableTd>
                                </GridFilterRow>
                            </TableThead>
                        </GridHeaderTable>
                    </div>
                </GridHeader>
                <GridContainer>
                    <GridContent className={contentClassName}>
                        <GridTable role="none">
                            <colgroup>
                                <col />
                                <col />
                                <col />
                                <col />
                            </colgroup>
                            <TableTbody role="rowgroup">
                                <GridDataRow role="row">
                                    <TableTd role="gridcell">Avery Chen</TableTd>
                                    <TableTd role="gridcell">Product Designer</TableTd>
                                    <TableTd role="gridcell">Product</TableTd>
                                    <TableTd role="gridcell">Boston</TableTd>
                                </GridDataRow>
                                <GridDataRow role="row" alt>
                                    <TableTd role="gridcell">Samira Patel</TableTd>
                                    <TableTd role="gridcell">Frontend Developer</TableTd>
                                    <TableTd role="gridcell">Engineering</TableTd>
                                    <TableTd role="gridcell">Toronto</TableTd>
                                </GridDataRow>
                                <GridDataRow role="row">
                                    <TableTd role="gridcell">Jordan Kim</TableTd>
                                    <TableTd role="gridcell">Customer Success Manager</TableTd>
                                    <TableTd role="gridcell">Customer Success</TableTd>
                                    <TableTd role="gridcell">Austin</TableTd>
                                </GridDataRow>
                                <GridDataRow role="row" alt>
                                    <TableTd role="gridcell">Morgan Rivera</TableTd>
                                    <TableTd role="gridcell">Account Executive</TableTd>
                                    <TableTd role="gridcell">Sales</TableTd>
                                    <TableTd role="gridcell">Denver</TableTd>
                                </GridDataRow>
                                <GridDataRow role="row">
                                    <TableTd role="gridcell">Taylor Brooks</TableTd>
                                    <TableTd role="gridcell">Content Strategist</TableTd>
                                    <TableTd role="gridcell">Marketing</TableTd>
                                    <TableTd role="gridcell">Seattle</TableTd>
                                </GridDataRow>
                                <GridDataRow role="row" alt>
                                    <TableTd role="gridcell">Casey Nguyen</TableTd>
                                    <TableTd role="gridcell">Software Engineer</TableTd>
                                    <TableTd role="gridcell">Engineering</TableTd>
                                    <TableTd role="gridcell">Boston</TableTd>
                                </GridDataRow>
                                <GridDataRow role="row">
                                    <TableTd role="gridcell">Riley Morgan</TableTd>
                                    <TableTd role="gridcell">People Operations Partner</TableTd>
                                    <TableTd role="gridcell">Human Resources</TableTd>
                                    <TableTd role="gridcell">Toronto</TableTd>
                                </GridDataRow>
                                <GridDataRow role="row" alt>
                                    <TableTd role="gridcell">Drew Williams</TableTd>
                                    <TableTd role="gridcell">Financial Analyst</TableTd>
                                    <TableTd role="gridcell">Finance</TableTd>
                                    <TableTd role="gridcell">Chicago</TableTd>
                                </GridDataRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                </GridContainer>
            </>
        )}
        {...other}
    ></Grid>
);
