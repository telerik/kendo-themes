import { classNames } from '../misc';
import Icon from '../icon/icon.spec';

import { KendoComponent } from '../_types/component';
import { SCHEDULER_FOLDER_NAME, SCHEDULER_MODULE_NAME } from './constants';
const className = 'k-task';

const states = [];

const options = {};

const defaultOptions = {
    markStyle: { backgroundColor: "gold" },
    showMark: true,
};

export type KendoSchedulerTaskProps = {
    text?: string;
    markStyle?: React.CSSProperties;
    /** Shows the colored resource marker before the task text. Defaults to true. */
    showMark?: boolean;
    recurring?: boolean;
    closable?: boolean;
};

export const SchedulerTask: KendoComponent<KendoSchedulerTaskProps & React.HTMLAttributes<HTMLDivElement>> = (
    props: KendoSchedulerTaskProps
        & React.HTMLAttributes<HTMLDivElement>
) => {
    const {
        text,
        markStyle = defaultOptions.markStyle,
        showMark = defaultOptions.showMark,
        recurring,
        closable,
        ...other
    } = props;

    return (
        <div
            {...other}
            className={classNames(
                className,
                props.className
            )}>
            {showMark && <span className="k-scheduler-mark" style={markStyle}></span>}
            {recurring && <Icon icon="repeat" />}
            <span className="k-scheduler-task-text">{text}</span>
            {closable &&
                <a className="k-link k-event-delete" aria-label="Delete event">
                    <Icon icon="x" />
                </a>
            }
        </div>
    );
};

SchedulerTask.states = states;
SchedulerTask.options = options;
SchedulerTask.defaultOptions = defaultOptions;
SchedulerTask.className = className;
SchedulerTask.moduleName = SCHEDULER_MODULE_NAME;
SchedulerTask.folderName = SCHEDULER_FOLDER_NAME;

export default SchedulerTask;
