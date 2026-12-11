import { Fragment } from "react";
import { PropertyGridNormal } from "..";
import { GridContent, GridTable } from "../../grid";
import { Icon } from "../../icon";
import { TableTbody, TableRow, TableTd } from "../../table";
import { Textbox } from "../../textbox";
import { NumericTextbox } from "../../numerictextbox";
import { DatePicker } from "../../datepicker";

const Name = ({ children }: { children: string }) => (
    <TableTd role="gridcell" aria-colindex={1}>
        <Icon className="k-treelist-toggle" icon="none"></Icon>
        {children}
    </TableTd>
);

const Scenario = ({ title, editing, rows }: {
    title: string;
    editing: boolean;
    rows: { name: string; value: string; editor?: React.JSX.Element; edited?: boolean }[];
}) => (
    <div>
        <h4>{title}</h4>
        <PropertyGridNormal
            style={{ height: "auto" }}
            ariaRowCount={rows.length}
            content={(
                <GridContent className="k-auto-scrollable">
                    <GridTable role="none">
                        <colgroup>
                            <col style={{ width: "200px" }} />
                            <col style={{ width: "250px" }} />
                        </colgroup>
                        <TableTbody role="rowgroup">
                            {rows.map((row, i) => {
                                const isEditing = editing && row.edited;
                                return (
                                    <TableRow key={row.name} role="row" aria-rowindex={i + 1} selected={isEditing} alt={i % 2 === 1} className={isEditing ? "k-grid-edit-row" : undefined}>
                                        <Name>{row.name}</Name>
                                        <TableTd
                                            role="gridcell"
                                            aria-colindex={2}
                                            className={isEditing ? "k-grid-edit-cell" : undefined}
                                        >
                                            {isEditing ? row.editor : <b>{row.value}</b>}
                                        </TableTd>
                                    </TableRow>
                                );
                            })}
                        </TableTbody>
                    </GridTable>
                </GridContent>
            )}
        />
    </div>
);

const scenarios = [
    {
        title: "Text Editing",
        rows: [
            { name: "email", value: "m.lee@example.com", edited: true, editor: <Textbox value="m.lee@example.com" /> },
            { name: "channel", value: "Email" }
        ]
    },
    {
        title: "Number Editing",
        rows: [
            { name: "quantity", value: "12", edited: true, editor: <NumericTextbox value="12" showClearButton showSpinButton /> },
            { name: "unit", value: "Seats" }
        ]
    },
    {
        title: "Date Editing",
        rows: [
            { name: "renewal", value: "12/01/2026", edited: true, editor: <DatePicker value="12/01/2026" showClearButton /> },
            { name: "plan", value: "Business" }
        ]
    }
];

export default () => (
    <div id="test-area" className="k-d-grid k-grid-cols-2 k-gap-6">
        {scenarios.map((s) => (
            <Fragment key={s.title}>
                <Scenario title={s.title} editing={false} rows={s.rows} />
                <Scenario title={`${s.title} (editing)`} editing rows={s.rows} />
            </Fragment>
        ))}
    </div>
);
