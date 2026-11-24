import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { SegmentedControl, SegmentedControlButton } from '../../../src/segmented-control';
import {
    Scheduler,
    SchedulerBody,
    SchedulerCell,
    SchedulerContent,
    SchedulerEvent,
    SchedulerGroup,
    SchedulerHead,
    SchedulerRow,
    SchedulerTask,
    SchedulerToolbar,
} from '../../../src/scheduler';
import type { KendoSchedulerProps } from '../../../src/scheduler';

type SchedulerView = NonNullable<KendoSchedulerProps['view']>;

type SceneEvent = { day?: number; span?: number; lane?: number; start?: number; end?: number; minHeight?: number };

const componentName = 'Scheduler Cell';

export const cellVariants = [
    { type: 'Text', state: 'Normal' },
    { type: 'Task', state: 'Normal' },
    { type: 'Time', state: 'Normal' },
    { type: 'Day of week', state: 'Normal' },
    { type: 'Day + Date', state: 'Normal' },
    { type: 'Slot', state: 'Normal' },
    { type: 'Text', state: 'Selected' },
    { type: 'Slot', state: 'Selected' },
];

const hiddenStyle = { position: 'absolute' as const, left: 0, top: 0, visibility: 'hidden' as const };

const hiddenLayer = (visible: boolean) => visible ? {} : {
    'data-figma-hidden': '',
    'data-fk-preserve-hidden': '',
    'aria-hidden': true,
    style: hiddenStyle,
};

function renderCellAlternatives(type: string) {
    return (
        <>
            <div
                className="fk-scheduler-cell-slot-content"
                data-figma-name="Slot"
                data-figma-bool="Show Slot"
                {...hiddenLayer(type === 'Slot')}
                style={type === 'Slot' ? { display: 'flow-root' } : hiddenStyle}
            >
                <strong className="k-scheduler-agendaday" data-figma-name="Day" data-figma-text="Day Text">21</strong>
                <em className="k-scheduler-agendaweek" data-figma-name="Week Day" data-figma-text="Week Text">Day</em>
                <span className="k-scheduler-agendadate" data-figma-name="Month Year" data-figma-text="Month Year Text">Month Year</span>
            </div>
            <div
                data-figma-name="Text"
                data-figma-bool="Show Text"
                {...hiddenLayer(type === 'Text')}
            >
                <span className="k-link k-nav-day" data-figma-name="Text" data-figma-text="Scheduler Cell Text">Text</span>
            </div>
            <div
                data-figma-name="Time"
                data-figma-bool="Show Time"
                {...hiddenLayer(type === 'Time')}
            >
                <span data-figma-name="Text" data-figma-text="Time">all day</span>
            </div>
            <div
                data-figma-name="Day + Date"
                data-figma-bool="Show Day + Date"
                {...hiddenLayer(type === 'Day of week' || type === 'Day + Date')}
            >
                <div data-figma-name="Day of week" data-figma-bool="Show Day of week">
                    <span className="k-scheduler-date-day" data-figma-name="Monday" data-figma-text="Day of week">Monday</span>
                </div>
                <div
                    data-figma-name="Date"
                    data-figma-bool="Show Date"
                    {...hiddenLayer(type === 'Day + Date')}
                >
                    <span className="k-link k-nav-day" data-figma-name="00" data-figma-text="Date">00</span>
                </div>
            </div>
            <div
                data-figma-name="Task"
                data-figma-bool="Show Task"
                {...hiddenLayer(type === 'Task')}
            >
                <SchedulerTask text="Text" recurring showMark={false} />
            </div>
        </>
    );
}

