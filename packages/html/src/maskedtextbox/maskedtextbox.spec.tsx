import { classNames, States, Size, Roundness, FillMode } from '../misc';
import { KendoComponent } from '../_types/component';
import { MASKEDTEXTBOX_FOLDER_NAME, MASKEDTEXTBOX_MODULE_NAME } from './constants';
import {
    Input,
    InputInnerInput,
    InputClearValue,
    InputLoadingIcon,
    InputValidationIcon,
    InputPrefix,
    InputSuffix,
    InputSeparator
} from '../input';

export const MASKEDTEXTBOX_CLASSNAME = `k-maskedtextbox`;

const states = [
    States.hover,
    States.focus,
    States.valid,
    States.invalid,
    States.required,
    States.disabled,
    States.loading,
    States.readonly
];

const options = {
    size: [ Size.undefined, Size.small, Size.medium, Size.large ],
    rounded: [ Roundness.undefined, Roundness.none, Roundness.small, Roundness.medium, Roundness.large, Roundness.full ],
    fillMode: [ FillMode.undefined, FillMode.solid, FillMode.flat, FillMode.outline ]
};

export type KendoMaskedTextboxOptions = {
    size?: (typeof options.size)[number] | null;
    rounded?: (typeof options.rounded)[number] | null;
    fillMode?: (typeof options.fillMode)[number] | null;
};

export type KendoMaskedTextboxProps = KendoMaskedTextboxOptions & {
    prefix?: React.JSX.Element;
    suffix?: React.JSX.Element;
    separators?: boolean;
    type?: string;
    value?: string;
    placeholder?: string;
    showClearButton?: boolean;
};

export type KendoMaskedTextboxState = { [K in (typeof states)[number]]?: boolean };

const defaultOptions = {
    showClearButton: true,
    separators: true
};

/**
 * @aria {role="textbox"} Describes the role of the component.
 * @aria {aria-label|aria-labelledby} The input requires an accessible name (provided by consuming app).
 * @aria {aria-placeholder} Announces the mask or placeholder for the component.
 * @aria {aria-invalid="true"} Rendered when the MaskedTextBox is in an invalid state.
 * @aria {aria-describedby} Points to the hint or error message.
 * @aria {aria-disabled="true"} Rendered when the MaskedTextBox is disabled.
 * @ux {Mask pattern} Formats input according to a configurable pattern (e.g., phone numbers, dates).
 * @ux {Prompt character} Unfilled mask positions are shown with a placeholder character (default: underscore).
 * @ux {Auto-advance} Focus moves to the next mask segment as each one is filled.
 * @ux {Disabled state} When disabled, the input is non-interactive.
 */
export const MaskedTextbox: KendoComponent<KendoMaskedTextboxProps & KendoMaskedTextboxState & React.HTMLAttributes<HTMLSpanElement>> = (
    props: KendoMaskedTextboxProps &
        KendoMaskedTextboxState &
        React.HTMLAttributes<HTMLSpanElement>
) => {
    const {
        size,
        rounded,
        fillMode,
        separators = defaultOptions.separators,
        showClearButton = defaultOptions.showClearButton,
        prefix,
        suffix,
        value,
        placeholder,
        hover,
        focus,
        valid,
        invalid,
        required,
        loading,
        disabled,
        readonly,
        id,
        'aria-label': ariaLabel,
        'aria-describedby': ariaDescribedBy,
        ...other
    } = props;

    return (
        <Input
            {...other}
            size={size}
            rounded={rounded}
            fillMode={fillMode}
            hover={hover}
            focus={focus}
            valid={valid}
            invalid={invalid}
            required={required}
            loading={loading}
            disabled={disabled}
            readonly={readonly}
            className={classNames(props.className, MASKEDTEXTBOX_CLASSNAME)}
        >
            {prefix &&
            <>
                <InputPrefix>{prefix}</InputPrefix>
                {separators && <InputSeparator/>}
            </>
            }
            <InputInnerInput id={id} placeholder={placeholder} value={value} disabled={disabled} aria-label={ariaLabel} aria-describedby={ariaDescribedBy} aria-invalid={invalid ? 'true' : undefined} />
            <InputValidationIcon
                valid={valid}
                invalid={invalid}
                loading={loading}
                disabled={disabled} />
            <InputLoadingIcon
                loading={loading}
                disabled={disabled} />
            { showClearButton && <InputClearValue
                loading={loading}
                disabled={disabled}
                readonly={readonly}
                value={value} /> }
            {suffix &&
                <>
                    {separators && <InputSeparator/>}
                    <InputSuffix>{suffix}</InputSuffix>
                </>
            }
        </Input>
    );
};

MaskedTextbox.states = states;
MaskedTextbox.options = options;
MaskedTextbox.className = MASKEDTEXTBOX_CLASSNAME;
MaskedTextbox.defaultOptions = defaultOptions;
MaskedTextbox.moduleName = MASKEDTEXTBOX_MODULE_NAME;
MaskedTextbox.folderName = MASKEDTEXTBOX_FOLDER_NAME;

/**
 * @keyboard {Tab} Moves focus to and from the input.
 * @keyboard {ArrowLeft or ArrowRight} Moves the caret to the previous or next position.
 * @keyboard {Home or End} Moves the caret to the first or last editable mask position.
 * @keyboard {Backspace} Clears the character before the caret and restores the prompt character.
 * @keyboard {Delete} Clears the character after the caret and restores the prompt character.
 *
 * @see https://www.w3.org/TR/wai-aria-1.2/#textbox WAI-ARIA specification for textbox
 */

export default MaskedTextbox;
