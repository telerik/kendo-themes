import { CalendarHeader, KendoCalendarHeaderProps } from '../calendar-header';
import { CalendarNavTemplate, KendoCalendarNavTemplateProps } from './calendar-nav';
import { CalendarTitle, KendoCalendarTitleProps } from '../calendar-title.spec';

export type KendoCalendarHeaderTemplateProps = Omit<KendoCalendarHeaderProps, 'orientation'> &
    Omit<React.HTMLAttributes<HTMLDivElement>, 'children' | 'dir'> & {
        orientation?: KendoCalendarHeaderProps['orientation'];
        dir?: 'ltr' | 'rtl';
        calendarView?: KendoCalendarTitleProps['calendarView'];
        calendarTitleText?: KendoCalendarTitleProps['calendarTitleText'];
        titleId?: KendoCalendarTitleProps['titleId'];
        size?: KendoCalendarTitleProps['size'];
        showToday?: KendoCalendarNavTemplateProps['showToday'];
        showNavigationButtons?: KendoCalendarNavTemplateProps['showNavigationButtons'];
        titleButtonProps?: Omit<KendoCalendarTitleProps, 'calendarView' | 'calendarTitleText' | 'titleId' | 'id' | 'size' | 'children'>;
        navigationProps?: Omit<React.HTMLAttributes<HTMLSpanElement>, 'children' | 'dir'>;
        previousButtonProps?: KendoCalendarNavTemplateProps['previousButtonProps'];
        todayButtonProps?: KendoCalendarNavTemplateProps['todayButtonProps'];
        nextButtonProps?: KendoCalendarNavTemplateProps['nextButtonProps'];
        children?: React.ReactNode;
    };

export const CalendarHeaderTemplate = ({
    orientation,
    calendarView,
    calendarTitleText,
    titleId,
    size,
    showToday,
    showNavigationButtons,
    titleButtonProps,
    navigationProps,
    previousButtonProps,
    todayButtonProps,
    nextButtonProps,
    dir,
    children,
    ...other
}: KendoCalendarHeaderTemplateProps) => (
    <CalendarHeader {...other} orientation={orientation}>
        <CalendarTitle
            {...titleButtonProps}
            calendarView={calendarView}
            calendarTitleText={calendarTitleText}
            titleId={titleId}
            size={size}
        />
        <span className="k-spacer"></span>
        <CalendarNavTemplate
            {...navigationProps}
            showToday={showToday}
            showNavigationButtons={showNavigationButtons}
            size={size}
            dir={dir}
            previousButtonProps={previousButtonProps}
            todayButtonProps={todayButtonProps}
            nextButtonProps={nextButtonProps}
        />
        {children}
    </CalendarHeader>
);

export default CalendarHeaderTemplate;
