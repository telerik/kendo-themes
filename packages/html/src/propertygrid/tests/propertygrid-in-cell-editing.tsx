import { PropertyGridNormal } from "..";
import { GridContent, GridTable } from "../../grid";
import { TableTbody, TableRow, TableTd } from "../../table";
import { Textbox } from "../../textbox";
import { NumericTextbox } from "../../numerictextbox";
import { DatePicker } from "../../datepicker";

export default () => (
    <div id="test-area" className="k-d-grid k-grid-cols-2 k-gap-6">
        <div>
            <h4>Text Editing</h4>
            <PropertyGridNormal
                ariaRowCount={2}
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
                                        email
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>m.lee@example.com</b></TableTd>
                                </TableRow>
                                <TableRow role="row" alt aria-rowindex={2} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        channel
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>Email</b></TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </div>
        <div>
            <h4>Text Editing (editing)</h4>
            <PropertyGridNormal
                ariaRowCount={2}
                content={(
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "200px" }} />
                                <col style={{ width: "250px" }} />
                            </colgroup>
                            <TableTbody role="rowgroup">
                                <TableRow role="row" className="k-grid-edit-row" aria-rowindex={1} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1} id="pg-edit-1-name">
                                        email
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2} className="k-grid-edit-cell">
                                        <Textbox aria-labelledby="pg-edit-1-name" value="m.lee@example.com" />
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" alt aria-rowindex={2} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        channel
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>Email</b></TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </div>
        <div>
            <h4>Number Editing</h4>
            <PropertyGridNormal
                ariaRowCount={2}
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
                                        quantity
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>12</b></TableTd>
                                </TableRow>
                                <TableRow role="row" alt aria-rowindex={2} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        unit
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>Seats</b></TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </div>
        <div>
            <h4>Number Editing (editing)</h4>
            <PropertyGridNormal
                ariaRowCount={2}
                content={(
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "200px" }} />
                                <col style={{ width: "250px" }} />
                            </colgroup>
                            <TableTbody role="rowgroup">
                                <TableRow role="row" className="k-grid-edit-row" aria-rowindex={1} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1} id="pg-edit-2-name">
                                        quantity
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2} className="k-grid-edit-cell">
                                        <NumericTextbox aria-labelledby="pg-edit-2-name" value="12" showClearButton showSpinButton />
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" alt aria-rowindex={2} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        unit
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>Seats</b></TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </div>
        <div>
            <h4>Date Editing</h4>
            <PropertyGridNormal
                ariaRowCount={2}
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
                                        renewal
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>12/01/2026</b></TableTd>
                                </TableRow>
                                <TableRow role="row" alt aria-rowindex={2} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        plan
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>Business</b></TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </div>
        <div>
            <h4>Date Editing (editing)</h4>
            <PropertyGridNormal
                ariaRowCount={2}
                content={(
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "200px" }} />
                                <col style={{ width: "250px" }} />
                            </colgroup>
                            <TableTbody role="rowgroup">
                                <TableRow role="row" className="k-grid-edit-row" aria-rowindex={1} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1} id="pg-edit-3-name">
                                        renewal
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2} className="k-grid-edit-cell">
                                        <DatePicker aria-labelledby="pg-edit-3-name" value="12/01/2026" showClearButton />
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" alt aria-rowindex={2} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        plan
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>Business</b></TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </div>
    </div>
);
