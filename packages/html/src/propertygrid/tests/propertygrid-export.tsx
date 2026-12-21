import { PropertyGridNormal } from "..";
import { Button } from "../../button";
import { DropdownList } from "../../dropdownlist";
import { GridToolbar, GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { TableTbody, TableRow, TableTd } from "../../table";
import { Textbox } from "../../textbox";
import { ToolbarSeparator } from "../../toolbar";

export default () => (
    <div id="test-area" className="k-d-flex k-flex-col k-gap-6" style={{ maxWidth: "626px" }}>
        <div>
            <h4>Export / Excel</h4>
            <PropertyGridNormal
                ariaRowCount={8}
                content={(
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "240px" }} />
                                <col />
                            </colgroup>
                            <TableTbody role="rowgroup">
                                <TableRow role="row" aria-rowindex={1} aria-expanded="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Customer
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={2} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Contact
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={3} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Email
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>m.lee@example.com</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={4} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Phone
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>(415) 555-0182</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={5} aria-expanded="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Account
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={6} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Notifications
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={7} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Frequency
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>Daily digest</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={8} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Delivery Channel
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>Email</TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
                toolbar={(
                    <GridToolbar resizable role="toolbar" aria-label="PropertyGrid toolbar">
                        <Textbox prefix={<Icon icon="search" />} placeholder="Search..." aria-label="Search properties" />
                        <span className="k-spacer"></span>
                        <DropdownList value="Default Sort" aria-label="Sort order" />
                        <ToolbarSeparator />
                        <Button icon="categorize" aria-label="Categorize" aria-pressed="false" />
                        <Button icon="info-circle" aria-label="Info" aria-pressed="false" />
                        <ToolbarSeparator />
                        <Button icon="file-excel">Export to Excel</Button>
                    </GridToolbar>
                )}
            />
        </div>
        <div>
            <h4>Export / PDF</h4>
            <PropertyGridNormal
                ariaRowCount={8}
                content={(
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "240px" }} />
                                <col />
                            </colgroup>
                            <TableTbody role="rowgroup">
                                <TableRow role="row" aria-rowindex={1} aria-expanded="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Customer
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={2} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Contact
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={3} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Email
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>m.lee@example.com</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={4} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Phone
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>(415) 555-0182</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={5} aria-expanded="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Account
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={6} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Notifications
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={7} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Frequency
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>Daily digest</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={8} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Delivery Channel
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>Email</TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
                toolbar={(
                    <GridToolbar resizable role="toolbar" aria-label="PropertyGrid toolbar">
                        <Textbox prefix={<Icon icon="search" />} placeholder="Search..." aria-label="Search properties" />
                        <span className="k-spacer"></span>
                        <DropdownList value="Default Sort" aria-label="Sort order" />
                        <ToolbarSeparator />
                        <Button icon="categorize" aria-label="Categorize" aria-pressed="false" />
                        <Button icon="info-circle" aria-label="Info" aria-pressed="false" />
                        <ToolbarSeparator />
                        <Button icon="file-pdf">Export to PDF</Button>
                    </GridToolbar>
                )}
            />
        </div>
    </div>
);
