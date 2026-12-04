import { Chip, ChipAction, ChipList } from '../../../src/chip';
import { Input, InputClearValue, InputInnerInput, InputLoadingIcon, InputValidationIcon } from '../../../src/input';
import { List, ListContent, ListItem } from '../../../src/list';
import { MULTISELECT_CLASSNAME, MultiSelect } from '../../../src/multiselect';

export const multiSelectSizes = [
    { label: 'Medium', value: 'medium', width: 174, baseWidth: 204 },
    { label: 'Small', value: 'small', width: 171, baseWidth: 190 },
    { label: 'Large', value: 'large', width: 188, baseWidth: 220 },
] as const;

export const multiSelectFillModes = [
    { label: 'Solid', value: 'solid' },
    { label: 'Outline', value: 'outline' },
    { label: 'Flat', value: 'flat' },
] as const;

export const multiSelectStates = [
    'Normal',
    'Hover',
    'Focus',
    'Placeholder',
    'Invalid',
    'Invalid Focus',
    'Disabled',
    'Expanded',
] as const;

type MultiSelectSize = typeof multiSelectSizes[number];
type MultiSelectFillMode = typeof multiSelectFillModes[number];
type MultiSelectState = typeof multiSelectStates[number];

function chipTags(size: MultiSelectSize['value'], labels: string[]) {
    return labels.map((text, index) => (
        <Chip
            key={`${size}-${index}-${text}`}
            size={size}
            fillMode="solid"
            themeColor="base"
            role="option"
            aria-selected="true"
            text={text}
            actions={<ChipAction type="remove" />}
        />
    ));
}

function popupContent(size: MultiSelectSize['value'], id: string) {
    return (
        <List size={size} data-figma-name="Popup" style={{ width: 288 }}>
            <ListContent listboxId={`${id}-listbox`} aria-label="Options">
                <ListItem id={`${id}-item-1`} data-figma-name="List Item" text="List Item" selected />
                <ListItem id={`${id}-item-2`} data-figma-name="List Item" text="List Item" selected />
                <ListItem id={`${id}-item-3`} data-figma-name="List Item" text="List Item" />
                <ListItem id={`${id}-item-4`} data-figma-name="List Item" text="List Item" />
            </ListContent>
        </List>
    );
}

export function MultiSelectExample({
    size,
    fillMode,
    state,
}: {
    size: MultiSelectSize;
    fillMode: MultiSelectFillMode;
    state: MultiSelectState;
}) {
    const expanded = state === 'Expanded';
    const invalid = state === 'Invalid' || state === 'Invalid Focus';
    const id = `multiselect-${size.label.toLowerCase()}-${fillMode.label.toLowerCase()}-${state.toLowerCase().replace(/ /g, '-')}`;
    const tags = expanded ? [ 'Belgium', 'Bulgaria' ] : state === 'Placeholder' ? [] : [ 'Chip', 'Chip' ];

    return (
        <div
            data-figma-component="MultiSelect"
            data-figma-name="MultiSelect"
            data-figma-variant={`Size=${size.label}, Fill Mode=${fillMode.label}, State=${state}`}
            style={{
                display: 'inline-flex',
                flexDirection: 'column',
                position: 'relative',
                alignItems: 'flex-start',
                paddingBottom: expanded ? 240 : undefined,
            }}
        >
            <MultiSelect
                id={id}
                aria-label="Selected options"
                size={size.value}
                fillMode={fillMode.value}
                placeholder={state === 'Placeholder' ? 'Placeholder' : undefined}
                tags={tags.length ? <>{chipTags(size.value, tags)}</> : undefined}
                opened={expanded}
                popup={expanded ? popupContent(size.value, id) : undefined}
                hover={state === 'Hover'}
                focus={state === 'Focus' || state === 'Invalid Focus' || expanded}
                invalid={invalid}
                disabled={state === 'Disabled'}
                style={{ width: expanded ? 304 : size.width }}
            />
        </div>
    );
}

export function ClearButtonExample({ state }: { state: 'Normal' | 'Hover' }) {
    const tags = chipTags('medium', [ 'Chip', 'Chip' ]);

    return (
        <Input
            className={MULTISELECT_CLASSNAME}
            size="medium"
            fillMode="solid"
            data-figma-component="Clear Button"
            data-figma-component-part=".k-clear-value"
            data-figma-name="Clear Button"
            data-figma-variant={`State=${state}`}
            style={{ width: 204 }}
        >
            <div className="k-input-values">
                <ChipList size="medium">{tags}</ChipList>
                <InputInnerInput
                    role="combobox"
                    aria-haspopup="listbox"
                    aria-expanded="false"
                    aria-autocomplete="list"
                    aria-label="Selected options"
                />
            </div>
            <InputValidationIcon />
            <InputLoadingIcon />
            <InputClearValue value="value" className={state === 'Hover' ? 'k-hover' : undefined} />
        </Input>
    );
}

export function BaseMultiSelectExample({ size }: { size: MultiSelectSize }) {
    const tags = chipTags(size.value, [ 'Chip', 'Chip' ]);

    return (
        <Input
            className={MULTISELECT_CLASSNAME}
            size={size.value}
            data-figma-component="_Base MultiSelect"
            data-figma-name="_Base MultiSelect"
            data-figma-variant={`Size=${size.label}`}
            style={{ width: size.baseWidth }}
        >
            <div className="k-input-values">
                <ChipList size={size.value}>{tags}</ChipList>
                <InputInnerInput
                    role="combobox"
                    aria-haspopup="listbox"
                    aria-expanded="false"
                    aria-autocomplete="list"
                    aria-label="Selected options"
                />
            </div>
            <InputValidationIcon invalid />
            <InputLoadingIcon />
            <InputClearValue value="value" />
        </Input>
    );
}
