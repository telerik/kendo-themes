import { CalendarCell, CalendarTable, CalendarTableRow } from '../../../src/calendar';
import { DateInput } from '../../../src/dateinput';
import { FloatingLabel } from '../../../src/floating-label';
import { MultiViewCalendar } from '../../../src/multiviewcalendar';

export const dateRangePickerSizes = [
    { name: 'Medium', value: 'medium' },
    { name: 'Small', value: 'small' },
    { name: 'Large', value: 'large' },
] as const;

export const dateRangePickerFillModes = [
    { name: 'Solid', value: 'solid' },
    { name: 'Outline', value: 'outline' },
    { name: 'Flat', value: 'flat' },
] as const;

export const dateRangePickerInputStates = [
    { name: 'Normal', props: {} },
    { name: 'Hover', props: { hover: true } },
    { name: 'Focus', props: { focus: true } },
    { name: 'Invalid', props: { invalid: true } },
    { name: 'Invalid Focus', props: { invalid: true, focus: true } },
    { name: 'Placeholder', props: {} },
    { name: 'Disabled', props: { disabled: true } },
] as const;

export const dateRangePickerViews = [ 'Week View', 'Year View', 'Decade View', 'Century View' ] as const;

type DateRangePickerSize = (typeof dateRangePickerSizes)[number];
type DateRangePickerFillMode = (typeof dateRangePickerFillModes)[number];
type DateRangePickerInputState = (typeof dateRangePickerInputStates)[number];
type DateRangePickerView = (typeof dateRangePickerViews)[number];

const calendarViewValues: Record<DateRangePickerView, 'month' | 'year' | 'decade' | 'century'> = {
    'Week View': 'month',
    'Year View': 'year',
    'Decade View': 'decade',
    'Century View': 'century',
};

export function DateRangePickerInputExample({
    size,
    fillMode,
    state,
}: {
    size: DateRangePickerSize;
    fillMode: DateRangePickerFillMode;
    state: DateRangePickerInputState;
}) {
    const invalid = state.name === 'Invalid' || state.name === 'Invalid Focus';
    const focus = state.name === 'Focus' || state.name === 'Invalid Focus';
    const disabled = state.name === 'Disabled';
    const placeholderState = state.name === 'Placeholder';
    const value = placeholderState ? undefined : size.name === 'Medium' ? 'Month/Day/Year' : '2/04/2021';
    const placeholder = placeholderState ? size.name === 'Medium' ? 'Month/Day/Year' : 'Placeholder' : undefined;
    const variant = `Size=${size.name}, Fill Mode=${fillMode.name}, State=${state.name}`;

    return (
        <FloatingLabel
            data-figma-name="DateRangePicker Input"
            data-figma-component="DateRangePicker Input"
            data-figma-variant={variant}
            label="Start"
            invalid={invalid}
            hover={state.name === 'Hover'}
            focus={focus}
            disabled={disabled}
            style={{ width: 198 }}
        >
            <DateInput
                data-figma-name="DateInput"
                aria-label="Start date"
                size={size.value}
                fillMode={fillMode.value}
                value={value}
                placeholder={placeholder}
                hover={state.name === 'Hover'}
                focus={focus}
                invalid={invalid}
                disabled={disabled}
                showClearButton
                style={{ width: '100%' }}
            />
        </FloatingLabel>
    );
}

type CalendarCellData = {
    text?: string;
    empty?: boolean;
    weekend?: boolean;
    selected?: boolean;
    rangeStart?: boolean;
    rangeMid?: boolean;
    rangeEnd?: boolean;
    disabled?: boolean;
};

function calendarCellsTable(key: string, cells: CalendarCellData[], columnCount: number, showTableHead = false) {
    const rows: CalendarCellData[][] = [];
    for (let index = 0; index < cells.length; index += columnCount) {
        rows.push(cells.slice(index, index + columnCount));
    }

    return (
        <CalendarTable key={key} data-figma-name="Calendar Table" showTableHead={showTableHead}>
            {rows.map((row, rowIndex) => (
                <CalendarTableRow key={`${key}-row-${rowIndex}`} data-figma-name="Calendar Table Row">
                    {row.map((cell, cellIndex) => (
                        <CalendarCell
                            key={`${key}-cell-${rowIndex}-${cellIndex}`}
                            data-figma-name="Calendar Cell"
                            {...cell}
                        />
                    ))}
                </CalendarTableRow>
            ))}
        </CalendarTable>
    );
}

