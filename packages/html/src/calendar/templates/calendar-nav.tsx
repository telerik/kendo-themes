import { CalendarNav } from '../calendar-nav.spec';
import { CalendarNavNextButton, KendoCalendarNavNextButtonProps } from '../calendar-nav-next-button.spec';
import { CalendarNavPrevButton, KendoCalendarNavPrevButtonProps } from '../calendar-nav-prev-button.spec';
import { CalendarNavTodayButton, KendoCalendarNavTodayButtonProps } from '../calendar-nav-today-button.spec';

export type KendoCalendarNavTemplateProps = Omit<React.HTMLAttributes<HTMLSpanElement>, 'dir'> & {
    size?: KendoCalendarNavPrevButtonProps['size'];
    dir?: 'ltr' | 'rtl';
    showToday?: boolean;
    showNavigationButtons?: boolean;
    previousButtonProps?: KendoCalendarNavPrevButtonProps;
    todayButtonProps?: KendoCalendarNavTodayButtonProps;
    nextButtonProps?: KendoCalendarNavNextButtonProps;
};

export const CalendarNavTemplate = ({
    showToday = true,
    showNavigationButtons = true,
    size,
    dir,
    previousButtonProps,
    todayButtonProps,
    nextButtonProps,
    ...other
}: KendoCalendarNavTemplateProps) => (
    <CalendarNav {...other}>
        {showNavigationButtons && <CalendarNavPrevButton size={size} dir={dir} {...previousButtonProps} />}
        {showToday && <CalendarNavTodayButton size={size} {...todayButtonProps} />}
        {showNavigationButtons && <CalendarNavNextButton size={size} dir={dir} {...nextButtonProps} />}
    </CalendarNav>
);

export default CalendarNavTemplate;
