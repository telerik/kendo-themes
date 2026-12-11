import { PropertyGridNormal } from "..";
import { GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { TableTbody, TableRow, TableTd } from "../../table";

const Content = () => (
    <GridContent className="k-auto-scrollable">
        <GridTable role="none">
            <colgroup>
                <col style={{ width: "200px" }} />
                <col style={{ width: "250px" }} />
            </colgroup>
            <TableTbody role="rowgroup">
                <TableRow role="row" aria-rowindex={1}>
                    <TableTd role="gridcell" aria-colindex={1}>
                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                        Default
                    </TableTd>
                    <TableTd role="gridcell" aria-colindex={2}><b>medium</b></TableTd>
                </TableRow>
                <TableRow role="row" alt aria-rowindex={2}>
                    <TableTd role="gridcell" aria-colindex={1}>
                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                        Selected cell
                    </TableTd>
                    <TableTd role="gridcell" aria-colindex={2} selected aria-selected="true"><b>base</b></TableTd>
                </TableRow>
                <TableRow role="row" aria-rowindex={3}>
                    <TableTd role="gridcell" aria-colindex={1}>
                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                        Focused cell
                    </TableTd>
                    <TableTd role="gridcell" aria-colindex={2} focus tabIndex={0}><b>solid</b></TableTd>
                </TableRow>
                <TableRow role="row" alt aria-rowindex={4}>
                    <TableTd role="gridcell" aria-colindex={1}>
                        <Icon className="k-treelist-toggle" icon="none"></Icon>
                        Modified cell
                    </TableTd>
                    <TableTd role="gridcell" aria-colindex={2} className="k-dirty-cell">
                        <span className="k-dirty"></span>
                        <b>large</b>
                    </TableTd>
                </TableRow>
            </TableTbody>
        </GridTable>
    </GridContent>
);

export default () => (
    <div id="test-area" className="k-d-grid">
        <PropertyGridNormal style={{ height: "auto" }} ariaRowCount={4} content={<Content />} />
    </div>
);