function monthCells(year: number, month: number, selectedRange = false): CalendarCellData[] {
    const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay();
    const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

    return Array.from({ length: 42 }, (_, index) => {
        const day = index - firstWeekday + 1;
        const weekday = index % 7;
        if (day < 1 || day > daysInMonth) {
            return { empty: true, weekend: weekday === 0 || weekday === 6 };
        }

        const isStart = selectedRange && day === 26;
        const isEnd = selectedRange && day === 30;
        return {
            text: String(day),
            weekend: weekday === 0 || weekday === 6,
            selected: Boolean(isStart || isEnd),
            rangeStart: Boolean(isStart),
            rangeMid: Boolean(selectedRange && day > 26 && day < 30),
            rangeEnd: Boolean(isEnd),
        };
    });
}

function cellsForValues(values: string[], selectedIndexes: number[] = [], middleIndexes: number[] = [], disabled = false) {
    const start = selectedIndexes[0];
    const end = selectedIndexes[1];
    return values.map((text, index) => ({
        text,
        selected: selectedIndexes.includes(index),
        rangeStart: index === start,
        rangeMid: middleIndexes.includes(index),
        rangeEnd: index === end,
        disabled,
    }));
}

function dateRangeCalendarTables(view: DateRangePickerView) {
    if (view === 'Week View') {
        return [
            calendarCellsTable('january-2021', monthCells(2021, 0, true), 7, true),
            calendarCellsTable('february-2021', monthCells(2021, 1), 7, true),
        ];
    }
    if (view === 'Year View') {
        const months = [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Nov', 'Oct', 'Dec' ];
        return [
            calendarCellsTable('months-start', cellsForValues(months, [ 0, 3 ], [ 1, 2 ]), 4),
            calendarCellsTable('months-end', cellsForValues(months), 4),
        ];
    }
    if (view === 'Decade View') {
        return [
            calendarCellsTable('years-start', cellsForValues(
                Array.from({ length: 10 }, (_, index) => String(2020 + index)),
                [ 0, 3 ],
                [ 1, 2 ],
            ), 4),
            calendarCellsTable('years-end', cellsForValues(Array.from({ length: 10 }, (_, index) => String(2030 + index))), 4),
        ];
    }
    return [
        calendarCellsTable('decades-start', cellsForValues(
            Array.from({ length: 10 }, (_, index) => String(2000 + index * 10)),
            [ 0, 3 ],
            [ 1, 2 ],
        ), 4),
        calendarCellsTable('decades-end', cellsForValues(
            Array.from({ length: 10 }, (_, index) => String(2100 + index * 10)),
            [],
            [],
            true,
        ), 4),
    ];
}

export function DateRangeCalendarExample({ view }: { view: DateRangePickerView }) {
    const tables = dateRangeCalendarTables(view);

    return (
        <MultiViewCalendar
            data-figma-name="DateRangePicker View"
            data-figma-component="DateRangePicker View"
            data-figma-variant={`View=${view}`}
            calendarView={calendarViewValues[view]}
            calendarTitleText="January 2021"
            orientation="horizontal"
            style={{ width: 614 }}
        >
            {tables.map((table, index) => (
                <div
                    key={`calendar-side-${index}`}
                    data-figma-name={index === 0 ? 'Left Side' : 'Right Side'}
                    style={{ width: 288, display: 'flex', justifyContent: 'center' }}
                >
                    {table}
                </div>
            ))}
        </MultiViewCalendar>
    );
}

export type {
    DateRangePickerFillMode,
    DateRangePickerInputState,
    DateRangePickerSize,
    DateRangePickerView,
};
