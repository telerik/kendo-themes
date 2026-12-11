import { PropertyGrid } from "..";
import { Button } from "../../button";
import { DropdownList } from "../../dropdownlist";
import { GridToolbar, GridContainer, GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { nextId } from "../../misc";
import { TableTbody, TableRow, TableTd } from "../../table";
import { Textbox } from "../../textbox";
import { ToolbarSeparator } from "../../toolbar";

const GroupRow = ({ title, rowIndex }: { title: string; rowIndex: number }) => (
    <TableRow className="k-table-group-row k-grouping-row" role="row" aria-rowindex={rowIndex}>
        <TableTd colspan={3} role="gridcell" aria-expanded="true">
            <div className="k-grouping-row-content">
                <Icon icon="chevron-down" />
                <span className="k-grouping-row-text">{title}</span>
            </div>
        </TableTd>
    </TableRow>
);

const DataRow = ({ name, value, rowIndex, alt, expanded, toggles = 0 }: {
    name: string;
    value?: string;
    rowIndex: number;
    alt?: boolean;
    expanded?: boolean;
    toggles?: number;
}) => (
    <TableRow role="row" alt={alt} aria-rowindex={rowIndex} aria-expanded={expanded ? "true" : undefined}>
        <TableTd className="k-table-group-td k-group-cell" role="presentation"></TableTd>
        <TableTd role="gridcell" aria-colindex={1}>
            {Array.from({ length: toggles }, (_, i) => (
                <Icon key={i} className="k-treelist-toggle" icon="none"></Icon>
            ))}
            {expanded
                ? <Icon className="k-treelist-toggle" icon="chevron-down"></Icon>
                : <Icon className="k-treelist-toggle" icon="none"></Icon>}
            {name}
        </TableTd>
        <TableTd role="gridcell" aria-colindex={2}>{value ? <b>{value}</b> : "{Object}"}</TableTd>
    </TableRow>
);

export const PropertyGridWithGrouping = ({ content, ...other }: any) => {
    const pgId = nextId('propertygrid');

    return (
        <PropertyGrid
            style={{ height: "450px" }}
            _renderAriaRoot
            ariaRootId={pgId}
            ariaColCount={2}
            ariaRowCount={11}
            toolbar={(
                <GridToolbar resizable role="toolbar" aria-label="PropertyGrid toolbar" aria-controls={pgId}>
                    <Textbox prefix={<Icon icon="search" />} placeholder="Search..." aria-label="Search properties" />
                    <span className="k-spacer"></span>
                    <DropdownList value="Default Sort" aria-label="Sort order" />
                    <ToolbarSeparator />
                    <Button icon="categorize" aria-label="Categorize" selected />
                    <Button icon="info-circle" aria-label="Info" />
                </GridToolbar>
            )}
            {...other}
        >
            <GridContainer>
                {content ||
                    <GridContent className="k-auto-scrollable">
                        <GridTable role="none">
                            <colgroup>
                                <col className="k-group-col" />
                                <col style={{ width: "200px" }} />
                                <col style={{ width: "250px" }} />
                            </colgroup>
                            <TableTbody role="rowgroup">
                                <GroupRow title="Customer profile" rowIndex={1} />
                                <DataRow name="Customer" rowIndex={2} expanded />
                                <DataRow name="Contact" rowIndex={3} alt expanded toggles={1} />
                                <DataRow name="Email" value="m.lee@example.com" rowIndex={4} toggles={2} />
                                <DataRow name="Phone" value="(415) 555-0182" rowIndex={5} alt toggles={2} />
                                <GroupRow title="Account settings" rowIndex={6} />
                                <DataRow name="Account" rowIndex={7} expanded />
                                <DataRow name="Notifications" rowIndex={8} alt expanded toggles={1} />
                                <DataRow name="Frequency" value="Daily digest" rowIndex={9} toggles={2} />
                                <DataRow name="Delivery Channel" value="Email" rowIndex={10} alt toggles={2} />
                                <TableRow className="k-hidden k-bottom k-sticky k-footer-template">
                                    <TableTd colspan={3}><span>&nbsp;</span></TableTd>
                                </TableRow>
                            </TableTbody>
                        </GridTable>
                    </GridContent>
                }
            </GridContainer>
        </PropertyGrid>
    );
};
