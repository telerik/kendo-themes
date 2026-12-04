import { Button, KendoButtonProps, KendoButtonState } from '../button';
import { classNames, nextId } from '../misc';

import { KendoComponent } from '../_types/component';
import { CALENDAR_FOLDER_NAME, CALENDAR_MODULE_NAME } from './constants';

const CALENDARTITLE_CLASSNAME = 'k-calendar-title';
const defaultOptions = {
    calendarTitleText: 'October 2021',
} as const;

export type KendoCalendarTitleProps = Pick<KendoButtonProps, 'size' | 'themeColor'> & KendoButtonState & {
    calendarView?: 'month' | 'year' | 'decade' | 'century';
    calendarTitleText?: string;
    titleId?: string;
    ariaDisabled?: boolean;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * @aria {id} Identifies the title referenced by the Calendar grid's aria-labelledby.
 * @aria {aria-label} Describes the title button's parent-view navigation purpose.
 * @aria {tabindex="-1"} Keeps the title outside the sequential tab order.
 */
export const CalendarTitle: KendoComponent<KendoCalendarTitleProps> = (
    props: KendoCalendarTitleProps
) => {
    const {
        calendarView,
        calendarTitleText = defaultOptions.calendarTitleText,
        titleId,
        id,
        size,
        themeColor = 'primary',
        disabled,
        ariaDisabled,
        tabIndex = -1,
        'aria-label': ariaLabel,
        className,
        ...other
    } = props;

    const centuryView = calendarView === 'century';

    return (
        <Button
            {...other}
            id={titleId || id || nextId('calendar-title')}
            className={classNames(className, CALENDARTITLE_CLASSNAME)}
            text={calendarTitleText}
            size={size}
            fillMode="flat"
            themeColor={themeColor}
            disabled={disabled || centuryView}
            ariaDisabled={ariaDisabled || centuryView}
            tabIndex={tabIndex}
            aria-label={ariaLabel || `Navigate to parent view: ${calendarTitleText}`}
        />
    );
};

CalendarTitle.states = Button.states;
CalendarTitle.options = {
    size: Button.options.size,
    themeColor: Button.options.themeColor,
};
CalendarTitle.className = CALENDARTITLE_CLASSNAME;
CalendarTitle.defaultOptions = defaultOptions;
CalendarTitle.moduleName = CALENDAR_MODULE_NAME;
CalendarTitle.folderName = CALENDAR_FOLDER_NAME;

export default CalendarTitle;
