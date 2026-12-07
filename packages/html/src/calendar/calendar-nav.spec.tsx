import { classNames } from '../misc';

import { KendoComponent } from '../_types/component';
import { CALENDAR_FOLDER_NAME, CALENDAR_MODULE_NAME } from './constants';

const CALENDARNAV_CLASSNAME = 'k-calendar-nav';

export const CalendarNav: KendoComponent<React.HTMLAttributes<HTMLSpanElement>> = (
    props: React.HTMLAttributes<HTMLSpanElement>
) => (
    <span
        {...props}
        className={classNames(props.className, CALENDARNAV_CLASSNAME)}>
        {props.children}
    </span>
);

CalendarNav.className = CALENDARNAV_CLASSNAME;
CalendarNav.moduleName = CALENDAR_MODULE_NAME;
CalendarNav.folderName = CALENDAR_FOLDER_NAME;

export default CalendarNav;