export function renderSchedulerCell({ type, state }: { type: string; state: string }) {
    const view: SchedulerView = type === 'Slot'
        ? 'agenda'
        : type === 'Time' || type === 'Day + Date'
            ? 'week'
            : 'month';
    const cellType = type === 'Time'
        ? [ 'heading', 'side' ]
        : type === 'Day of week' || type === 'Day + Date'
            ? [ 'heading' ]
            : type === 'Slot'
                ? [ 'group', 'slot' ]
                : [ 'slot' ];
    const cell = (
        <SchedulerCell
            as="div"
            cellType={cellType}
            className={`fk-scheduler-cell-root${state === 'Selected' ? ' k-selected' : ''}${type === 'Slot' ? ' k-scheduler-datecolumn' : ''}`}
            allDay={type === 'Time'}
            style={{ width: 160 }}
            data-figma-name="_Base Scheduler Cell"
        >
            {renderCellAlternatives(type)}
        </SchedulerCell>
    );
    return (
        <Scheduler
            key={`${type}-${state}`}
            layout="flex"
            view={view}
            data-figma-component={componentName}
            data-figma-variant={`Type=${type}, State=${state}`}
            data-figma-component-part=".fk-scheduler-cell-root"
        >
            {type === 'Slot' ? (
                <SchedulerBody as="div">
                    <SchedulerContent>
                        <SchedulerRow style={{ position: 'relative', width: 160 }}>
                            {cell}
                        </SchedulerRow>
                    </SchedulerContent>
                </SchedulerBody>
            ) : (
                <SchedulerContent>
                    <SchedulerRow style={{ position: 'relative', width: 160 }}>
                        {cell}
                    </SchedulerRow>
                </SchedulerContent>
            )}
        </Scheduler>
    );
}

const schedulerViews = [
    { key: 'Day', label: 'Day' },
    { key: 'Week', label: 'Week' },
    { key: 'WorkWeek', label: 'Workweek' },
    { key: 'Month', label: 'Month' },
    { key: 'Timeline', label: 'Timeline' },
    { key: 'Agenda', label: 'Agenda' },
];

export function renderSchedulerToolbar(activeView: string, date: string) {
    return (
        <SchedulerToolbar>
            <Button themeColor="primary" icon="plus" aria-label="Add new event">New Event</Button>
            <Button fillMode="flat">Today</Button>
            <ButtonGroup fillMode="flat">
                <Button icon="chevron-left" fillMode="flat" aria-label="Navigate to previous period" />
                <Button icon="chevron-right" fillMode="flat" aria-label="Navigate to next period" />
            </ButtonGroup>
            <Button icon="calendar" className="k-nav-current" fillMode="flat" aria-live="polite">
                {date}
            </Button>
            <span className="k-spacer" />
            <SegmentedControl className="k-scheduler-views">
                {schedulerViews.map(({ key, label }) => (
                    <SegmentedControlButton key={key} selected={key === activeView}>
                        {label}
                    </SegmentedControlButton>
                ))}
            </SegmentedControl>
        </SchedulerToolbar>
    );
}

export function renderSchedulerFooter() {
    return (
        <SchedulerToolbar footer>
            <Button icon="calendar" className="k-scheduler-fullday">Show Full Day</Button>
        </SchedulerToolbar>
    );
}

export const eventSizes = [ '25px', '40 - 25px', '>40px', '24-12px' ];

export const eventStates = [ 'Normal', 'Hover', 'Focused', 'Recurring' ];

export function renderEventCell(state: string, size: string) {
    const heights: Record<string, number> = { '25px': 25, '40 - 25px': 39, '>40px': 45, '24-12px': 12 };
    const height = heights[size];
    return (
        <Scheduler
            key={`${state}-${size}`}
            layout="flex"
            view="week"
            data-figma-component="Event Cell"
            data-figma-variant={`State=${state}, Size=${size}`}
            data-figma-component-part=".fk-event-cell-root"
        >
            <SchedulerContent>
                <SchedulerEvent
                    className="fk-event-cell-root"
                    title="Event"
                    {...(size === '>40px' ? { time: '10:00AM–10:30AM' } : {})}
                    {...(state === 'Recurring' ? { recurring: 'recurring' as const } : {})}
                    hover={state === 'Hover'}
                    focus={state === 'Focused'}
                    style={{ position: 'relative', width: 144.25, height }}
                />
            </SchedulerContent>
        </Scheduler>
    );
}

