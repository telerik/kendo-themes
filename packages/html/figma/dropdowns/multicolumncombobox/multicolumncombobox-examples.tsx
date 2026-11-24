import { Badge } from '../../../src/badge';
import { Checkbox } from '../../../src/checkbox';
import { DropdownGrid } from '../../../src/dropdowngrid';
import { Icon } from '../../../src/icon';
import {
    DataTable,
    TableBody,
    TableGroupRow,
    TableHeader,
    TableList,
    TableListRow,
    TableListTd,
    TableRow,
    TableTh,
    TableThead,
} from '../../../src/table';

export const sizes = [
    { label: 'Medium', value: 'medium' },
    { label: 'Small', value: 'small' },
    { label: 'Large', value: 'large' },
] as const;

export const fillModes = [
    { label: 'Solid', value: 'solid' },
    { label: 'Outline', value: 'outline' },
    { label: 'Flat', value: 'flat' },
] as const;

export const states = [
    'Normal',
    'Hover',
    'Focus',
    'Placeholder',
    'Invalid',
    'Invalid Focus',
    'Disabled',
] as const;

export const expandedTypes = [ 'Basic', 'Grouping' ] as const;

type SizeLabel = typeof sizes[number]['label'];
type FillModeLabel = typeof fillModes[number]['label'];
type StateLabel = typeof states[number];
type ExpandedType = typeof expandedTypes[number];

const inputText: Record<SizeLabel, Record<FillModeLabel, string[]>> = {
    Medium: {
        Solid: [ 'Combobox', 'Combobox ', 'Combobox ', 'Placeholder', '--- ', 'Combobox', 'Combobox' ],
        Outline: [ 'Combobox', 'Combobox', 'Combobox', 'Placeholder', '--- ', 'Combobox', 'Combobox' ],
        Flat: [ 'Combobox', 'Combobox', 'Combobox', 'Placeholder', '---', 'Combobox', 'Combobox' ],
    },
    Small: {
        Solid: [ 'Placeholder', 'Placeholder', 'Placeholder', 'Placeholder', '---  ', '---  ', 'Placeholder' ],
        Outline: [ 'Placeholder', 'Placeholder', 'Placeholder', 'Placeholder', '---  ', '--- ', 'Placeholder' ],
        Flat: [ 'Placeholder', 'Placeholder', 'Placeholder', 'Placeholder', '---  ', '--- ', 'Placeholder' ],
    },
    Large: {
        Solid: [ 'ComboBox', 'ComboBox', 'ComboBox ', 'Placeholder', '---', '--- ', 'ComboBox ' ],
        Outline: [ 'ComboBox', 'ComboBox', 'ComboBox', 'Placeholder', '--- ', '--- ', 'ComboBox ' ],
        Flat: [ 'ComboBox', 'ComboBox', 'ComboBox ', 'Placeholder', '---', '--- ', 'ComboBox ' ],
    },
};

const controlWidth: Record<SizeLabel, Record<FillModeLabel, Array<number | undefined>>> = {
    Medium: {
        Solid: [ 174, 173.844, 174, 174, 174, 174, 174 ],
        Outline: [ 174, 173.844, 174, 174, 174, 174, 174 ],
        Flat: [ 174, 173.844, 174, 174, 174, 174, 174 ],
    },
    Small: {
        Solid: [ 174, 173.844, 174, 174, 174, 174, 174 ],
        Outline: [ 174, 173.844, 174, 174, 174, 174, 174 ],
        Flat: [ 174, 173.844, 174, 174, 174, 174, 174 ],
    },
    Large: {
        Solid: [ 174, 174, 174, 174, 191, 191, 174 ],
        Outline: [ 174, 174, 174, 174, 192, 192, undefined ],
        Flat: [ undefined, undefined, undefined, undefined, 190, 190, 190 ],
    },
};

