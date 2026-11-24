import { Button, KendoButtonProps, KendoButtonState } from '../button';
import { classNames } from '../misc';

import { KendoComponent } from '../_types/component';
import { CALENDAR_FOLDER_NAME, CALENDAR_MODULE_NAME } from './constants';

const CALENDARNAVNEXT_CLASSNAME = 'k-calendar-nav-next';

export type KendoCalendarNavNextButtonProps = Pick<KendoButtonProps, 'size' | 'themeColor'> & KendoButtonState & {
    dir?: 'ltr' | 'rtl';
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

/**
 * @aria {aria-label} Describes navigation to the next view.
 * @aria {tabindex="-1"} Keeps the navigation button outside the sequential tab order.
 */
export const CalendarNavNextButton: KendoComponent<KendoCalendarNavNextButtonProps> = (
    props: KendoCalendarNavNextButtonProps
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
            className={classNames(className, CALENDARNAVNEXT_CLASSNAME)}
            icon={dir === 'rtl' ? 'chevron-left' : 'chevron-right'}
            size={size}
            fillMode="flat"
            themeColor={themeColor}
            tabIndex={tabIndex}
            aria-label={ariaLabel || 'Navigate to next view'}
        />
    );
};

CalendarNavNextButton.states = Button.states;
CalendarNavNextButton.options = {
    size: Button.options.size,
    themeColor: Button.options.themeColor,
};
CalendarNavNextButton.className = CALENDARNAVNEXT_CLASSNAME;
CalendarNavNextButton.moduleName = CALENDAR_MODULE_NAME;
CalendarNavNextButton.folderName = CALENDAR_FOLDER_NAME;

export default CalendarNavNextButton;
