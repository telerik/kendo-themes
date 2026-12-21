import { PropertyGridWithGrouping } from "..";
import { GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { TableTbody, TableRow, TableTd } from "../../table";

export default () => (
    <div id="test-area" className="k-d-flex k-flex-col k-gap-4">
        <PropertyGridWithGrouping />
        <PropertyGridWithGrouping
            ariaRowCount={2}
            content={(
                <GridContent className="k-auto-scrollable">
                    <GridTable role="none">
                        <colgroup>
                            <col className="k-group-col" />
                            <col style={{ width: "200px" }} />
                            <col style={{ width: "250px" }} />
                        </colgroup>
                        <TableTbody role="rowgroup">
                            <TableRow className="k-table-group-row k-grouping-row" role="row" aria-rowindex={1}>
                                <TableTd colspan={3} role="gridcell" aria-expanded="false">
                                    <div className="k-grouping-row-content">
                                        <Icon icon="chevron-right" />
                                        <span className="k-grouping-row-text">Customer profile</span>
                                    </div>
                                </TableTd>
                            </TableRow>
                            <TableRow className="k-table-group-row k-grouping-row" role="row" aria-rowindex={2}>
                                <TableTd colspan={3} role="gridcell" aria-expanded="false">
                                    <div className="k-grouping-row-content">
                                        <Icon icon="chevron-right" />
                                        <span className="k-grouping-row-text">Account settings</span>
                                    </div>
                                </TableTd>
                            </TableRow>
                        </TableTbody>
                    </GridTable>
                </GridContent>
            )}
        />
    </div>
);
