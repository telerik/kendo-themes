import { classNames } from '../misc';

import { KendoComponent } from '../_types/component';
import { CALENDAR_FOLDER_NAME, CALENDAR_MODULE_NAME } from './constants';

const CALENDARHEADER_CLASSNAME = 'k-calendar-header';

export type KendoCalendarHeaderProps = {
    orientation?: 'vertical' | 'horizontal';
};

const defaultOptions = {
    orientation: 'horizontal',
} as const;

export const CalendarHeader: KendoComponent<KendoCalendarHeaderProps & React.HTMLAttributes<HTMLDivElement>> = (
    props: KendoCalendarHeaderProps & React.HTMLAttributes<HTMLDivElement>
) => {
    const {
        orientation = defaultOptions.orientation,
        ...other
    } = props;

    return (
        <div
            {...other}
            className={classNames(
                props.className,
                CALENDARHEADER_CLASSNAME,
                {
                    'k-vstack': orientation === 'vertical',
                }
            )}>
            {props.children}
        </div>
    );
};

CalendarHeader.className = CALENDARHEADER_CLASSNAME;
CalendarHeader.options = {};
CalendarHeader.defaultOptions = defaultOptions;
CalendarHeader.moduleName = CALENDAR_MODULE_NAME;
CalendarHeader.folderName = CALENDAR_FOLDER_NAME;

export default CalendarHeader;
