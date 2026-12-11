import { PropertyGridNormal } from "..";
import { Button } from "../../button";
import { DropdownList } from "../../dropdownlist";
import { GridToolbar, GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { TableTbody, TableRow, TableTd } from "../../table";
import { Textbox } from "../../textbox";
import { ToolbarSeparator } from "../../toolbar";

const rows = [
    { name: "Customer", value: "{Object}", toggles: 0, expanded: true },
    { name: "Contact", value: "{Object}", toggles: 1, expanded: true },
    { name: "Email", value: "m.lee@example.com", toggles: 2, bold: true, selectable: true },
    { name: "Phone", value: "(415) 555-0182", toggles: 2, bold: true },
    { name: "Account", value: "{Object}", toggles: 0, expanded: true },
    { name: "Notifications", value: "{Object}", toggles: 1, expanded: true },
    { name: "Frequency", value: "Daily digest", toggles: 2, bold: true },
    { name: "Delivery Channel", value: "Email", toggles: 2, bold: true }
];

const Content = ({ selected }: { selected?: boolean }) => (
    <GridContent className="k-auto-scrollable">
        <GridTable role="none">
            <colgroup>
                <col style={{ width: "200px" }} />
                <col style={{ width: "250px" }} />
            </colgroup>
            <TableTbody role="rowgroup">
                {rows.map((row, i) => (
                    <TableRow
                        key={row.name}
                        role="row"
                        aria-rowindex={i + 1}
                        aria-expanded={row.expanded ? "true" : undefined}
                        selected={selected && row.selectable}
                    >
                        <TableTd role="gridcell" aria-colindex={1}>
                            {Array.from({ length: row.toggles }, (_, n) => (
                                <Icon key={n} className="k-treelist-toggle" icon="none"></Icon>
                            ))}
                            <Icon className="k-treelist-toggle" icon={row.expanded ? "chevron-down" : "none"}></Icon>
                            {row.name}
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>{row.bold ? <b>{row.value}</b> : row.value}</TableTd>
                    </TableRow>
                ))}
                <TableRow className="k-details-box k-bottom k-sticky k-footer-template" role="row">
                    <TableTd colspan={2} role="gridcell">
                        <span>{selected ? "Daily product updates are sent to m.lee@example.com." : "\u00a0"}</span>
                    </TableTd>
                </TableRow>
            </TableTbody>
        </GridTable>
    </GridContent>
);

const Scenario = ({ title, selected }: { title: string; selected?: boolean }) => (
    <div>
        <h4>{title}</h4>
        <PropertyGridNormal
            style={{ height: "450px" }}
            ariaRowCount={rows.length}
            content={<Content selected={selected} />}
            toolbar={(
                <GridToolbar resizable role="toolbar" aria-label="PropertyGrid toolbar">
                    <Textbox prefix={<Icon icon="search" />} placeholder="Search..." aria-label="Search properties" />
                    <span className="k-spacer"></span>
                    <DropdownList value="Default Sort" aria-label="Sort order" />
                    <ToolbarSeparator />
                    <Button icon="categorize" aria-label="Group Items" />
                    <Button icon="info-circle" aria-label="Toggle Info box" selected />
                </GridToolbar>
            )}
        />
    </div>
);

export default () => (
    <div id="test-area" className="k-d-grid k-grid-cols-2 k-gap-6">
        <Scenario title="Details/Info box shown / No Selection" />
        <Scenario title="Details/Info box shown / Selected Row" selected />
    </div>
);
