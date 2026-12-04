import { DropdownList } from '../../../src/dropdownlist';
import { List, ListContent, ListItem } from '../../../src/list';
import { Column } from '../../shared/layout';

export const dropDownListSizes = [
    { name: 'Medium', value: 'medium' },
    { name: 'Small', value: 'small' },
    { name: 'Large', value: 'large' },
] as const;

export const dropDownListFillModes = [
    { name: 'Solid', value: 'solid' },
    { name: 'Outline', value: 'outline' },
    { name: 'Flat', value: 'flat' },
] as const;

export const dropDownListStates = [
    { name: 'Normal', props: {} },
    { name: 'Hover', props: { hover: true } },
    { name: 'Focus', props: { focus: true } },
    { name: 'Invalid', props: { invalid: true } },
    { name: 'Invalid Focus', props: { invalid: true, focus: true } },
    { name: 'Disabled', props: { disabled: true } },
    { name: 'Expanded', props: { focus: true } },
] as const;

export type DropDownListSize = (typeof dropDownListSizes)[number];
export type DropDownListFillMode = (typeof dropDownListFillModes)[number];
export type DropDownListState = (typeof dropDownListStates)[number];

function DropDownListPopup({ size }: { size: DropDownListSize }) {
    return (
        <List size={size.value} style={{ width: 158 }}>
            <ListContent aria-label="Options">
                <ListItem>List Item</ListItem>
                <ListItem hover>List Item</ListItem>
                <ListItem>List Item</ListItem>
                <ListItem>List Item</ListItem>
            </ListContent>
        </List>
    );
}

export function DropDownListVariant({
    size,
    fillMode,
    state,
}: {
    size: DropDownListSize;
    fillMode: DropDownListFillMode;
    state: DropDownListState;
}) {
    const expanded = state.name === 'Expanded';

    return (
        <Column
            data-figma-component="DropDownList"
            data-figma-variant={`Size=${size.name}, Fill Mode=${fillMode.name}, State=${state.name}`}
            data-figma-preserve-popup-position={expanded ? '' : undefined}
            style={{ position: 'relative' }}
        >
            <DropdownList
                size={size.value}
                fillMode={fillMode.value}
                value="Dropdown List"
                aria-label="Select option"
                style={{ width: 174 }}
                {...state.props}
                opened={expanded}
                popup={expanded ? <DropDownListPopup size={size} /> : undefined}
            />
        </Column>
    );
}

export function DropDownListBase({ size }: { size: DropDownListSize }) {
    return (
        <Column
            data-figma-component="_Base DropDownList"
            data-figma-variant={`Size=${size.name}`}
            style={{ position: 'relative' }}
        >
            <DropdownList
                size={size.value}
                value="Dropdown List"
                aria-label="Select option"
                style={{ width: 174 }}
            />
        </Column>
    );
}