export function renderMoreEventsButton(state: string) {
    return (
        <div
            key={state}
            data-figma-component="Button - More Events"
            data-figma-variant={`State=${state}`}
            style={{ width: 119, height: 26 }}
        >
            <Button
                data-figma-instance="Button"
                data-figma-name="Button"
                className="k-more-events"
                size="xsmall"
                fillMode="flat"
                themeColor="primary"
                hover={state === 'Hover'}
                focus={state === 'Focus'}
                aria-label="2 more events"
                style={{ width: '100%', height: '100%' }}
            >
                2 more
            </Button>
        </div>
    );
}

export function renderAgendaRow(hover: boolean) {
    const state = hover ? 'Hover' : 'Normal';
    return (
        <Scheduler
            key={state}
            layout="flex"
            view="agenda"
            data-figma-component-part=".fk-agenda-row"
        >
            <SchedulerContent>
                <SchedulerRow
                    className={`fk-agenda-row${hover ? ' k-hover' : ''}`}
                    style={{ position: 'relative', width: 320, flex: 'none' }}
                >
                    <SchedulerCell as="div" cellType={[ 'slot' ]} style={{ width: 160 }}>
                        <span className="k-link k-nav-day">Text</span>
                    </SchedulerCell>
                    <SchedulerCell as="div" cellType={[ 'slot' ]} style={{ width: 160 }}>
                        <SchedulerTask text="Text" recurring showMark={false} />
                    </SchedulerCell>
                </SchedulerRow>
            </SchedulerContent>
        </Scheduler>
    );
}

const schedulerDayNames = [ 'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday' ];

function schedulerFrame(view: string, date: string, sourceView: SchedulerView, children: React.ReactNode, height = 370) {
    return (
        <Scheduler
            key={view}
            layout="flex"
            view={sourceView}
            style={{ width: 1037, height }}
            toolbar={renderSchedulerToolbar(view, date)}
            footer={renderSchedulerFooter()}
            data-figma-component="Scheduler"
            data-figma-variant={`View=${view}`}
        >
            {children}
        </Scheduler>
    );
}

function schedulerFlexCell(
    cellType: string[],
    children?: React.ReactNode,
    style: React.CSSProperties = {},
    props: Record<string, unknown> = {},
) {
    return (
        <SchedulerCell
            as="div"
            cellType={cellType}
            style={{ flex: '1 1 0%', ...style }}
            {...props}
        >
            {children}
        </SchedulerCell>
    );
}

function renderSceneEvent(event: SceneEvent, key: number, allDayEvent = false, time?: string) {
    return (
        <SchedulerEvent
            key={key}
            title="Event"
            time={time}
            allDayEvent={allDayEvent}
            resizable="none"
            data-fk-scheduler-event={JSON.stringify({ minHeight: 25, ...event })}
            style={{ position: 'absolute' }}
        />
    );
}

function eventLayer(children: React.ReactNode, month = false) {
    return (
        <div
            className="fk-scheduler-events"
            data-fk-scheduler-events=""
            style={{
                position: 'absolute', inset: 0, pointerEvents: 'none',
                padding: 1, paddingTop: month ? 'var(--kendo-spacing-1)' : 1, rowGap: 1,
            }}
        >
            {children}
        </div>
    );
}

