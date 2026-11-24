import { Button } from '../../../src/button';
import { Combobox } from '../../../src/combobox';
import { Icon } from '../../../src/icon';
import { Input, InputInnerInput } from '../../../src/input';
import { List, ListContent, ListGroupItem, ListItem, ListUl } from '../../../src/list';

export const comboBoxSizes = [
    { name: 'Small', value: 'small' },
    { name: 'Medium', value: 'medium' },
    { name: 'Large', value: 'large' },
] as const;

export const comboBoxFillModes = [
    { name: 'Solid', value: 'solid' },
    { name: 'Outline', value: 'outline' },
    { name: 'Flat', value: 'flat' },
] as const;

export const comboBoxStates = [
    { name: 'Normal' },
    { name: 'Hover' },
    { name: 'Focus' },
    { name: 'Placeholder' },
    { name: 'Invalid' },
    { name: 'Invalid Focus' },
    { name: 'Disabled' },
    { name: 'Expanded' },
] as const;

type ComboBoxSizeName = (typeof comboBoxSizes)[number]['name'];
type ComboBoxFillName = (typeof comboBoxFillModes)[number]['name'];
type ComboBoxStateName = (typeof comboBoxStates)[number]['name'];
type ComboBoxSize = (typeof comboBoxSizes)[number];
type ComboBoxFillMode = (typeof comboBoxFillModes)[number];
type ComboBoxState = (typeof comboBoxStates)[number];

const inputText: Record<ComboBoxSizeName, Record<ComboBoxStateName, string>> = {
    Small: {
        Normal: 'Placeholder',
        Hover: 'Placeholder',
        Focus: 'Placeholder',
        Placeholder: 'Placeholder',
        Invalid: '---  ',
        'Invalid Focus': '--- ',
        Disabled: 'Placeholder',
        Expanded: 'Placeholder',
    },
    Medium: {
        Normal: 'Combobox',
        Hover: 'Combobox',
        Focus: 'Combobox',
        Placeholder: 'Placeholder',
        Invalid: '---',
        'Invalid Focus': 'Combobox',
        Disabled: 'Combobox',
        Expanded: 'Combobox',
    },
    Large: {
        Normal: 'ComboBox',
        Hover: 'ComboBox',
        Focus: 'ComboBox ',
        Placeholder: 'Placeholder',
        Invalid: '---',
        'Invalid Focus': '--- ',
        Disabled: 'ComboBox ',
        Expanded: 'ComboBox ',
    },
};

const inputTextOverrides: Partial<
    Record<ComboBoxSizeName, Partial<Record<ComboBoxFillName, Partial<Record<ComboBoxStateName, string>>>>>
> = {
    Small: {
        Solid: { 'Invalid Focus': '---  ' },
    },
    Medium: {
        Solid: { Hover: 'Combobox ', Invalid: '--- ' },
        Outline: { Invalid: '--- ' },
    },
    Large: {
        Outline: { Focus: 'ComboBox', Invalid: '--- ', Expanded: 'ComboBox' },
    },
};

const groupingValues: Record<
    ComboBoxSizeName,
    Record<ComboBoxFillName, { state: 'Normal' | 'Focus'; value: string }>
> = {
    Medium: {
        Solid: { state: 'Focus', value: 'Combobox' },
        Outline: { state: 'Focus', value: 'Combobox' },
        Flat: { state: 'Focus', value: 'Combobox' },
    },
    Small: {
        Solid: { state: 'Focus', value: 'Placeholder' },
        Outline: { state: 'Focus', value: 'Placeholder' },
        Flat: { state: 'Focus', value: 'Combobox' },
    },
    Large: {
        Solid: { state: 'Normal', value: 'ComboBox' },
        Outline: { state: 'Focus', value: 'ComboBox' },
        Flat: { state: 'Focus', value: 'Combobox' },
    },
};

function stateProps(state: ComboBoxStateName) {
    return {
        ...(state === 'Hover' ? { hover: true } : {}),
        ...(state === 'Focus' || state === 'Invalid Focus' || state === 'Expanded' ? { focus: true } : {}),
        ...(state === 'Invalid' || state === 'Invalid Focus' ? { invalid: true } : {}),
        ...(state === 'Disabled' ? { disabled: true } : {}),
    };
}

function inputProps(size: ComboBoxSizeName, fillMode: ComboBoxFillName, state: ComboBoxStateName) {
    const text = inputTextOverrides[size]?.[fillMode]?.[state] ?? inputText[size][state];
    return state === 'Placeholder' ? { placeholder: text } : { value: text };
}

function popupWidth(size: ComboBoxSize['value']) {
    return size === 'large' ? 175 : 158;
}

function regularPopup(size: ComboBoxSize['value'], id: string) {
    return (
        <List size={size} style={{ width: popupWidth(size) }}>
            <ListContent listboxId={`${id}-listbox`} aria-label="Options">
                {[0, 1, 2, 3].map((index) => (
                    <ListItem
                        key={index}
                        id={`${id}-item-${index + 1}`}
                        text="List Item"
                        selected={index === 1}
                        data-figma-name="List Item"
                    />
                ))}
            </ListContent>
        </List>
    );
}

