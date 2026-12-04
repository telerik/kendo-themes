import { Button, KendoButtonProps, KendoButtonState } from '../button';
import { classNames } from '../misc';

import { KendoComponent } from '../_types/component';
import { CALENDAR_FOLDER_NAME, CALENDAR_MODULE_NAME } from './constants';

const CALENDARNAVPREV_CLASSNAME = 'k-calendar-nav-prev';

export type KendoCalendarNavPrevButtonProps = Pick<KendoButtonProps, 'size' | 'themeColor'> & KendoButtonState & {
    dir?: 'ltr' | 'rtl';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * @aria {aria-label} Describes navigation to the previous view.
 * @aria {tabindex="-1"} Keeps the navigation button outside the sequential tab order.
 */
export const CalendarNavPrevButton: KendoComponent<KendoCalendarNavPrevButtonProps> = (
    props: KendoCalendarNavPrevButtonProps
) => {
    const {
        className,
        size,
        themeColor,
        dir,
        tabIndex = -1,
        'aria-label': ariaLabel,
        ...other
    } = props;

    return (
        <Button
            {...other}
            className={classNames(className, CALENDARNAVPREV_CLASSNAME)}
            icon={dir === 'rtl' ? 'chevron-right' : 'chevron-left'}
            size={size}
            fillMode="flat"
            themeColor={themeColor}
            tabIndex={tabIndex}
            aria-label={ariaLabel || 'Navigate to previous view'}
        />
    );
};

CalendarNavPrevButton.states = Button.states;
CalendarNavPrevButton.options = {
    size: Button.options.size,
    themeColor: Button.options.themeColor,
};
CalendarNavPrevButton.className = CALENDARNAVPREV_CLASSNAME;
CalendarNavPrevButton.moduleName = CALENDAR_MODULE_NAME;
CalendarNavPrevButton.folderName = CALENDAR_FOLDER_NAME;

export default CalendarNavPrevButton;
