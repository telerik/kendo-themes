import { PropertyGrid } from "..";
import { Button } from "../../button";
import { DropdownList } from "../../dropdownlist";
import { GridToolbar, GridContainer, GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { nextId } from "../../misc";
import { TableTbody, TableRow, TableTd } from "../../table";
import { Textbox } from "../../textbox";
import { ToolbarSeparator } from "../../toolbar";

export const PropertyGridVerticalWithInfo = ({ content, ...other }: any) => {
    const pgId = nextId('propertygrid');

    return (
        <PropertyGrid
            style={{ height: "450px" }}
            _renderAriaRoot
            ariaRootId={pgId}
            ariaColCount={1}
            ariaRowCount={8}
            toolbar={(
                <GridToolbar resizable role="toolbar" aria-label="PropertyGrid toolbar" aria-controls={pgId}>
                    <Textbox prefix={<Icon icon="search" />} placeholder="Search..." aria-label="Search properties" />
                    <span className="k-spacer"></span>
                    <DropdownList value="Default Sort" aria-label="Sort order" />
                    <ToolbarSeparator />
                    <Button icon="categorize" aria-label="Categorize" aria-pressed="false" />
                    <Button icon="info-circle" aria-label="Info" selected aria-pressed="true" />
                </GridToolbar>
            )}
            {...other}
        >
            <GridContainer>
                {content ||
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
                                <TableRow className="k-details-box k-bottom k-sticky k-footer-template" role="row">
                                    <TableTd colspan={1} role="gridcell">
                                        <span>{"\u00a0"}</span>
                                    </TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                }
            </GridContainer>
        </PropertyGrid>
    );
};
