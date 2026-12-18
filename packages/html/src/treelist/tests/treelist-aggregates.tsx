import { Icon } from '../../icon';
import { GridContent, GridTable } from '../../grid';
import { TableTbody, TableRow, TableTd } from '../../table';
import { TreeListAggregates } from '..';

export default () =>(
    <>
        <div id="test-area" className="k-d-grid">

            <section>
                <TreeListAggregates />
            </section>

            <section>
                <span>jQuery</span>
                <TreeListAggregates _renderAriaRoot={false} className="k-grid-display-block" style={{ height: "200px" }}
                    gridContent={
                        <>
                            <GridContent className="k-auto-scrollable" style={{ height: "140px" }}>
                                <GridTable>
                                    <colgroup>
                                        <col />
                                        <col />
                                        <col />
                                    </colgroup>
                                    <TableTbody>
                                        <TableRow aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd className="k-treelist-hierarchy-cell" style={{ whiteSpace: "nowrap" }}>
                                                <Icon className="k-treelist-toggle" icon="chevron-down" />
                                                Daryl Sweeney
                                            </TableTd>
                                            <TableTd>CEO</TableTd>
                                            <TableTd>February 7, 2012</TableTd>
                                        </TableRow>
                                        <TableRow className="k-footer-template" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd className="k-focus k-treelist-hierarchy-cell">
99 employee(s)
                                            </TableTd>
                                            <TableTd></TableTd>
                                            <TableTd>Last employee hired on August 17, 2015</TableTd>
                                        </TableRow>
                                    </TableTbody>
                                </GridTable>
                            </GridContent>
                        </>
                    }
                />
            </section>

            <section>
                <span>Angular</span>
                <TreeListAggregates style={{ height: "200px" }}
                    gridContent={
                        <>
                            <GridContent>
                                <GridTable>
                                    <div className="k-grid-table-wrap">
                                        <GridTable>
                                            <colgroup>
                                                <col />
                                                <col />
                                                <col />
                                            </colgroup>
                                            <TableTbody>
                                                <TableRow aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                                    <TableTd className="k-treelist-hierarchy-cell">
                                                        <Icon className="k-treelist-toggle" icon="chevron-down" />
                                                        Daryl Sweeney
                                                    </TableTd>
                                                    <TableTd>CEO</TableTd>
                                                    <TableTd>February 7, 2012</TableTd>
                                                </TableRow>
                                                <TableRow className="k-footer" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                                    <TableTd className="k-focus k-treelist-hierarchy-cell">
43 employee(s)
                                                    </TableTd>
                                                    <TableTd></TableTd>
                                                    <TableTd>
                                                        Last employee hired on 10/21/2019
                                                    </TableTd>
                                                </TableRow>
                                            </TableTbody>
                                        </GridTable>
                                    </div>
                                </GridTable>
                            </GridContent>
                        </>
                    }
                />
            </section>
        </div>
    </>
);
