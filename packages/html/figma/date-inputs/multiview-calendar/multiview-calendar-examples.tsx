import { CalendarCell, CalendarTable, CalendarTableRow } from '../../../src/calendar';
import { Frame } from '../../shared/layout';

type Cell = {
    text: string;
    current?: boolean;
    disabled?: boolean;
    empty?: boolean;
};

type CalendarRow = {
    name: string;
    cells: Cell[];
};

type CalendarTableExample = {
    name: string;
    tableName: string;
    rows: CalendarRow[];
    showTableHead?: boolean;
};

export type MultiViewCalendarExample = {
    view: 'Week' | 'Year' | 'Decade' | 'Century';
    calendarView: 'month' | 'year' | 'decade' | 'century';
    cellView: 'Day' | 'Month' | 'Year' | 'Decade';
    title: string;
    tables: CalendarTableExample[];
};

const empty = (): Cell => ({ text: '', empty: true });
const cell = (text: string, current = false, disabled = false): Cell => ({ text, current, disabled });

const weekRows: CalendarRow[] = [
    { name: '1st Row', cells: [ empty(), empty(), empty(), empty(), empty(), cell('1'), cell('2') ] },
    { name: '2nd Row', cells: [ cell('3'), cell('4'), cell('5'), cell('6'), cell('7'), cell('8'), cell('9') ] },
    { name: '3rd Row', cells: [ cell('10'), cell('11'), cell('12'), cell('13'), cell('14'), cell('15'), cell('16') ] },
    { name: '4th Row', cells: [ cell('17'), cell('18'), cell('19'), cell('20'), cell('21'), cell('22'), cell('23') ] },
    { name: '5th Row', cells: [ cell('24'), cell('25'), cell('26', true), cell('27'), cell('28'), cell('29'), cell('30') ] },
    { name: '6th Row', cells: [ cell('31'), empty(), empty(), empty(), empty(), empty(), empty() ] },
];

const weekRowsFebruary: CalendarRow[] = [
    { name: '1st Row', cells: [ empty(), cell('1'), cell('2'), cell('3'), cell('4'), cell('5'), cell('6') ] },
    { name: '2nd Row', cells: [ cell('7'), cell('8'), cell('9'), cell('10'), cell('11'), cell('12'), cell('13') ] },
    { name: '3rd Row', cells: [ cell('14'), cell('15'), cell('16'), cell('17'), cell('18'), cell('19'), cell('20') ] },
    { name: '4th Row', cells: [ cell('21'), cell('22'), cell('23'), cell('24'), cell('25'), cell('26'), cell('27') ] },
    { name: '5th Row', cells: [ cell('28'), empty(), empty(), empty(), empty(), empty(), empty() ] },
    { name: '6th Row', cells: [ empty(), empty(), empty(), empty(), empty(), empty(), empty() ] },
];

const monthRows2021: CalendarRow[] = [
    { name: '1st Row', cells: [ cell('Jan', true), cell('Feb'), cell('Mar'), cell('Apr') ] },
    { name: '2nd Row', cells: [ cell('May'), cell('Jun'), cell('Jul'), cell('Aug') ] },
    { name: '3rd Row', cells: [ cell('Sep'), cell('Oct'), cell('Nov'), cell('Dec') ] },
];

const monthRows2022: CalendarRow[] = [
    { name: '1st Row', cells: [ cell('Jan'), cell('Feb'), cell('Mar'), cell('Apr') ] },
    { name: '2nd Row', cells: [ cell('May'), cell('Jun'), cell('Jul'), cell('Aug') ] },
    { name: '3rd Row', cells: [ cell('Sep'), cell('Oct'), cell('Nov'), cell('Dec') ] },
];

