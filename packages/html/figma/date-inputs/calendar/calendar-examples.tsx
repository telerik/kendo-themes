import type { ReactNode } from 'react';
import type { KendoCalendarCellProps, KendoCalendarCellState } from '../../../src/calendar';
import {
    Calendar,
    CalendarCaptionCell,
    CalendarCell,
    CalendarHeaderTemplate,
    CalendarInfinite,
    CalendarInfiniteTable,
    CalendarNavigation,
    CalendarTable,
    CalendarTableHead,
    CalendarTableRow,
    CalendarTitle,
    CalendarTbody,
} from '../../../src/calendar';

export const weekdayLabels = [ 'SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA' ];
export const monthLabels = [ 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec' ];

export const calendarViews = [
    { label: 'Week View', calendarView: 'month', title: 'January 2021' },
    { label: 'Year View', calendarView: 'year', title: '2021' },
    { label: 'Decade View', calendarView: 'decade', title: '2020 - 2029' },
    { label: 'Century View', calendarView: 'century', title: '2000 - 2099' },
] as const;

export type CalendarPublicView = (typeof calendarViews)[number];
export type CalendarCellView = 'Day' | 'Month' | 'Year' | 'Decade';
export type CalendarCellState =
    | 'Default'
    | 'Current'
    | 'Hover'
    | 'Focus'
    | 'Selected'
    | 'Date Range Selected'
    | 'Prev-Next Month'
    | 'Prev-Next Month Selected'
    | 'Disabled'
    | 'Weekend';

const calendarCellStates: Record<
    CalendarCellState,
    Pick<KendoCalendarCellProps, 'today' | 'weekend' | 'showOtherMonth' | 'rangeMid'> & KendoCalendarCellState
> = {
    Default: {},
    Current: { today: true },
    Hover: { hover: true },
    Focus: { focus: true },
    Selected: { selected: true },
    'Date Range Selected': { rangeMid: true },
    'Prev-Next Month': { showOtherMonth: true },
    'Prev-Next Month Selected': { showOtherMonth: true, selected: true },
    Disabled: { disabled: true },
    Weekend: { weekend: true },
};

const calendarCellVariants: Record<CalendarCellView, { calendarView: CalendarPublicView['calendarView']; text: string }> = {
    Day: { calendarView: 'month', text: '18' },
    Month: { calendarView: 'year', text: 'Jan' },
    Year: { calendarView: 'decade', text: '2021' },
    Decade: { calendarView: 'century', text: '2000' },
};

const fullNavigationItems: Record<CalendarPublicView['calendarView'], string[]> = {
    month: [ 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', '2021', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul' ],
    year: Array.from({ length: 11 }, (_, index) => String(2016 + index)),
    decade: Array.from({ length: 11 }, (_, index) => String(1970 + index * 10)),
    century: Array.from({ length: 11 }, (_, index) => String(1500 + index * 100)),
};

const fullNavigationMarkers: Record<CalendarPublicView['calendarView'], Record<string, string>> = {
    month: { '2021': 'marker' },
    year: { '2021': 'marker' },
    decade: { '2020': 'marker' },
    century: { '2000': 'marker' },
};

const weekDays = [ ...Array(5).fill(null), ...Array.from({ length: 31 }, (_, index) => index + 1), ...Array(6).fill(null) ];

function monthRows(disabled = false) {
    return Array.from({ length: 6 }, (_, row) => (
        <CalendarTableRow key={`week-${row}`}>
            {weekDays.slice(row * 7, row * 7 + 7).map((day, column) => (
                <CalendarCell
                    key={`${row}-${column}`}
                    {...(day === null
                        ? { empty: true }
                        : {
                            text: String(day),
                            weekend: column === 0 || column === 6,
                            disabled,
                        })}
                />
            ))}
        </CalendarTableRow>
    ));
}

function periodRows(values: string[], columns = 4, disabled = false, keyPrefix = 'period') {
    return Array.from({ length: Math.ceil(values.length / columns) }, (_, row) => {
        const rowValues = values.slice(row * columns, row * columns + columns);
        return (
            <CalendarTableRow key={`${keyPrefix}-row-${row}`}>
                {rowValues.map((text, column) => (
                    <CalendarCell key={`${keyPrefix}-${row}-${column}`} text={text} disabled={disabled} />
                ))}
                {Array.from({ length: Math.max(0, columns - rowValues.length) }, (_, index) => (
                    <CalendarCell key={`${keyPrefix}-empty-${row}-${index}`} empty />
                ))}
            </CalendarTableRow>
        );
    });
}

function periodCaption(caption: string, columns = 4) {
    return (
        <CalendarTableRow key={`${caption}-caption`} aria-hidden="true">
            <CalendarCaptionCell scope="col" colSpan={columns} text={caption} />
        </CalendarTableRow>
    );
}

function fullCalendarRows(calendarView: CalendarPublicView['calendarView'], disabled: boolean) {
    if (calendarView === 'month') {
        return (
            <>
                <colgroup>{weekdayLabels.map((_, index) => <col key={index} />)}</colgroup>
                <CalendarTbody>{monthRows(disabled)}</CalendarTbody>
            </>
        );
    }

    const periods = calendarView === 'year'
        ? [
            { caption: '2021', values: monthLabels },
            { caption: '2022', values: monthLabels },
        ]
        : calendarView === 'decade'
            ? [
                { caption: '2020 - 2029', values: Array.from({ length: 10 }, (_, index) => String(2020 + index)) },
                { caption: '2030 - 2039', values: Array.from({ length: 10 }, (_, index) => String(2030 + index)) },
            ]
            : [
                { caption: '2000 - 2099', values: Array.from({ length: 10 }, (_, index) => String(2000 + index * 10)) },
                { caption: '2100 - 2199', values: Array.from({ length: 10 }, (_, index) => String(2100 + index * 10)) },
            ];

    return (
        <>
            <colgroup>{Array.from({ length: 4 }, (_, index) => <col key={index} />)}</colgroup>
            <CalendarTbody>
                {periods.flatMap(({ caption, values }, index) => [
                    periodCaption(caption),
                    ...periodRows(values, 4, disabled, `${calendarView}-${index}`),
                ])}
            </CalendarTbody>
        </>
    );
}

export function CalendarViewExample({ view, state }: { view: CalendarPublicView; state: 'Normal' | 'Disabled' }) {
    const disabled = state === 'Disabled';
    const marker = fullNavigationMarkers[view.calendarView];

    return (
        <CalendarInfinite
            data-figma-component="Calendar"
            data-figma-variant={`View=${view.label}, State=${state}`}
            calendarView={view.calendarView}
            calendarTitleText={view.title}
            showWeekdays={view.calendarView === 'month'}
            calendarWeekdays={weekdayLabels}
            showNavigationButtons={false}
            navigationItems={fullNavigationItems[view.calendarView]}
            navigationMarkerConfig={marker}
        >
            {fullCalendarRows(view.calendarView, disabled)}
        </CalendarInfinite>
    );
}

export function CalendarCellExample({ view, state }: { view: CalendarCellView; state: CalendarCellState }) {
    const variant = calendarCellVariants[view];

    return (
        <Calendar calendarView={variant.calendarView} showCalendarHeader={false} style={{ visibility: 'hidden' }}>
            <CalendarTable>
                <CalendarTableRow>
                    <CalendarCell
                        data-figma-component="Calendar Cell"
                        data-figma-component-part=".k-calendar-td"
                        data-figma-variant={`View=${view}, State=${state}`}
                        text={variant.text}
                        style={{ visibility: 'visible' }}
                        {...calendarCellStates[state]}
                    />
                </CalendarTableRow>
            </CalendarTable>
        </Calendar>
    );
}

function headerButtonMetadata(content: string, state: 'Normal' | 'Hover', themeColor = 'Base') {
    return {
        'data-figma-name': 'Button',
        'data-figma-instance': 'Button',
        'data-figma-instance-variant': `Size=Small, Fill Mode=Flat, Theme Color=${themeColor}, Content=${content}, State=${state}`,
    };
}

export function CalendarHeaderExample({ state }: { state: 'Normal' | 'Hover' }) {
    const hover = state === 'Hover';
    const todayButtonProps = {
        calendarTodayText: 'Today',
        ...headerButtonMetadata('Icon & Text', 'Normal'),
    };

    return (
        <CalendarHeaderTemplate
            data-figma-component="Calendar Header"
            data-figma-component-part=".k-calendar-header"
            data-figma-variant={`State=${state}`}
            calendarView="month"
            calendarTitleText="January 2021"
            showNavigationButtons
            showToday
            size="small"
            titleButtonProps={{
                ...headerButtonMetadata('Icon & Text', state, 'Primary'),
                hover,
            }}
            previousButtonProps={{
                ...headerButtonMetadata('Icon Only', state),
                hover,
            }}
            todayButtonProps={todayButtonProps}
            nextButtonProps={{
                ...headerButtonMetadata('Icon Only', state),
                hover,
            }}
        />
    );
}

function navigationItems(
    labels: string[],
    markerText?: string,
    itemIdentity?: {
        'data-figma-component'?: string;
        'data-figma-name'?: string;
        'data-figma-component-part'?: string;
        'data-figma-variant'?: string;
    },
) {
    return labels.map((text, index) => (
        <li key={`${text}-${index}`} {...(index === 0 ? itemIdentity : undefined)}>
            <span className={text === markerText ? 'k-calendar-navigation-marker' : undefined}>{text}</span>
        </li>
    ));
}

function navigationHost(
    children: ReactNode,
    height: number,
    calendarProps: {
        'data-figma-component'?: string;
        'data-figma-name'?: string;
        'data-figma-component-part'?: string;
        'data-figma-variant'?: string;
    } = {},
) {
    return (
        <Calendar style={{ visibility: 'hidden' }}>
            <div style={{ display: 'flex', alignItems: 'stretch', height, visibility: 'visible' }}>
                <CalendarNavigation {...calendarProps}>{children}</CalendarNavigation>
            </div>
        </Calendar>
    );
}

export function CalendarNavigationExample({ state }: { state: 'Normal' | 'Hover' }) {
    return (
        navigationHost(
            navigationItems(
                [ 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', '2021', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul' ],
                '2021',
            ),
            288,
            {
                'data-figma-component': 'Navigation',
                'data-figma-component-part': '.k-calendar-navigation',
                'data-figma-variant': `State=${state}`,
            },
        )
    );
}

export function CalendarNavigationContentExample({ state }: { state: 'Normal' | 'Hover' | 'Disabled' | 'Group Marker' }) {
    const item = state === 'Group Marker' ? '2021' : 'Apr';
    const marker = state === 'Group Marker';

    return (
        <div style={{ display: 'flex', height: 36, isolation: 'isolate' }}>
            <CalendarNavigation>
                {navigationItems([ item ], marker ? item : undefined, {
                    'data-figma-component': 'Navigation Content',
                    'data-figma-component-part': '.k-calendar-navigation li',
                    'data-figma-variant': `State=${state}`,
                })}
            </CalendarNavigation>
        </div>
    );
}

function calendarBodyRows(view: CalendarPublicView['calendarView']) {
    if (view === 'month') {
        return monthRows();
    }
    if (view === 'year') {
        return [ periodCaption('2021'), ...periodRows(monthLabels, 4, false, 'body-year') ];
    }
    if (view === 'decade') {
        return [
            periodCaption('2020 - 2029'),
            ...periodRows(Array.from({ length: 10 }, (_, index) => String(2020 + index)), 4, false, 'body-decade'),
        ];
    }
    return [
        periodCaption('2000 - 2099'),
        ...periodRows(Array.from({ length: 10 }, (_, index) => String(2000 + index * 10)), 4, false, 'body-century'),
    ];
}

export function CalendarBodyExample({ view }: { view: CalendarPublicView }) {
    const bodyView = `${view.calendarView[0].toUpperCase()}${view.calendarView.slice(1)}`;

    return (
        <Calendar
            calendarTitleText={view.title}
            calendarView={view.calendarView}
            style={{ visibility: 'hidden' }}
        >
            <CalendarTable
                data-figma-component="Calendar Body"
                data-figma-component-part=".k-calendar-table"
                data-figma-variant={`View=${bodyView}`}
                showTableHead={view.calendarView === 'month'}
                style={{ visibility: 'visible' }}
            >
                {calendarBodyRows(view.calendarView)}
            </CalendarTable>
        </Calendar>
    );
}

export function BaseCalendarHeader() {
    return (
        <CalendarHeaderTemplate
            data-figma-component="_Base Calendar Header"
            data-figma-name="_Base Calendar Header"
            data-figma-component-part=".k-calendar-header"
            calendarView="month"
            calendarTitleText="January 2021"
            showNavigationButtons
            showToday
            size="small"
        />
    );
}

export function BaseMonthYearDecadeHeader() {
    return (
        <CalendarTitle
            data-figma-component="_Base Month-Year-Decade Header"
            data-figma-name="_Base Month-Year-Decade Header"
            data-figma-component-part=".k-calendar-title"
            calendarTitleText="February 2021"
            size="medium"
        />
    );
}

export function BaseWeekDays() {
    return (
        <Calendar calendarView="month" showCalendarHeader={false}>
            <CalendarInfiniteTable className="k-calendar-weekdays" tableRole="table">
                <colgroup>{weekdayLabels.map((_, index) => <col key={index} />)}</colgroup>
                <CalendarTableHead
                    data-figma-component="_Base Week Days"
                    data-figma-name="_Base Week Days"
                    data-figma-component-part=".k-calendar-thead"
                    cellsText={weekdayLabels}
                />
            </CalendarInfiniteTable>
        </Calendar>
    );
}

export function BaseCalendarNavigation() {
    return navigationHost(
        navigationItems(
            [ 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', '2021', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul' ],
            '2021',
        ),
        288,
        {
            'data-figma-component': '_Base Calendar Navigation ',
            'data-figma-name': '_Base Calendar Navigation ',
            'data-figma-component-part': '.k-calendar-navigation',
        },
    );
}

export function BaseNavigationContent() {
    return (
        <div style={{ display: 'flex', height: 36, isolation: 'isolate' }}>
            <CalendarNavigation>
                <li
                    data-figma-component="_Base Navigation Content"
                    data-figma-name="_Base Navigation Content"
                    data-figma-component-part=".k-calendar-navigation li"
                >
                    <span>Apr</span>
                </li>
            </CalendarNavigation>
        </div>
    );
}

function baseCalendarTable({
    name,
    view,
    title,
    children,
}: {
    name: string;
    view: CalendarPublicView['calendarView'];
    title: string;
    children: ReactNode;
}) {
    return (
        <Calendar calendarTitleText={title} calendarView={view} style={{ visibility: 'hidden' }}>
            <CalendarTable
                data-figma-component={name}
                data-figma-name={name}
                data-figma-component-part=".k-calendar-table"
                style={{ visibility: 'visible' }}
            >
                {children}
            </CalendarTable>
        </Calendar>
    );
}

export function BaseCalendarBody({ view }: { view: 'Week' | 'Year View' | 'Decade View' | 'Century View' }) {
    if (view === 'Week') {
        return baseCalendarTable({
            name: '_Base Body Week',
            view: 'month',
            title: 'January 2021',
            children: periodRows(Array.from({ length: 42 }, (_, index) => String(index)), 7, false, 'base-week'),
        });
    }
    if (view === 'Year View') {
        return baseCalendarTable({
            name: '_Base Body Year View',
            view: 'year',
            title: '2021',
            children: periodRows(monthLabels, 4, false, 'base-year'),
        });
    }
    if (view === 'Decade View') {
        return baseCalendarTable({
            name: '_Base Body Decade View',
            view: 'decade',
            title: '2020 - 2029',
            children: periodRows(Array.from({ length: 10 }, (_, index) => String(2020 + index)), 4, false, 'base-decade'),
        });
    }
    return baseCalendarTable({
        name: '_Base Body Century View',
        view: 'century',
        title: '2000 - 2099',
        children: periodRows([ '2000', '2010', '2020', '2030', '2040', '2050', '2060', '2070', '2080', '2090' ], 4, false, 'base-century'),
    });
}

export function BaseCalendarCell({ group, size }: { group: '_Base Date Text' | '_Base Month-Year-Decade Text'; size: 'Small' | 'Medium' | 'Large' }) {
    const calendarSize = { Small: 'small', Medium: 'medium', Large: 'large' } as const;
    const nativeSize = calendarSize[size];
    const isDate = group === '_Base Date Text';
    const calendarView = isDate ? 'month' : 'year';
    const text = isDate ? '18' : 'Jan';

    return (
        <Calendar calendarView={calendarView} size={nativeSize} showCalendarHeader={false} style={{ visibility: 'hidden' }}>
            <CalendarTable>
                <CalendarTableRow>
                    <CalendarCell
                        data-figma-component={group}
                        data-figma-name={group}
                        data-figma-component-part=".k-calendar-td"
                        data-figma-variant={`Size=${size}`}
                        text={text}
                        style={{ visibility: 'visible' }}
                    />
                </CalendarTableRow>
            </CalendarTable>
        </Calendar>
    );
}