function renderCalendarHeader(
    dates: { day: string; date: string }[],
    sideWidth: number,
    allDayHeight: number,
    allDayEvents: SceneEvent[],
) {
    const sideContentWidth = sideWidth - 21;
    const headerHeight = 49;
    return (
        <SchedulerHead
            as="div"
            style={{ flex: '0 0 auto', position: 'relative' }}
        >
            <SchedulerGroup style={{ flex: 'none', width: '100%' }}>
                <SchedulerRow style={{ flex: 'none', width: '100%', height: headerHeight }}>
                    {schedulerFlexCell([ 'side' ], undefined, { flex: `0 0 ${sideContentWidth}px`, width: sideContentWidth })}
                    {dates.map(({ day, date }) => (
                        <SchedulerCell
                            key={`${day}-${date}`}
                            as="div"
                            cellType={[ 'heading' ]}
                            dayText={day}
                            text={date}
                            style={{ flex: '1 1 0%' }}
                        />
                    ))}
                </SchedulerRow>
                <SchedulerRow
                    data-fk-scheduler-region="all-day"
                    data-fk-scheduler-min-height={allDayHeight}
                    style={{ flex: 'none', width: '100%', minHeight: allDayHeight, position: 'relative' }}
                >
                    {schedulerFlexCell([ 'heading', 'side' ], 'all day', {
                        flex: `0 0 ${sideContentWidth}px`,
                        width: sideContentWidth,
                    }, { allDay: true })}
                    {dates.map(({ day, date }, index) => (
                        <SchedulerCell
                            key={`all-day-${day}-${date}`}
                            as="div"
                            cellType={[ 'slot' ]}
                            data-fk-scheduler-day={index}
                            style={{ flex: '1 1 0%' }}
                        />
                    ))}
                    {eventLayer(allDayEvents.map((event, index) => renderSceneEvent(event, index, true)))}
                </SchedulerRow>
            </SchedulerGroup>
        </SchedulerHead>
    );
}

function renderTimeRows(dayCount: number, sideWidth: number, currentTime = false, timedEvent = false) {
    const sideContentWidth = sideWidth - 21;
    const renderHour = (hour: string, start: number) => (
        <SchedulerRow key={hour} style={{ flex: 'none', width: '100%', height: 90 }}>
            {schedulerFlexCell(
                [ 'heading', 'side', 'major' ],
                hour,
                { flex: `0 0 ${sideContentWidth}px`, width: sideContentWidth },
            )}
            <SchedulerGroup style={{ flex: '1 1 0%', flexDirection: 'column', width: 'auto' }}>
                {[ 0, 1 ].map((halfHour) => (
                    <SchedulerRow
                        key={`${hour}-${halfHour}`}
                        className={halfHour === 0 ? 'k-middle-row' : undefined}
                        style={{ flex: 'none', width: '100%', height: 45 }}
                    >
                        {Array.from({ length: dayCount }, (_, index) => (
                            <SchedulerCell
                                key={`${hour}-${halfHour}-${index}`}
                                as="div"
                                cellType={[ 'slot' ]}
                                data-fk-scheduler-day={index}
                                data-fk-scheduler-start={start + halfHour * 30}
                                data-fk-scheduler-end={start + (halfHour + 1) * 30}
                                style={{ flex: '1 1 0%' }}
                            />
                        ))}
                    </SchedulerRow>
                ))}
            </SchedulerGroup>
        </SchedulerRow>
    );
    return (
        <SchedulerBody as="div" style={{ flex: '1 1 auto', minHeight: 0, width: '100%' }}>
            <SchedulerContent
                data-fk-scheduler-region="time"
                data-fk-scheduler-now={currentTime ? 8 * 60 + 35 : undefined}
                style={{ height: '100%', minHeight: 0, width: '100%' }}
            >
                {renderHour('8:00 AM', 480)}
                {renderHour('9:00 AM', 540)}
                {eventLayer(timedEvent
                    ? renderSceneEvent({ day: 1, start: 480, end: 540 }, 0, false, '8:00AM–9:00AM') : null)}
                {currentTime && (
                    <div
                        className="k-current-time"
                        aria-hidden="true"
                        data-fk-scheduler-now-line=""
                        style={{ position: 'absolute' }}
                    />
                )}
            </SchedulerContent>
            {currentTime && (
                <div
                    className="k-current-time k-current-time-arrow-right"
                    aria-hidden="true"
                    data-fk-scheduler-now-arrow=""
                    style={{ position: 'absolute' }}
                />
            )}
        </SchedulerBody>
    );
}

