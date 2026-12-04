import { Icon } from '../icon';
import { States, classNames } from '../misc';

import { STEPPER_FOLDER_NAME, STEPPER_MODULE_NAME } from './constants';

const STEPLABEL_CLASSNAME = 'k-step-label';

const states = [
    States.valid,
    States.invalid,
] as const;

const options = {};
const defaultOptions = {};

export type KendoStepLabelProps = {
    label?: string;
    optional?: boolean;
};

export type KendoStepLabelState = { [K in (typeof states)[number]]?: boolean };

/**
 * @ux {Composition} Renders the label content of a Step, not a complete label-only Step.
 * @ux {Styling context} Requires Stepper ancestry; current, disabled, and validation colors come from the parent Step.
 * @ux {Validation} Shows a validation icon beside the label, with invalid taking precedence over valid.
 */
export const StepLabel = (
    props: KendoStepLabelProps & KendoStepLabelState & React.HTMLAttributes<HTMLSpanElement>
) => {
    const {
        label,
        optional,
        valid,
        invalid,
        className,
        ...other
    } = props;

    return (
        <span {...other} className={classNames(className, STEPLABEL_CLASSNAME)}>
            {label &&
                <>
                    <span className="k-step-text">{label}</span>
                    {(valid || invalid) &&
                        <Icon icon={invalid ? 'warning-circle' : 'check-circle'} />
                    }
                </>
            }
            {optional &&
                <span className="k-step-label-optional">(Optional)</span>
            }
        </span>
    );
};

StepLabel.options = options;
StepLabel.states = states;
StepLabel.className = STEPLABEL_CLASSNAME;
StepLabel.defaultOptions = defaultOptions;
StepLabel.moduleName = STEPPER_MODULE_NAME;
StepLabel.folderName = STEPPER_FOLDER_NAME;

export default StepLabel;
