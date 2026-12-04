import { Checkbox } from '../checkbox';
import { Icon } from '../icon';
import { classNames, stateClassNames, States } from '../misc';

import { KendoComponent } from '../_types/component';
import { LIST_FOLDER_NAME, LIST_MODULE_NAME } from './constants';
export const LISTITEM_CLASSNAME = `k-list-item`;

const states = [
    States.hover,
    States.focus,
    States.selected,
    States.disabled
];

const options = {};

const defaultOptions = {};

export type KendoListItemProps = {
    text?: string;
    iconName?: string;
    iconClassName?: string;
    checked?: boolean;
    showCheckbox?: boolean;
    actions?: React.JSX.Element;
    description?: string;
    id?: string;
};

export type KendoListItemState = { [K in (typeof states)[number]]?: boolean };

/**
 * @aria {role="option"} Each list item is an option in the listbox.
 * @aria {aria-selected} Indicates the selected state of the option.
 * @aria {aria-hidden="true"} Decorative icons are hidden from assistive technology.
 * @aria {id} Used by aria-activedescendant on the combobox/listbox
 * @aria {aria-label} The checkbox input must have an accessible name matching the item text.
 * @aria {tabindex="-1"} The checkbox input must not be in the tab order. Selection state is conveyed via aria-selected on the option; keyboard interaction is handled by the listbox/combobox.
 */
export const ListItem: KendoComponent<KendoListItemProps & KendoListItemState & React.HTMLAttributes<HTMLLIElement>> = (
    props: KendoListItemProps &
        KendoListItemState &
        React.HTMLAttributes<HTMLLIElement>
) => {
    const {
        text,
        iconName,
        iconClassName,
        showCheckbox,
        checked,
        hover,
        focus,
        selected,
        disabled,
        actions,
        description,
        id,
        ...other
    } = props;

    const textOrChildren = text
        ? text
        : props.children;

    // Checkbox needs a string accessible name — fall back to string children when `text` isn't provided
    const checkboxLabel = text || (typeof textOrChildren === 'string' ? textOrChildren : undefined);

    // Non-focused items should have tabIndex=-1 for proper keyboard navigation
    const tabIndexValue = focus ? 0 : -1;
    const figmaState = disabled ? 'Disabled' : selected ? 'Selected' : focus ? 'Focus' : hover ? 'Hover' : 'Normal';
    const canReuse = !showCheckbox && !iconName && !actions && !description
        && (typeof textOrChildren === 'string' || typeof textOrChildren === 'number')
        && states.filter(state => props[state]).length <= 1;

    return (
        <li
            data-figma-spec="List Item"
            data-figma-spec-variant={`State=${figmaState}`}
            data-figma-spec-parent="List"
            data-figma-spec-reuse={canReuse ? '' : undefined}
            {...other}
            id={id}
            role="option"
            tabIndex={tabIndexValue}
            aria-selected={selected ? 'true' : 'false'}
            aria-disabled={disabled ? 'true' : undefined}
            className={classNames(
                props.className,
                LISTITEM_CLASSNAME,
                stateClassNames(LISTITEM_CLASSNAME, {
                    hover,
                    focus,
                    disabled,
                    selected,
                })
            )}
        >
            {showCheckbox && <Checkbox checked={checked} disabled={disabled} aria-label={checkboxLabel} tabIndex={-1} />}
            {iconName && <span className="k-list-item-icon-wrapper" role="presentation"><Icon icon={iconName} className={classNames("k-list-item-icon", iconClassName)} /></span>}
            <span className="k-list-item-text">{textOrChildren}</span>
            {actions && <div className="k-list-item-actions">{actions}</div>}
            {description && <span className="k-list-item-description">{description}</span>}
        </li>
    );
};

ListItem.states = states;
ListItem.options = options;
ListItem.className = LISTITEM_CLASSNAME;
ListItem.defaultOptions = defaultOptions;
ListItem.moduleName = LIST_MODULE_NAME;
ListItem.folderName = LIST_FOLDER_NAME;

export default ListItem;
