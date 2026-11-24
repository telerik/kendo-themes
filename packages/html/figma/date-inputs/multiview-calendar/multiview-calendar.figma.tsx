import { Calendar, CalendarHeaderTemplate } from '../../../src/calendar';
import { MultiViewCalendar } from '../../../src/multiviewcalendar';
import { Column, ComponentSet, Example, Page, PageHeader } from '../../shared/layout';
import { MultiViewCalendarPanels, multiViewCalendarExamples } from './multiview-calendar-examples';
import './multiview-calendar.css';

const headerVariants = [
    { state: 'Normal', hover: false },
    { state: 'Hover', hover: true },
] as const;

const headerButtonVariant = (content: string, state: string) =>
    `Size=Medium, Fill Mode=Flat, Theme Color=Secondary, Content=${content}, State=${state}`;

type HeaderButtonMetadata = {
    'data-figma-name': 'Button';
    'data-figma-instance': 'Button';
    'data-figma-instance-variant': string;
};

const headerButtonMetadata = (content: string, state: string): HeaderButtonMetadata => ({
    'data-figma-name': 'Button',
    'data-figma-instance': 'Button',
    'data-figma-instance-variant': headerButtonVariant(content, state),
});

function HeaderVariant({ state, hover }: (typeof headerVariants)[number]) {
    const buttonState = hover ? 'Hover' : 'Normal';

    return (
        <Example key={state} label={state} gap={16}>
            <Calendar
                data-figma-name={`State=${state}`}
                className={`${MultiViewCalendar.className} multiview-calendar-header-context`}
                data-figma-component="MultiViewCalendar Header"
                data-figma-variant={`State=${state}`}
                aria-hidden="true"
                calendarView="month"
                orientation="vertical"
                showCalendarHeader={false}
                style={{ width: 536 }}
            >
                <CalendarHeaderTemplate
                    data-figma-name="_Base Calendar Header"
                    data-figma-instance="_Base Calendar Header"
                    style={{ width: 536 }}
                    calendarTitleText="January 2021"
                    showNavigationButtons
                    showToday
                    size="medium"
                    titleButtonProps={{
                        ...headerButtonMetadata('Icon & Text', buttonState),
                        themeColor: 'secondary',
                        hover,
                        'aria-label': 'Navigate to parent view: January 2021',
                    }}
                    previousButtonProps={{
                        ...headerButtonMetadata('Icon Only', buttonState),
                        themeColor: 'secondary',
                        hover,
                    }}
                    todayButtonProps={{
                        ...headerButtonMetadata('Icon & Text', 'Normal'),
                        themeColor: 'secondary',
                    }}
                    nextButtonProps={{
                        ...headerButtonMetadata('Icon Only', buttonState),
                        themeColor: 'secondary',
                        hover,
                    }}
                />
            </Calendar>
        </Example>
    );
}

export default function MultiViewCalendarFigmaPage() {
    return (
        <Page name="MultiViewCalendar page" gap={80}>
            <PageHeader name="Figma Header" style={{ paddingBottom: 0, borderBottom: 0 }}>
                <Column name="_Base Figma Header" gap={24} style={{ fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1 data-figma-name="Title">MultiViewCalendar</h1>
                    <p data-figma-name="Description">
                        The MultiViewCalendar lets users view and select dates across multiple calendar views
                        simultaneously, making it ideal for long-range planning.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="MultiViewCalendar Header" layout="grid" columns={2} gap={48} align="start">
                {headerVariants.map((variant) => <HeaderVariant key={variant.state} {...variant} />)}
            </ComponentSet>

            <ComponentSet name="MultiViewCalendar" layout="grid" columns={2} gap={48} align="start">
                {multiViewCalendarExamples.map((example) => (
                    <Example key={example.view} label={`${example.view} View`} gap={16}>
                        <MultiViewCalendar
                            data-figma-name={`View=${example.view}`}
                            data-figma-component="MultiViewCalendar"
                            data-figma-variant={`View=${example.view}`}
                            calendarTitleText={example.title}
                            calendarView={example.calendarView}
                        >
                            <MultiViewCalendarPanels example={example} />
                        </MultiViewCalendar>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
