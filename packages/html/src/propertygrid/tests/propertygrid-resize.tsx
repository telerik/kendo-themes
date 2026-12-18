import { PropertyGridNormal, PropertyGridWithGrouping } from "..";
import { Button } from "../../button";
import { ContextMenuNormal } from "../../context-menu";
import { DialogNonModal } from "../../dialog";
import { FormField } from "../../form";
import { GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { MenuListItem, MenuSeparator } from "../../menu";
import { NumericTextbox } from "../../numerictextbox";
import { Popup } from "../../popup";
import { TableTbody, TableRow, TableTd } from "../../table";
import { AnimationContainer } from "../../animation-container";
import { TooltipNormal } from "../../tooltip";

const styles = `
    #test-area {
        transform: translate( 0, 0 );
    }

    #test-area > .k-dialog-wrapper {
        pointer-events: none;
    }

    #test-area .k-dialog {
        width: 348px;
        pointer-events: auto;
    }
`;

export default () => (
    <>
        <style>{styles}</style>
        <div id="test-area" className="k-d-grid k-grid-cols-2 k-gap-6" style={{ maxWidth: "1000px", position: "relative" }}>
            <div>
                <h4>Context menu</h4>
                <div>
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
                    />
                </div>
            </div>

            <div>
                <h4>Resize column dialog</h4>
                <div>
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
                    />
                </div>
            </div>

            <div>
                <h4>Column divider / Hover between columns</h4>
                <div style={{ position: "relative" }}>
                    <PropertyGridNormal
                        ariaRowCount={8}
                        content={(
                            <>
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
                                <div
                                    className="k-resize-handle k-hover"
                                    aria-hidden="true"
                                    style={{ insetInlineStart: "228px" }}
                                >
                                    <div className="k-resize-handle-inner"></div>
                                </div>
                            </>
                        )}
                    />
                    <AnimationContainer offset={{ top: 231, left: 179 }}>
                        <TooltipNormal content="Resize column" style={{ whiteSpace: "nowrap" }} />
                    </AnimationContainer>
                </div>
            </div>

            <div>
                <h4>Column divider / Hover & drag</h4>
                <div>
                    <PropertyGridNormal
                        ariaRowCount={8}
                        content={(
                            <>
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
                                <div
                                    className="k-resize-handle k-active"
                                    aria-hidden="true"
                                    style={{ insetInlineStart: "228px" }}
                                >
                                    <div className="k-resize-handle-inner"></div>
                                </div>
                            </>
                        )}
                    />
                </div>
            </div>

            <div>
                <h4>Resize column divider</h4>
                <div style={{ position: "relative" }}>
                    <PropertyGridWithGrouping
                        ariaRowCount={9}
                        content={(
                            <>
                                <GridContent className="k-auto-scrollable">
                                    <GridTable role="none">
                                        <colgroup>
                                            <col className="k-group-col" />
                                            <col style={{ width: "240px" }} />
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
                                        <TableRow role="row" alt aria-rowindex={3} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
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
                                            <TableTd role="gridcell" aria-colindex={2}>m.lee@example.com</TableTd>
                                        </TableRow>
                                        <TableRow role="row" alt aria-rowindex={5} aria-level={3} style={{ "--kendo-treelist-level": 3 } as React.CSSProperties}>
                                            <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
                                            <TableTd className="k-treelist-hierarchy-cell" role="gridcell" aria-colindex={1}>
                                                Phone
                                            </TableTd>
                                            <TableTd role="gridcell" aria-colindex={2}>(415) 555-0182</TableTd>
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
                                        <TableRow role="row" alt aria-rowindex={8} aria-expanded="true" aria-level={2} style={{ "--kendo-treelist-level": 2 } as React.CSSProperties}>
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
                                            <TableTd role="gridcell" aria-colindex={2}>Daily digest</TableTd>
                                        </TableRow>
                                        </TableTbody>
                                    </GridTable>
                                </GridContent>
                                <div
                                    className="k-resize-handle k-hover"
                                    aria-hidden="true"
                                    style={{ insetInlineStart: "260px" }}
                                >
                                    <div className="k-resize-handle-inner"></div>
                                </div>
                            </>
                        )}
                    />
                    <AnimationContainer offset={{ top: 255, left: 211 }}>
                        <TooltipNormal content="Resize column" style={{ whiteSpace: "nowrap" }} />
                    </AnimationContainer>
                </div>
            </div>

            <Popup className="k-menu-popup k-context-menu-popup" offset={{ top: 257, left: 150 }}>
                <ContextMenuNormal>
                    <MenuListItem text="Copy" icon="copy" disabled />
                    <MenuListItem text="Copy Name" icon="file-txt" />
                    <MenuListItem text="Copy Declaration" icon="file-data" />
                    <MenuSeparator />
                    <MenuListItem text="Reset" icon="arrow-rotate-ccw" disabled />
                    <MenuSeparator />
                    <MenuListItem text="Resize Column" icon="arrows-left-right" hover />
                    <MenuSeparator />
                    <MenuListItem text="Expand Item" icon="folder-open" disabled />
                    <MenuListItem text="Collapse Item" icon="folder" />
                </ContextMenuNormal>
            </Popup>

            <DialogNonModal
                style={{ position: "absolute", insetBlockStart: 207, insetInlineStart: 571 }}
                title="Resize column"
                actionButtonsAlign="end"
                actionButtons={
                    <>
                        <Button icon="cancel">Cancel</Button>
                        <Button icon="check" themeColor="primary">Apply</Button>
                    </>
                }
            >
                <FormField
                    editorId="propertygrid-resize-width"
                    label="Set column size"
                    editor={<NumericTextbox id="propertygrid-resize-width" value="240px" showSpinButton />}
                />
            </DialogNonModal>

        </div>
    </>
);