function renderCalendarView(
    view: string,
    date: string,
    sourceView: SchedulerView,
    dates: { day: string; date: string }[],
    sideWidth: number,
    allDayEvents: SceneEvent[],
    options: { allDayHeight?: number; currentTime?: boolean; timedEvent?: boolean } = {},
) {
    return schedulerFrame(
        view,
        date,
        sourceView,
        <>
            {renderCalendarHeader(dates, sideWidth, options.allDayHeight ?? 106, allDayEvents)}
            {renderTimeRows(dates.length, sideWidth, options.currentTime, options.timedEvent)}
        </>,
    );
}

function renderMonthView() {
    const monthRows = [
        [ '30', '31', '01', '02', '03', '04', '05' ],
        [ '06', '07', '08', '09', '10', '11', '12' ],
        [ '13', '14', '15', '16', '17', '18', '19' ],
    ];
    const monthEvents = [
        { row: 0, day: 4 },
        { row: 0, day: 5 },
        { row: 1, day: 1 },
        { row: 1, day: 2 },
        { row: 1, day: 3 },
        { row: 1, day: 4 },
        { row: 1, day: 5 },
        { row: 1, day: 1, lane: 1 },
    ];

    return schedulerFrame(
        'Month',
        'June 2026',
        'month',
        <>
            <SchedulerHead as="div" style={{ flex: '0 0 37px', height: 37 }}>
                <SchedulerRow style={{ flex: 'none', width: '100%', height: 37 }}>
                    {schedulerDayNames.map((day) => (
                        <SchedulerCell key={day} as="div" cellType={[ 'heading' ]} style={{ flex: '1 1 0%' }}>
                            {day}
                        </SchedulerCell>
                    ))}
                </SchedulerRow>
            </SchedulerHead>
            <SchedulerBody as="div" style={{ flex: '1 1 auto', minHeight: 0, width: '100%' }}>
                <SchedulerContent style={{ position: 'relative', height: 213, width: '100%' }}>
                    {monthRows.map((dates, rowIndex) => (
                        <SchedulerRow
                            key={`month-week-${rowIndex}`}
                            data-fk-scheduler-region="month"
                            style={{ flex: 'none', width: '100%', position: 'relative' }}
                        >
                            {dates.map((day, dayIndex) => (
                                <SchedulerCell
                                    key={`${rowIndex}-${day}`}
                                    as="div"
                                    cellType={[ 'slot' ]}
                                    text={day}
                                    data-fk-scheduler-day={dayIndex}
                                    style={{ flex: '1 1 0%' }}
                                />
                            ))}
                            {eventLayer(
                                <>
                                    {monthEvents.filter(({ row }) => row === rowIndex)
                                        .map(({ day, lane }, index) => renderSceneEvent({ day, lane }, index))}
                                    {rowIndex < 2 && (
                                        <Button
                                            className="k-more-events"
                                            size="xsmall"
                                            fillMode="flat"
                                            themeColor="primary"
                                            aria-label="2 more events"
                                            data-fk-scheduler-event={JSON.stringify({ day: rowIndex === 0 ? 4 : 3, lane: 1 })}
                                        >
                                            2 more
                                        </Button>
                                    )}
                                </>,
                                true,
                            )}
                        </SchedulerRow>
                    ))}
                </SchedulerContent>
            </SchedulerBody>
        </>,
    );
}

