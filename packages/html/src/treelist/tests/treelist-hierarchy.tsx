import { TreeListNormal } from "..";
import { GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { TableTbody, TableRow, TableTd } from "../../table";

export default () => (
    <div id="test-area" className="k-d-grid k-grid-cols-2 k-gap-6">
        <section>
            <h4>Blank toggle icons</h4>
            <TreeListNormal
                ariaRowCount={7}
                gridContent={(
                    <GridContent>
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "220px" }} />
                                <col />
                                <col style={{ width: "90px" }} />
                            </colgroup>
                            <TableTbody role="rowgroup">
                    <TableRow role="row" aria-rowindex={2} aria-expanded="true">
                        <TableTd role="gridcell" aria-colindex={1} aria-expanded="true">
                            <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                            Daryl
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>CEO</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2012</TableTd>
                    </TableRow>
                    <TableRow role="row" alt aria-rowindex={3} aria-expanded="true">
                        <TableTd role="gridcell" aria-colindex={1} aria-expanded="true">
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                            Guy
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>Chief Technical Officer</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2013</TableTd>
                    </TableRow>
                    <TableRow role="row" aria-rowindex={4} aria-expanded="true">
                        <TableTd role="gridcell" aria-colindex={1} aria-expanded="true">
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                            Buffy
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>VP, Engineering</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2014</TableTd>
                    </TableRow>
                    <TableRow role="row" alt aria-rowindex={5}>
                        <TableTd role="gridcell" aria-colindex={1}>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            Hyacinth
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>Team Lead</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2015</TableTd>
                    </TableRow>
                    <TableRow role="row" aria-rowindex={6}>
                        <TableTd role="gridcell" aria-colindex={1}>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            Jenna
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>Team Lead</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2016</TableTd>
                    </TableRow>
                    <TableRow role="row" alt aria-rowindex={7}>
                        <TableTd role="gridcell" aria-colindex={1}>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            <Icon className="k-treelist-toggle" icon="none"></Icon>
                            Ursula
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>VP, Sales</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2017</TableTd>
                    </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </section>
        <section>
            <h4>--kendo-treelist-level CSS variable</h4>
            <TreeListNormal
                ariaRowCount={7}
                gridContent={(
                    <GridContent>
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "220px" }} />
                                <col />
                                <col style={{ width: "90px" }} />
                            </colgroup>
                            <TableTbody role="rowgroup">
                    <TableRow role="row" aria-rowindex={2} aria-expanded="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                        <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1} aria-expanded="true">
                            <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                            Daryl
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>CEO</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2012</TableTd>
                    </TableRow>
                    <TableRow role="row" alt aria-rowindex={3} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                        <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1} aria-expanded="true">
                            <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                            Guy
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>Chief Technical Officer</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2013</TableTd>
                    </TableRow>
                    <TableRow role="row" aria-rowindex={4} aria-expanded="true" aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                        <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1} aria-expanded="true">
                            <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                            Buffy
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>VP, Engineering</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2014</TableTd>
                    </TableRow>
                    <TableRow role="row" alt aria-rowindex={5} aria-level={4} style={{ "--kendo-treelist-level": 4 } as React.CSSProperties}>
                        <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                            Hyacinth
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>Team Lead</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2015</TableTd>
                    </TableRow>
                    <TableRow role="row" aria-rowindex={6} aria-level={4} style={{ "--kendo-treelist-level": 4 } as React.CSSProperties}>
                        <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                            Jenna
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>Team Lead</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2016</TableTd>
                    </TableRow>
                    <TableRow role="row" alt aria-rowindex={7} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                        <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                            Ursula
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>VP, Sales</TableTd>
                        <TableTd role="gridcell" aria-colindex={3}>2017</TableTd>
                    </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </section>
    </div>
);
