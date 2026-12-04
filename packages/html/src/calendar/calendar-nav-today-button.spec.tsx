import { Button, KendoButtonProps, KendoButtonState } from '../button';
import { classNames } from '../misc';

import { KendoComponent } from '../_types/component';
import { CALENDAR_FOLDER_NAME, CALENDAR_MODULE_NAME } from './constants';

const CALENDARNAVTODAY_CLASSNAME = 'k-calendar-nav-today';
const defaultOptions = {
    calendarTodayText: 'Today',
} as const;

export type KendoCalendarNavTodayButtonProps = Pick<KendoButtonProps, 'size' | 'themeColor'> & KendoButtonState & {
    calendarTodayText?: string;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * @aria {tabindex="-1"} Keeps the Today button outside the sequential tab order in the Calendar header.
 */
export const CalendarNavTodayButton: KendoComponent<KendoCalendarNavTodayButtonProps> = (
    props: KendoCalendarNavTodayButtonProps
) => {
    const {
        className,
        size,
        themeColor,
        calendarTodayText = defaultOptions.calendarTodayText,
        tabIndex = -1,
        ...other
    } = props;

    return (
        <Button
            {...other}
            className={classNames(className, CALENDARNAVTODAY_CLASSNAME)}
            text={calendarTodayText}
            size={size}
            fillMode="flat"
            themeColor={themeColor}
            tabIndex={tabIndex}
        />
    );
};

CalendarNavTodayButton.states = Button.states;
CalendarNavTodayButton.options = {
    size: Button.options.size,
    themeColor: Button.options.themeColor,
};
CalendarNavTodayButton.className = CALENDARNAVTODAY_CLASSNAME;
CalendarNavTodayButton.defaultOptions = defaultOptions;
CalendarNavTodayButton.moduleName = CALENDAR_MODULE_NAME;
CalendarNavTodayButton.folderName = CALENDAR_FOLDER_NAME;

export default CalendarNavTodayButton;