function renderTimelineView() {
    const hours = [ '8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM', '5:00 PM', '6:00 PM' ];
    const events = [
        { start: 720, end: 840, lane: 0 },
        { start: 810, end: 960, lane: 1 },
        { start: 900, end: 1140, lane: 2 },
        { start: 900, end: 1140, lane: 4 },
        { start: 720, end: 1140, lane: 3 },
    ];

    return schedulerFrame(
        'Timeline',
        'June 21',
        'timeline',
        <>
            <SchedulerHead as="div" style={{ flex: '0 0 176px', height: 176 }}>
                <SchedulerRow style={{ flex: 'none', width: '100%', height: 45 }}>
                    {schedulerFlexCell([ 'side' ], undefined, { flex: '0 0 85px', width: 85 })}
                    {schedulerFlexCell([ 'group' ], undefined, { flex: '0 0 908px', width: 908 })}
                </SchedulerRow>
                <SchedulerRow style={{ flex: 'none', width: '100%', height: 45 }}>
                    {schedulerFlexCell([ 'side' ], undefined, { flex: '0 0 85px', width: 85 })}
                    <SchedulerCell
                        as="div"
                        cellType={[ 'group' ]}
                        style={{ flex: '0 0 939px', width: 939 }}
                    >
                        Peter
                    </SchedulerCell>
                </SchedulerRow>
                <SchedulerRow style={{ flex: 'none', width: '100%', height: 86 }}>
                    {schedulerFlexCell([ 'side' ], undefined, { flex: '0 0 85px', width: 85 })}
                    <SchedulerGroup orientation="vertical" style={{ flex: '0 0 960px', flexDirection: 'column', width: 960 }}>
                        <SchedulerRow style={{ flex: 'none', width: '100%', height: 45 }}>
                            <SchedulerCell
                                as="div"
                                cellType={[ 'group' ]}
                                style={{ flex: '0 0 939px', width: 939 }}
                            >
                                Jun 24
                            </SchedulerCell>
                        </SchedulerRow>
                        <SchedulerRow style={{ flex: 'none', width: '100%', height: 41 }}>
                            {hours.map((hour) => (
                                <SchedulerCell
                                    key={hour}
                                    as="div"
                                    cellType={[ 'heading', 'side' ]}
                                    style={{ flex: '0 0 85px', width: 85 }}
                                >
                                    {hour}
                                </SchedulerCell>
                            ))}
                        </SchedulerRow>
                    </SchedulerGroup>
                </SchedulerRow>
            </SchedulerHead>
            <SchedulerBody as="div" style={{ flex: '1 1 auto', minHeight: 0, width: '100%', position: 'relative' }}>
                <SchedulerRow
                    data-fk-scheduler-region="timeline"
                    data-fk-scheduler-min-height={96}
                    style={{ flex: 'none', width: '100%', minHeight: 96, position: 'relative' }}
                >
                    {schedulerFlexCell([ 'heading', 'side' ], 'all events', {
                        flex: '0 0 85px',
                        width: 85,
                    }, { allDay: true })}
                    {Array.from({ length: hours.length * 2 }, (_, index) => (
                        <SchedulerCell
                            key={`timeline-half-hour-${index}`}
                            as="div"
                            cellType={[ 'slot' ]}
                            data-fk-scheduler-day={0}
                            data-fk-scheduler-start={480 + index * 30}
                            data-fk-scheduler-end={480 + (index + 1) * 30}
                            style={{ flex: '0 0 32px', width: 32 }}
                        />
                    ))}
                    {eventLayer(events.map((event, index) => renderSceneEvent(event, index)))}
                </SchedulerRow>
            </SchedulerBody>
        </>,
        392,
    );
}

function agendaDate(day: string) {
    return (
        <div style={{ display: 'flow-root' }}>
            <strong className="k-scheduler-agendaday">{day}</strong>
            <em className="k-scheduler-agendaweek">Sunday</em>
            <span className="k-scheduler-agendadate">Jun 2021</span>
        </div>
    );
}

