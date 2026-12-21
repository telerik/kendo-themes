import { PropertyGridNormal } from "..";
import { GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { TableTbody, TableRow, TableTd } from "../../table";

export default () => (
    <div id="test-area" className="k-d-grid k-grid-cols-2 k-gap-6" style={{ maxWidth: "1000px" }}>
        <section>
            <h4>Horizontal / Blank toggle icons</h4>
            <PropertyGridNormal
                ariaRowCount={8}
                content={(
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "220px" }} />
                                <col />
                            </colgroup>
                            <TableTbody role="rowgroup">
                                <TableRow role="row" aria-rowindex={1} aria-expanded="true">
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Customer
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={2} aria-expanded="true">
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Contact
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={3}>
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        Email
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>m.lee@example.com</b></TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={4}>
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        Phone
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>(415) 555-0182</b></TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={5} aria-expanded="true">
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Account
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={6} aria-expanded="true">
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                        Notifications
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={7}>
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        Frequency
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>Daily digest</b></TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={8}>
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                                        Delivery Channel
                                    </TableTd>
                                    <TableTd role="gridcell" aria-colindex={2}><b>Email</b></TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </section>
        <section>
            <h4>Horizontal / --kendo-treelist-level CSS variable</h4>
            <PropertyGridNormal
                ariaRowCount={8}
                content={(
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col style={{ width: "220px" }} />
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
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </section>
        <section>
            <h4>Vertical / Blank toggle icons</h4>
            <PropertyGridNormal
                ariaColCount={1}
                ariaRowCount={8}
                content={(
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col />
                            </colgroup>
                            <TableTbody role="rowgroup">
                                <TableRow role="row" aria-rowindex={1} aria-expanded="true">
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <div className="k-property-grid-cell">
                                            <div className="k-property-grid-name">
                                                <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                Customer
                                            </div>
                                            <div className="k-property-grid-value">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                {"{Object}"}
                                            </div>
                                        </div>
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={2} aria-expanded="true">
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <div className="k-property-grid-cell">
                                            <div className="k-property-grid-name">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                Contact
                                            </div>
                                            <div className="k-property-grid-value">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                {"{Object}"}
                                            </div>
                                        </div>
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={3}>
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <div className="k-property-grid-cell">
                                            <div className="k-property-grid-name">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                Email
                                            </div>
                                            <div className="k-property-grid-value">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <b>m.lee@example.com</b>
                                            </div>
                                        </div>
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={4}>
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <div className="k-property-grid-cell">
                                            <div className="k-property-grid-name">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                Phone
                                            </div>
                                            <div className="k-property-grid-value">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <b>(415) 555-0182</b>
                                            </div>
                                        </div>
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={5} aria-expanded="true">
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <div className="k-property-grid-cell">
                                            <div className="k-property-grid-name">
                                                <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                Account
                                            </div>
                                            <div className="k-property-grid-value">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                {"{Object}"}
                                            </div>
                                        </div>
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={6} aria-expanded="true">
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <div className="k-property-grid-cell">
                                            <div className="k-property-grid-name">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                Notifications
                                            </div>
                                            <div className="k-property-grid-value">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                {"{Object}"}
                                            </div>
                                        </div>
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={7}>
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <div className="k-property-grid-cell">
                                            <div className="k-property-grid-name">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                Frequency
                                            </div>
                                            <div className="k-property-grid-value">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <b>Daily digest</b>
                                            </div>
                                        </div>
                                    </TableTd>
                                </TableRow>
                                <TableRow role="row" aria-rowindex={8}>
                                    <TableTd role="gridcell" aria-colindex={1}>
                                        <div className="k-property-grid-cell">
                                            <div className="k-property-grid-name">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                Delivery Channel
                                            </div>
                                            <div className="k-property-grid-value">
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <Icon className="k-treelist-toggle" icon="none"></Icon>
                                                <b>Email</b>
                                            </div>
                                        </div>
                                    </TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </section>
        <section>
            <h4>Vertical / --kendo-treelist-level CSS variable</h4>
            <PropertyGridNormal
                ariaColCount={1}
                ariaRowCount={8}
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
                                <TableRow role="row" aria-rowindex={3} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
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
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                )}
            />
        </section>
    </div>
);