const decadeRows = (start: number, currentYear?: number, disabled = false): CalendarRow[] => [
    { name: '1st Row', cells: Array.from({ length: 4 }, (_, index) => cell(String(start + index), start + index === currentYear, disabled)) },
    { name: '2nd Row', cells: Array.from({ length: 4 }, (_, index) => cell(String(start + 4 + index), start + 4 + index === currentYear, disabled)) },
    { name: '3rd Row', cells: Array.from({ length: 2 }, (_, index) => cell(String(start + 8 + index), start + 8 + index === currentYear, disabled)) },
];

const centuryRows = (start: number, currentDecade?: number, disabled = false): CalendarRow[] => [
    { name: '1st Row', cells: Array.from({ length: 4 }, (_, index) => cell(String(start + index * 10), start + index * 10 === currentDecade, disabled)) },
    { name: '2nd Row', cells: Array.from({ length: 4 }, (_, index) => cell(String(start + (index + 4) * 10), start + (index + 4) * 10 === currentDecade, disabled)) },
    { name: '3rd Row', cells: Array.from({ length: 2 }, (_, index) => cell(String(start + (index + 8) * 10), start + (index + 8) * 10 === currentDecade, disabled)) },
];

export const multiViewCalendarExamples: MultiViewCalendarExample[] = [
    {
        view: 'Week',
        calendarView: 'month',
        cellView: 'Day',
        title: 'January 2021 - February 2021',
        tables: [
            { name: 'Left Side', tableName: '_Base Body Week', rows: weekRows, showTableHead: true },
            { name: 'Right Side', tableName: '_Base Body Week', rows: weekRowsFebruary, showTableHead: true },
        ],
    },
    {
        view: 'Year',
        calendarView: 'year',
        cellView: 'Month',
        title: '2021 - 2022',
        tables: [
            { name: 'Left Side', tableName: '_Base Body Year View', rows: monthRows2021 },
            { name: 'Right Side', tableName: '_Base Body Year View', rows: monthRows2022 },
        ],
    },
    {
        view: 'Decade',
        calendarView: 'decade',
        cellView: 'Year',
        title: '2020 - 2039',
        tables: [
            { name: 'Left Side', tableName: '_Base Body Decade View', rows: decadeRows(2020, 2021) },
            { name: 'Right Side', tableName: '_Base Body Decade View', rows: decadeRows(2030) },
        ],
    },
    {
        view: 'Century',
        calendarView: 'century',
        cellView: 'Decade',
        title: '2000 - 2199',
        tables: [
            { name: 'Left Side', tableName: '_Base Body Century View', rows: centuryRows(2000, 2020) },
            { name: 'Right Side', tableName: '_Base Body Century View', rows: centuryRows(2100, undefined, true) },
        ],
    },
];

export function MultiViewCalendarPanels({ example }: { example: MultiViewCalendarExample }) {
    return (
        <>
            {example.tables.map((table) => (
                <Frame
                    key={table.name}
                    name={table.name}
                    layout="row"
                    align="center"
                    style={{ justifyContent: 'center', width: 288, flex: '0 0 288px' }}
                >
                    <CalendarTable
                        data-figma-name={table.tableName}
                        data-figma-instance={table.tableName}
                        showTableHead={table.showTableHead}
                    >
                        {table.rows.map((row) => (
                            <CalendarTableRow key={`${table.tableName}-${row.name}`} data-figma-name={row.name}>
                                {row.cells.map((item, index) => {
                                    const state = item.disabled ? 'Disabled' : item.current ? 'Current' : 'Default';

                                    return (
                                        <CalendarCell
                                            key={`${row.name}-${index}`}
                                            data-figma-name="Calendar Cell"
                                            data-figma-instance="Calendar Cell"
                                            data-figma-instance-variant={`View=${example.cellView}, State=${state}`}
                                            text={item.text}
                                            today={item.current}
                                            disabled={item.disabled}
                                            empty={item.empty}
                                        />
                                    );
                                })}
                            </CalendarTableRow>
                        ))}
                    </CalendarTable>
                </Frame>
            ))}
        </>
    );
}
