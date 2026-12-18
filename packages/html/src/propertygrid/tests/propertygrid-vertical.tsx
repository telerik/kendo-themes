import { PropertyGridNormal, PropertyGridVerticalWithGrouping, PropertyGridWithGrouping } from "..";
import { GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { TableTbody, TableRow, TableTd } from "../../table";
import { Textbox } from "../../textbox";
import { NumericTextbox } from "../../numerictextbox";
import { DatePicker } from "../../datepicker";

export default () => (
    <div id="test-area">
        <section>
            <h3 style={{ marginBlock: "24px 8px" }}>Default</h3>
            <div className="k-d-grid k-grid-cols-2 k-gap-6" style={{ maxWidth: "980px" }}>
                <div>
                    <h4>Horizontal (Default)</h4>
                    <PropertyGridNormal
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
                                        <TableRow role="row" aria-rowindex={3} selected aria-selected="true" aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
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
                </div>
                <div>
                    <h4>Vertical</h4>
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
                                        <TableRow role="row" aria-rowindex={3} selected aria-selected="true" aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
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
                </div>
            </div>
        </section>
        <section>
            <h3 style={{ marginBlock: "24px 8px" }}>States (default, selected, focused cell, modified cell)</h3>
            <div className="k-d-grid k-grid-cols-2 k-gap-6" style={{ maxWidth: "980px" }}>
                <div>
                    <h4>Horizontal (Default)</h4>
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
                                        <TableRow role="row" aria-rowindex={2} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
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
                                        <TableRow role="row" aria-rowindex={4} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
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
                <div>
                    <h4>Vertical</h4>
                    <PropertyGridNormal
                        ariaColCount={1}
                        ariaRowCount={4}
                        content={(
                            <GridContent className="k-auto-scrollable">
                                <GridTable role="none">
                                    <colgroup>
                                        <col />
                                    </colgroup>
                                    <TableTbody role="rowgroup">
                                        <TableRow role="row" aria-rowindex={1} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name">
                                                        Default
                                                    </div>
                                                    <div className="k-property-grid-value"><b>medium</b></div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={2} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name">
                                                        Selected row
                                                    </div>
                                                    <div className="k-property-grid-value"><b>base</b></div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={3} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" focus tabIndex={0} className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name">
                                                        Focused cell
                                                    </div>
                                                    <div className="k-property-grid-value"><b>solid</b></div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={4} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" aria-colindex={1} className="k-treelist-hierarchy-cell k-dirty-cell">
                                                <span className="k-dirty" role="img" aria-label="Modified"></span>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name">
                                                        Modified cell
                                                    </div>
                                                    <div className="k-property-grid-value"><b>large</b></div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                    </TableTbody>
                                </GridTable>
                            </GridContent>
                        )}
                    />
                </div>
            </div>
        </section>
        <section>
            <h3 style={{ marginBlock: "24px 8px" }}>In-cell editing (text, number, date)</h3>
            <div className="k-d-grid k-grid-cols-2 k-gap-6" style={{ maxWidth: "980px" }}>
                <div>
                    <h4>Horizontal (Default)</h4>
                    <PropertyGridNormal
                        ariaRowCount={6}
                        content={(
                            <GridContent className="k-auto-scrollable">
                                <GridTable role="none">
                                    <colgroup>
                                        <col style={{ width: "200px" }} />
                                        <col style={{ width: "250px" }} />
                                    </colgroup>
                                    <TableTbody role="rowgroup">
                                        <TableRow role="row" className="k-grid-edit-row" aria-rowindex={1} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1} id="pg-vertical-edit-1-name">
                                                email
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2} className="k-grid-edit-cell">
                                                <Textbox aria-labelledby="pg-vertical-edit-1-name" value="m.lee@example.com" />
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={2} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                channel
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}><b>Email</b></TableTd>
                                        </TableRow>
                                        <TableRow role="row" className="k-grid-edit-row" aria-rowindex={3} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1} id="pg-vertical-edit-2-name">
                                                quantity
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2} className="k-grid-edit-cell">
                                                <NumericTextbox aria-labelledby="pg-vertical-edit-2-name" value="12" showClearButton showSpinButton />
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={4} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                unit
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}><b>Seats</b></TableTd>
                                        </TableRow>
                                        <TableRow role="row" className="k-grid-edit-row" aria-rowindex={5} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1} id="pg-vertical-edit-3-name">
                                                renewal
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2} className="k-grid-edit-cell">
                                                <DatePicker aria-labelledby="pg-vertical-edit-3-name" value="12/01/2026" showClearButton />
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={6} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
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
                    <h4>Vertical</h4>
                    <PropertyGridNormal
                        ariaColCount={1}
                        ariaRowCount={6}
                        content={(
                            <GridContent className="k-auto-scrollable">
                                <GridTable role="none">
                                    <colgroup>
                                        <col />
                                    </colgroup>
                                    <TableTbody role="rowgroup">
                                        <TableRow role="row" className="k-grid-edit-row" aria-rowindex={1} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" className="k-treelist-hierarchy-cell k-grid-edit-cell" aria-colindex={1}>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name" id="pg-vertical-edit-4-name">
                                                        email
                                                    </div>
                                                    <div className="k-property-grid-value">
                                                        <Textbox aria-labelledby="pg-vertical-edit-4-name" value="m.lee@example.com" />
                                                    </div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={2} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name">
                                                        channel
                                                    </div>
                                                    <div className="k-property-grid-value"><b>Email</b></div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" className="k-grid-edit-row" aria-rowindex={3} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" className="k-treelist-hierarchy-cell k-grid-edit-cell" aria-colindex={1}>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name" id="pg-vertical-edit-5-name">
                                                        quantity
                                                    </div>
                                                    <div className="k-property-grid-value">
                                                        <NumericTextbox aria-labelledby="pg-vertical-edit-5-name" value="12" showClearButton showSpinButton />
                                                    </div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={4} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name">
                                                        unit
                                                    </div>
                                                    <div className="k-property-grid-value"><b>Seats</b></div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" className="k-grid-edit-row" aria-rowindex={5} selected aria-selected="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" className="k-treelist-hierarchy-cell k-grid-edit-cell" aria-colindex={1}>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name" id="pg-vertical-edit-6-name">
                                                        renewal
                                                    </div>
                                                    <div className="k-property-grid-value">
                                                        <DatePicker aria-labelledby="pg-vertical-edit-6-name" value="12/01/2026" showClearButton />
                                                    </div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={6} aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd role="gridcell" className="k-treelist-hierarchy-cell" aria-colindex={1}>
                                                <div className="k-property-grid-cell">
                                                    <div className="k-property-grid-name">
                                                        plan
                                                    </div>
                                                    <div className="k-property-grid-value"><b>Business</b></div>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                    </TableTbody>
                                </GridTable>
                            </GridContent>
                        )}
                    />
                </div>
            </div>
        </section>
        <section>
            <h3 style={{ marginBlock: "24px 8px" }}>Grouping</h3>
            <div className="k-d-grid k-grid-cols-2 k-gap-6" style={{ maxWidth: "980px" }}>
                <div>
                    <h4>Horizontal / Grouping</h4>
                    <PropertyGridWithGrouping
                        ariaRowCount={10}
                        content={(
                            <GridContent className="k-auto-scrollable">
                                <GridTable role="none">
                                    <colgroup>
                                        <col className="k-group-col" />
                                        <col style={{ width: "250px" }} />
                                        <col />
                                    </colgroup>
                                    <TableTbody role="rowgroup">
                                        <TableRow className="k-table-group-row k-grouping-row" role="row" aria-rowindex={1}>
                                            <TableTd colspan={3} role="gridcell" aria-expanded="true">
                                                <div className="k-grouping-row-content">
                                                    <Icon icon="chevron-down" />
                                                    <span className="k-grouping-row-text">Customer profile</span>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={2} aria-expanded="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                Customer
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={3} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                            <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                Contact
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={4} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                            <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                Email
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}><b>m.lee@example.com</b></TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={5} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                            <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                Phone
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}><b>(415) 555-0182</b></TableTd>
                                        </TableRow>
                                        <TableRow className="k-table-group-row k-grouping-row" role="row" aria-rowindex={6}>
                                            <TableTd colspan={3} role="gridcell" aria-expanded="true">
                                                <div className="k-grouping-row-content">
                                                    <Icon icon="chevron-down" />
                                                    <span className="k-grouping-row-text">Account settings</span>
                                                </div>
                                            </TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={7} aria-expanded="true" aria-level={1} style={{ "--kendo-treelist-level": 1 } as React.CSSProperties}>
                                            <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                Account
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={8} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
                                            <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                                                Notifications
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}>{"{Object}"}</TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={9} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                            <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                Frequency
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}><b>Daily digest</b></TableTd>
                                        </TableRow>
                                        <TableRow role="row" aria-rowindex={10} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                            <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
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
                </div>
                <div>
                    <h4>Vertical / Grouping</h4>
                    <PropertyGridVerticalWithGrouping />
                </div>
            </div>
        </section>
    </div>
);
