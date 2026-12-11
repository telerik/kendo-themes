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
    { name: "Email", value: "m.lee@example.com", toggles: 2 },
    { name: "Phone", value: "(415) 555-0182", toggles: 2 },
    { name: "Account", value: "{Object}", toggles: 0, expanded: true },
    { name: "Notifications", value: "{Object}", toggles: 1, expanded: true },
    { name: "Frequency", value: "Daily digest", toggles: 2 },
    { name: "Delivery Channel", value: "Email", toggles: 2 }
];

const Content = () => (
    <GridContent className="k-auto-scrollable">
        <GridTable role="none">
            <colgroup>
                <col style={{ width: "240px" }} />
                <col />
            </colgroup>
            <TableTbody role="rowgroup">
                {rows.map((row, i) => (
                    <TableRow key={row.name} role="row" aria-rowindex={i + 1} aria-expanded={row.expanded ? "true" : undefined}>
                        <TableTd role="gridcell" aria-colindex={1}>
                            {Array.from({ length: row.toggles }, (_, n) => (
                                <Icon key={n} className="k-treelist-toggle" icon="none"></Icon>
                            ))}
                            <Icon className="k-treelist-toggle" icon={row.expanded ? "chevron-down" : "none"}></Icon>
                            {row.name}
                        </TableTd>
                        <TableTd role="gridcell" aria-colindex={2}>{row.value}</TableTd>
                    </TableRow>
                ))}
            </TableTbody>
        </GridTable>
    </GridContent>
);

const Scenario = ({ title, icon, label }: { title: string; icon: string; label: string }) => (
    <div>
        <h4>{title}</h4>
        <PropertyGridNormal
            style={{ height: "auto" }}
            ariaRowCount={rows.length}
            content={<Content />}
            toolbar={(
                <GridToolbar resizable role="toolbar" aria-label="PropertyGrid toolbar">
                    <Textbox prefix={<Icon icon="search" />} placeholder="Search..." aria-label="Search properties" />
                    <span className="k-spacer"></span>
                    <DropdownList value="Default Sort" aria-label="Sort order" />
                    <ToolbarSeparator />
                    <Button icon="categorize" aria-label="Categorize" />
                    <Button icon="info-circle" aria-label="Info" />
                    <ToolbarSeparator />
                    <Button icon={icon}>{label}</Button>
                </GridToolbar>
            )}
        />
    </div>
);

export default () => (
    <div id="test-area" className="k-d-flex k-flex-col k-gap-6" style={{ maxWidth: "626px" }}>
        <Scenario title="Export / Excel" icon="file-excel" label="Export to Excel" />
        <Scenario title="Export / PDF" icon="file-pdf" label="Export to PDF" />
    </div>
);