function renderAgendaView() {
    const rows = [
        { day: '20', time: '', task: 'No Events' },
        { day: '21', time: '9:30 PM-11:00 PM', task: 'Dance Practice' },
        { day: '22', time: '10:00 PM-12:00 AM', task: 'HR Lecture' },
        { day: '23', time: '10:00 PM-12:00 AM', task: 'HR Lecture' },
    ];

    return schedulerFrame(
        'Agenda',
        'June 20 - June 26',
        'agenda',
        <>
            <SchedulerHead as="div" style={{ flex: '0 0 41px', height: 41 }}>
                <SchedulerRow style={{ flex: 'none', width: '100%', height: 41 }}>
                    <SchedulerCell as="div" cellType={[ 'heading', 'group' ]} className="k-scheduler-datecolumn" style={{ flex: '0 0 129px', width: 129 }}>Date</SchedulerCell>
                    <SchedulerCell as="div" cellType={[ 'heading', 'group' ]} className="k-scheduler-timecolumn" style={{ flex: '0 0 421.5px', width: 421.5 }}>Time</SchedulerCell>
                    <SchedulerCell as="div" cellType={[ 'heading', 'group' ]} className="k-scheduler-eventcolumn" style={{ flex: '1 1 0%' }}>Event</SchedulerCell>
                </SchedulerRow>
            </SchedulerHead>
            <SchedulerBody as="div" style={{ flex: '1 1 auto', minHeight: 0, width: '100%' }}>
                <SchedulerContent style={{ height: 209, width: '100%' }}>
                    <SchedulerGroup orientation="vertical" style={{ flex: 'none', flexDirection: 'column', width: '100%' }}>
                        {rows.map(({ day, time, task }, index) => (
                            <SchedulerRow
                                key={`agenda-${day}`}
                                className="k-scheduler-content-row"
                                style={{ flex: 'none', width: '100%', height: index === rows.length - 1 ? 69 : 71 }}
                            >
                                <SchedulerCell
                                    as="div"
                                    cellType={[ 'group', 'slot' ]}
                                    className="k-scheduler-datecolumn"
                                    style={{ flex: '0 0 113px', width: 113 }}
                                >
                                    {agendaDate(day)}
                                </SchedulerCell>
                                {index === 0 ? (
                                    <SchedulerCell
                                        as="div"
                                        cellType={[ 'group', 'heading' ]}
                                        style={{ flex: '1 1 0%' }}
                                    >
                                        No Events
                                    </SchedulerCell>
                                ) : (
                                    <SchedulerCell
                                        as="div"
                                        className="k-group-content"
                                        cellType={[ 'group' ]}
                                        style={{ flex: '1 1 0%' }}
                                    >
                                        <SchedulerRow style={{ flex: 'none', width: '100%' }}>
                                            <SchedulerCell
                                                as="div"
                                                className="k-scheduler-timecolumn"
                                                cellType={[ 'slot' ]}
                                                style={{ flex: '0 0 421.5px', width: 421.5 }}
                                            >
                                                {time}
                                            </SchedulerCell>
                                            <SchedulerCell as="div" cellType={[ 'slot' ]} style={{ flex: '1 1 0%' }}>
                                                <SchedulerTask text={task} recurring showMark={false} />
                                            </SchedulerCell>
                                        </SchedulerRow>
                                    </SchedulerCell>
                                )}
                            </SchedulerRow>
                        ))}
                    </SchedulerGroup>
                </SchedulerContent>
            </SchedulerBody>
        </>,
    );
}

export const schedulerComponents = [
    renderCalendarView(
        'Day',
        'June 21',
        'day',
        [ { day: 'Monday', date: '21' } ],
        80,
        [ 0, 1, 2, 3 ].map((lane) => ({ day: 0, lane })),
    ),
    renderMonthView(),
    renderCalendarView(
        'Week',
        'June 20 - June 26',
        'week',
        schedulerDayNames.map((day, index) => ({ day, date: String(20 + index) })),
        85,
        [
            { day: 3, lane: 0 },
            { day: 4, lane: 0 },
            { day: 5, span: 2, lane: 0 },
            { day: 4, lane: 1 },
            { day: 4, lane: 2 },
            { day: 4, lane: 3 },
        ],
        { currentTime: true, timedEvent: true },
    ),
    renderTimelineView(),
    renderCalendarView(
        'WorkWeek',
        'June 21 - June 25',
        'week',
        schedulerDayNames.slice(1, 6).map((day, index) => ({ day, date: String(21 + index) })),
        85,
        [ 0, 1, 2 ].map((lane) => ({ day: 3, lane })),
        { allDayHeight: 80 },
    ),
    renderAgendaView(),
];
