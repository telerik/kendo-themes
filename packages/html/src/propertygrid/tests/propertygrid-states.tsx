import { PropertyGridNormal } from "..";
import { GridContent, GridTable } from "../../grid";
import { TableTbody, TableRow, TableTd } from "../../table";

export default () => (
    <div id="test-area" className="k-d-grid">
        <PropertyGridNormal
            ariaRowCount={4}
            content={(
                <GridContent className="k-auto-scrollable">
                    <GridTable role="none">
                        <colgroup>
                            <col style={{ width: "200px" }} />
                            <col style={{ width: "250px" }} />
                        </colgroup>
                        <TableTbody role="rowgroup">
                            <TableRow role="row" aria-rowindex={1} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                    Default
                                </TableTd>
                                <TableTd role="gridcell" aria-colindex={2}><b>medium</b></TableTd>
                            </TableRow>
                            <TableRow role="row" alt selected aria-selected="true" aria-rowindex={2} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                    Selected row
                                </TableTd>
                                <TableTd role="gridcell" aria-colindex={2}><b>base</b></TableTd>
                            </TableRow>
                            <TableRow role="row" aria-rowindex={3} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                    Focused cell
                                </TableTd>
                                <TableTd role="gridcell" aria-colindex={2} focus tabIndex={0}><b>solid</b></TableTd>
                            </TableRow>
                            <TableRow role="row" alt aria-rowindex={4} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                    Modified cell
                                </TableTd>
                                <TableTd role="gridcell" aria-colindex={2} className="k-dirty-cell">
                                    <span className="k-dirty" role="img" aria-label="Modified"></span>
                                    <b>large</b>
                                </TableTd>
                            </TableRow>
                        </TableTbody>
                    </GridTable>
                </GridContent>
            )}
        />
    </div>
);