function HeaderCell() {
    return (
        <TableTh data-figma-name="Header Cell" style={{ position: 'relative' }}>
            <span data-figma-name="Text">Header Cell</span>
            <span
                data-figma-name="Icon"
                data-figma-hidden=""
                aria-hidden="true"
                style={{ position: 'absolute', left: 10, top: 13, width: 16, height: 16, visibility: 'hidden' }}
            >
                <Checkbox
                    size="medium"
                    checked={true}
                    aria-label="Label"
                    data-figma-name="Checkbox"
                />
            </span>
            <span
                data-figma-name="Indicator"
                data-figma-hidden=""
                aria-hidden="true"
                style={{ position: 'absolute', right: 10, top: 11, display: 'flex', alignItems: 'center', gap: 8, visibility: 'hidden' }}
            >
                <Icon icon="sort-asc-small" variant="outline" data-figma-name="Sort Icon" />
                <span data-figma-name="1">1</span>
            </span>
        </TableTh>
    );
}

function PopupGrid({ type, id }: { type: ExpandedType; id: string }) {
    return (
        <DataTable style={{ position: 'relative', width: 400 }}>
            <TableHeader data-figma-name="Header">
                <colgroup>
                    <col style={{ width: 200 }} />
                    <col style={{ width: 200 }} />
                </colgroup>
                <TableThead>
                    {type === 'Grouping' && (
                        <TableGroupRow data-figma-name="Grouping Row">
                            <TableTh colspan={2} data-figma-name="Table Index">
                                <Icon icon="chevron-right" data-figma-name="Grouping Row Icon" />
                                <span>Group Title</span>
                            </TableTh>
                        </TableGroupRow>
                    )}
                    <TableRow data-figma-name="Header Row">
                        <HeaderCell />
                        <HeaderCell />
                    </TableRow>
                </TableThead>
            </TableHeader>
            <TableBody data-figma-name="Content">
                <TableList id={`${id}-table-list`} role="listbox" aria-label="Options">
                    {[ 1, 2, 3 ].map((row) => (
                        <TableListRow
                            key={row}
                            role="option"
                            alt={row !== 2}
                            data-figma-name={`Row ${row}`}
                        >
                            <TableListTd text="Grid Cell" style={{ width: 200 }} data-figma-name="Grid Cell" />
                            <TableListTd text="Grid Cell" style={{ width: 200 }} data-figma-name="Grid Cell" />
                        </TableListRow>
                    ))}
                </TableList>
            </TableBody>
            {type === 'Grouping' && (
                <Badge
                    size="medium"
                    rounded="none"
                    fillMode="solid"
                    themeColor="primary"
                    icon="star"
                    endIcon="star"
                    data-figma-name="Badge"
                    style={{ position: 'absolute', right: 1, top: 141 }}
                >
                    Group Title
                </Badge>
            )}
        </DataTable>
    );
}

export function renderPublicVariant(
    size: typeof sizes[number],
    fillMode: typeof fillModes[number],
    state: StateLabel
) {
    const stateIndex = states.indexOf(state);
    const value = inputText[size.label][fillMode.label][stateIndex];
    const width = controlWidth[size.label][fillMode.label][stateIndex];
    const placeholderState = state === 'Placeholder';
    const invalid = state === 'Invalid' || state === 'Invalid Focus';

    return (
        <DropdownGrid
            data-figma-name="ComboBox"
            data-figma-component="MultiColumnComboBox"
            data-figma-variant={`Size=${size.label}, Fill Mode=${fillMode.label}, State=${state}`}
            aria-label="MultiColumnComboBox"
            size={size.value}
            fillMode={fillMode.value}
            style={width === undefined ? undefined : { width }}
            value={placeholderState ? undefined : value}
            placeholder={placeholderState ? value : undefined}
            hover={state === 'Hover'}
            focus={state === 'Focus' || state === 'Invalid Focus'}
            invalid={invalid}
            disabled={state === 'Disabled'}
        />
    );
}

export function renderExpandedVariant(type: ExpandedType) {
    const id = `multicolumncombobox-${type.toLowerCase()}`;

    return (
        <DropdownGrid
            data-figma-name="ComboBox"
            data-figma-component="Expanded MultiColumnComboBox"
            data-figma-variant={`Type=${type}`}
            aria-label="MultiColumnComboBox"
            id={id}
            size="medium"
            fillMode="solid"
            style={{ width: 174 }}
            value="Combobox"
            focus={true}
            opened={true}
            popup={<PopupGrid type={type} id={id} />}
        />
    );
}
