import { Icon } from '../icon';
import { Avatar } from '../avatar';
import { classNames, optionClassNames, stateClassNames, States, Size, Roundness, FillMode, ThemeColor } from '../misc';

import { KendoComponent } from '../_types/component';
import { CHIP_FOLDER_NAME, CHIP_MODULE_NAME } from './constants';
export const CHIP_CLASSNAME = `k-chip`;

const states = [
    States.hover,
    States.focus,
    States.active,
    States.selected,
    States.disabled
];

const options = {
    size: [ Size.undefined, Size.small, Size.medium, Size.large ],
    rounded: [ Roundness.undefined, Roundness.none, Roundness.small, Roundness.medium, Roundness.large, Roundness.full ],
    fillMode: [ FillMode.undefined, FillMode.solid, FillMode.outline, ],
    themeColor: [
        ThemeColor.undefined,
        ThemeColor.base,
        ThemeColor.success,
        ThemeColor.warning,
        ThemeColor.error,
        ThemeColor.info
    ]
};

export type KendoChipOptions = {
  size?: (typeof options.size)[number] | null;
  rounded?: (typeof options.rounded)[number] | null;
  fillMode?: (typeof options.fillMode)[number] | null;
  themeColor?: (typeof options.themeColor)[number] | null;
};

export type KendoChipProps = KendoChipOptions & {
    text?: string;
    icon?: string;
    actions?: React.JSX.Element | string;
    showAvatar?: boolean;
    avatarImage?: string;
};

export type KendoChipState = { [K in (typeof states)[number]]?: boolean };

const defaultOptions = {
    avatarImage: "/packages/html/assets/avatar.jpg"
};

/**
 * @aria {role="button"} Default role of the Chip. Replaced by `option` or `listitem` when the Chip is used inside a ChipList.
 * @aria {aria-pressed="true|false"} Announces the toggle state of a Chip with the `button` role.
 * @aria {role="option"} Announces the Chip as an option when used inside a listbox ChipList.
 * @aria {aria-selected="true|false"} Announces the selected state of a Chip with the `option` role.
 * @aria {aria-disabled="true"} Rendered only when the Chip is disabled.
 * @ux {Selection} Can be toggled to a selected/active state by clicking.
 * @ux {Removable} An optional remove icon allows the chip to be dismissed.
 * @ux {Icon or avatar} Can display an icon or avatar image alongside the label.
 * @ux {Disabled state} When disabled, the chip is non-interactive.
 */
export const Chip: KendoComponent<KendoChipProps & KendoChipState & React.HTMLAttributes<HTMLDivElement>> = (
    props: KendoChipProps &
        KendoChipState &
        React.HTMLAttributes<HTMLDivElement>
) => {
    const {
        size,
        rounded,
        fillMode,
        themeColor,
        text,
        icon,
        actions,
        showAvatar,
        avatarImage = defaultOptions.avatarImage,
        hover,
        focus,
        active,
        selected,
        disabled,
        ...other
    } = props;

    return (
        <div
            { ...other }
            className={classNames(
                props.className,
                CHIP_CLASSNAME,
                optionClassNames(CHIP_CLASSNAME, {
                    size,
                    rounded,
                    fillMode,
                    themeColor,
                }),
                stateClassNames(CHIP_CLASSNAME, {
                    hover,
                    focus,
                    active,
                    disabled,
                    selected,
                }),
            )}
            role={props.role || 'button'}
            aria-pressed={
                (props.role === 'option' || props.role === 'listitem' || props.role === 'presentation' || props['aria-haspopup'])
                    ? undefined
                    : (selected ? 'true' : 'false')
            }
            {...(props.role === 'option' && selected !== undefined && { 'aria-selected': selected ? 'true' : 'false' })}
            aria-disabled={disabled ? 'true' : undefined}
        >
            {icon && <Icon className="k-chip-icon" icon={icon} size="small" /> }
            {showAvatar && (
                <Avatar className="k-chip-avatar" type="image" >
                    <img src={avatarImage} alt="" />
                </Avatar>
            )}
            <span className="k-chip-content">
                { props.children
                    ? props.children
                    : text && <span className="k-chip-label">{text}</span>
                }
            </span>
            { actions && (
                <span className="k-chip-actions">
                    {actions}
                </span>
            )}
        </div>
    );
};

Chip.states = states;
Chip.options = options;
Chip.className = CHIP_CLASSNAME;
Chip.defaultOptions = defaultOptions;
Chip.moduleName = CHIP_MODULE_NAME;
Chip.folderName = CHIP_FOLDER_NAME;

/**
 * @keyboard {ArrowRight} Focuses the next chip in a horizontally oriented chiplist.
 * @keyboard {ArrowLeft} Focuses the previous chip in a horizontally oriented group.
 * @keyboard {Enter or Space} Triggers a click action on the Chip.
 * @keyboard {Delete or Backspace} Removes the Chip when a delete action is configured.
 *
 * @see https://www.w3.org/WAI/ARIA/apg/patterns/button/ WAI-ARIA Authoring Practices: Button Pattern
 */

export default Chip;