function groupedPopup(size: ComboBoxSize['value'], id: string) {
    return (
        <List size={size} style={{ width: popupWidth(size) }}>
            <ListContent grouping listboxId={`${id}-listbox`} aria-label="Options">
                {[0, 1].map((group) => {
                    const groupId = `${id}-group-${group + 1}`;
                    return (
                        <ListUl key={groupId} role="group" aria-labelledby={groupId}>
                            <ListGroupItem
                                id={groupId}
                                groupIconName="star"
                                data-figma-name="List Group Item"
                            >
                                Group Title
                            </ListGroupItem>
                            {[0, 1].map((item) => {
                                const itemId = `${groupId}-item-${item + 1}`;
                                return (
                                    <ListItem
                                        key={itemId}
                                        id={itemId}
                                        text="List Item"
                                        selected={group === 0 && item === 1}
                                        data-figma-name="List Item"
                                    />
                                );
                            })}
                        </ListUl>
                    );
                })}
            </ListContent>
        </List>
    );
}

function controlStyle(width?: number) {
    return {
        display: 'flex',
        flexDirection: 'column' as const,
        alignItems: 'flex-start' as const,
        ...(width === undefined ? {} : { width }),
    };
}

export function ComboBoxExample({
    size,
    fillMode,
    state,
}: {
    size: ComboBoxSize;
    fillMode: ComboBoxFillMode;
    state: ComboBoxState;
}) {
    const id = `combobox-${size.value}-${fillMode.value}-${state.name.toLowerCase().replace(/ /g, '-')}`;
    const width = state.name === 'Expanded' && size.name === 'Large' ? undefined : 174;
    const expanded = state.name === 'Expanded';

    return (
        <div
            data-figma-component="ComboBox"
            data-figma-variant={`Size=${size.name}, Fill Mode=${fillMode.name}, State=${state.name}`}
            style={controlStyle(width)}
        >
            <Combobox
                id={id}
                size={size.value}
                fillMode={fillMode.value}
                style={width === undefined ? undefined : { width }}
                data-figma-name="_Base ComboBox"
                data-figma-instance="_Base ComboBox"
                data-figma-instance-variant={`Size=${size.name}`}
                {...inputProps(size.name, fillMode.name, state.name)}
                {...stateProps(state.name)}
                {...(expanded ? { opened: true, popup: regularPopup(size.value, id) } : {})}
            />
        </div>
    );
}

export function GroupingComboBoxExample({
    size,
    fillMode,
}: {
    size: ComboBoxSize;
    fillMode: ComboBoxFillMode;
}) {
    const id = `combobox-grouping-${size.value}-${fillMode.value}`;
    const example = groupingValues[size.name][fillMode.name];
    const width = size.name === 'Large' ? undefined : 174;

    return (
        <div
            data-figma-component="Grouping ComboBox"
            data-figma-variant={`Size=${size.name}, Fill Mode=${fillMode.name}`}
            style={controlStyle(width)}
        >
            <Combobox
                id={id}
                size={size.value}
                fillMode={fillMode.value}
                style={width === undefined ? undefined : { width }}
                value={example.value}
                focus={example.state === 'Focus'}
                opened
                popup={groupedPopup(size.value, id)}
                data-figma-name="ComboBox"
                data-figma-instance="ComboBox"
                data-figma-instance-variant={`Size=${size.name}, Fill Mode=${fillMode.name}, State=${example.state}`}
            />
        </div>
    );
}

export function DropDownButtonExample({ state }: { state: 'Normal' | 'Hover' }) {
    return (
        <Input
            className="k-combobox"
            size="small"
            fillMode="solid"
            style={{ width: 174 }}
            data-figma-component="DropDown Button"
            data-figma-component-part=".k-input-button"
            data-figma-variant={`State=${state}`}
        >
            <InputInnerInput
                id={`combobox-dropdown-button-${state.toLowerCase()}`}
                role="combobox"
                aria-haspopup="listbox"
                aria-expanded="false"
            />
            <Button
                className="k-input-button"
                icon={
                    <Icon
                        icon="chevron-down"
                        className="k-button-icon"
                        data-figma-name="Icon"
                    />
                }
                size="small"
                fillMode="solid"
                hover={state === 'Hover'}
                aria-label="Open popup"
                tabIndex={-1}
                data-figma-name="DropDown Button"
                data-figma-instance="DropDown Button"
                data-figma-instance-variant="State=Normal"
            />
        </Input>
    );
}

export function BaseComboBoxExample({ size }: { size: ComboBoxSize }) {
    const fixedWidth = size.name === 'Small' ? 170 : size.name === 'Medium' ? 191 : undefined;

    return (
        <Combobox
            id={`combobox-base-${size.value}`}
            size={size.value}
            fillMode="solid"
            style={fixedWidth === undefined ? undefined : { width: fixedWidth }}
            placeholder="Placeholder"
            data-figma-component="_Base ComboBox"
            data-figma-variant={`Size=${size.name}`}
            data-figma-name="_Base ComboBox"
        />
    );
}

export const comboBoxGroupCaptionWidths: Record<ComboBoxSizeName, Record<ComboBoxFillName, number>> = {
    Medium: { Solid: 183, Outline: 254, Flat: 231 },
    Small: { Solid: 228, Outline: 245, Flat: 222 },
    Large: { Solid: 227, Outline: 244, Flat: 221 },
};
