import { PropertyGridVerticalWithInfo, PropertyGridWithInfo } from "..";
import { GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { TableTbody, TableRow, TableTd } from "../../table";

export default () => (
    <div id="test-area" className="k-d-grid k-grid-cols-2 k-gap-6">
        <div>
            <h4>Details/Info box shown / No Selection</h4>
            <PropertyGridWithInfo />
        </div>
        <div>
            <h4>Details/Info box shown / Selected Row</h4>
            <PropertyGridWithInfo
                ariaRowCount={8}
                content={(
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "200px" }} />
                                <col style={{ width: "250px" }} />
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
                                <TableRow role="row" selected aria-selected="true" aria-rowindex={3} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Email
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>m.lee@example.com</b></TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={4} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Phone
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>(415) 555-0182</b></TableTd>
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
                                    <TableTd role="gridcell" aria-colindex={2}><b>Daily digest</b></TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={8} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                    <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                        Delivery Channel
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>Email</b></TableTd>
                                </TableRow>
                                <TableRow className="k-details-box k-bottom k-sticky k-footer-template" role="row">
                                    <TableTd colspan={2} role="gridcell">
                                        <span>{"Daily product updates are sent to m.lee@example.com."}</span>
                                    </TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </div>
        <div>
            <h4>Details/Info box shown / Vertical / No Selection</h4>
            <PropertyGridVerticalWithInfo />
        </div>
        <div>
            <h4>Details/Info box shown / Vertical / Selected Row</h4>
            <PropertyGridVerticalWithInfo
                content={(
                    <GridContent className="k-auto-scrollable">
                                            <GridTable role="none">
                                                <colgroup>
                                                    <col />
                                                </colgroup>
                                                <TableTbody role="rowgroup">
                                                    <TableRow role="row" aria-rowindex={1} aria-expanded="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                                        <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                            <div className="k-property-grid-cell">
                                                                <div className="k-property-grid-name">
                                                                    <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                                    Customer
                                                                </div>
                                                                <div className="k-property-grid-value">{"{Object}"}</div>
                                                            </div>
                                                        </TableTd>
                                                    </TableRow>
                                                    <TableRow role="row" aria-rowindex={2} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                                        <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                            <div className="k-property-grid-cell">
                                                                <div className="k-property-grid-name">
                                                                    <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                                    Contact
                                                                </div>
                                                                <div className="k-property-grid-value">{"{Object}"}</div>
                                                            </div>
                                                        </TableTd>
                                                    </TableRow>
                                                    <TableRow role="row" selected aria-selected="true" aria-rowindex={3} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                                        <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                            <div className="k-property-grid-cell">
                                                                <div className="k-property-grid-name">
                                                                    Email
                                                                </div>
                                                                <div className="k-property-grid-value"><b>m.lee@example.com</b></div>
                                                            </div>
                                                        </TableTd>
                                                    </TableRow>
                                                    <TableRow role="row" aria-rowindex={4} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                                        <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                            <div className="k-property-grid-cell">
                                                                <div className="k-property-grid-name">
                                                                    Phone
                                                                </div>
                                                                <div className="k-property-grid-value"><b>(415) 555-0182</b></div>
                                                            </div>
                                                        </TableTd>
                                                    </TableRow>
                                                    <TableRow role="row" aria-rowindex={5} aria-expanded="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                                        <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                            <div className="k-property-grid-cell">
                                                                <div className="k-property-grid-name">
                                                                    <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                                    Account
                                                                </div>
                                                                <div className="k-property-grid-value">{"{Object}"}</div>
                                                            </div>
                                                        </TableTd>
                                                    </TableRow>
                                                    <TableRow role="row" aria-rowindex={6} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                                        <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                            <div className="k-property-grid-cell">
                                                                <div className="k-property-grid-name">
                                                                    <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                                    Notifications
                                                                </div>
                                                                <div className="k-property-grid-value">{"{Object}"}</div>
                                                            </div>
                                                        </TableTd>
                                                    </TableRow>
                                                    <TableRow role="row" aria-rowindex={7} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                                        <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                            <div className="k-property-grid-cell">
                                                                <div className="k-property-grid-name">
                                                                    Frequency
                                                                </div>
                                                                <div className="k-property-grid-value"><b>Daily digest</b></div>
                                                            </div>
                                                        </TableTd>
                                                    </TableRow>
                                                    <TableRow role="row" aria-rowindex={8} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                                        <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                            <div className="k-property-grid-cell">
                                                                <div className="k-property-grid-name">
                                                                    Delivery Channel
                                                                </div>
                                                                <div className="k-property-grid-value"><b>Email</b></div>
                                                            </div>
                                                        </TableTd>
                                                    </TableRow>
                                                    <TableRow className="k-details-box k-bottom k-sticky k-footer-template" role="row">
                                                        <TableTd colspan={1} role="gridcell">
                                                            <span>{"Daily product updates are sent to m.lee@example.com."}</span>
                                                        </TableTd>
                                                    </TableRow>
                                                </TableTbody>
                                            </GridTable>
                                        </GridContent>
                )}
            />
        </div>
    </div>
);
