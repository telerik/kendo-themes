import './autocomplete.css';
import { Autocomplete } from '../../../src/autocomplete';
import { Input, InputClearValue, InputInnerInput } from '../../../src/input';
import { List, ListContent, ListItem } from '../../../src/list';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium', inputWidth: 174, expandedWidth: 174, popupContentWidth: 158 },
    { value: 'small', label: 'Small', inputWidth: 174, expandedWidth: 174, popupContentWidth: 158 },
    { value: 'large', label: 'Large', inputWidth: 174, expandedWidth: 189, popupContentWidth: 173 },
] as const;

const fillModes = [
    { value: undefined, label: 'Default', caption: 'Solid' },
    { value: 'outline', label: 'Outline', caption: 'Outline' },
    { value: 'flat', label: 'Flat', caption: 'Flat' },
] as const;

type RegularStateLabel = 'Normal' | 'Hover' | 'Focus' | 'Invalid' | 'Invalid Focus' | 'Placeholder' | 'Disabled';
type RegularState = {
    label: RegularStateLabel;
    caption: string;
    hover?: boolean;
    focus?: boolean;
    invalid?: boolean;
    placeholder?: boolean;
    disabled?: boolean;
};

const regularStates: RegularState[] = [
    { label: 'Normal', caption: 'NORMAL' },
    { label: 'Hover', caption: 'HOVER', hover: true },
    { label: 'Focus', caption: 'Focus', focus: true },
    { label: 'Invalid', caption: 'Invalid', invalid: true },
    { label: 'Invalid Focus', caption: 'Invalid Focus', invalid: true, focus: true },
    { label: 'Placeholder', caption: 'Placeholder', placeholder: true },
    { label: 'Disabled', caption: 'DISABLED', disabled: true },
];

type Size = typeof sizes[number];
type FillMode = typeof fillModes[number];

function popupContent(size: Size, id: string) {
    return (
        <List
            size={size.value}
            data-figma-name="AutoComplete Slot"
            data-figma-slot="AutoComplete Slot"
            style={{ width: size.popupContentWidth }}
        >
            <ListContent listboxId={`${id}-listbox`} aria-label="Suggestions">
                {[0, 1, 2, 3].map(item => (
                    <ListItem
                        key={item}
                        text="List Item"
                        data-figma-name="List Item"
                        data-figma-instance="List Item"
                    />
                ))}
            </ListContent>
        </List>
    );
}

function AutoCompleteExample({
    size,
    fillMode,
    state,
}: {
    size: Size;
    fillMode: FillMode;
    state: 'Expanded' | RegularState;
}) {
    const expanded = state === 'Expanded';
    const regularState = state === 'Expanded' ? undefined : state;
    const stateName = regularState ? regularState.label : 'Expanded';
    const id = `autocomplete-${size.value}-${fillMode.label.toLowerCase()}-${stateName.toLowerCase().replace(/ /g, '-')}`;
    const hideClearButton = regularState?.label === 'Disabled' || regularState?.label === 'Placeholder';
    const showClearButton = !(
        size.label === 'Medium' &&
        fillMode.label !== 'Flat' &&
        hideClearButton
    );

    const example = (
        <Autocomplete
            id={id}
            aria-label="AutoComplete"
            data-figma-name="AutoComplete"
            data-figma-component="AutoComplete"
            data-figma-variant={`Size=${size.label}, Fill Mode=${fillMode.label}, State=${stateName}`}
            size={size.value}
            fillMode={fillMode.value}
            showClearButton={showClearButton}
            value={regularState?.placeholder ? undefined : 'AutoComplete'}
            placeholder={regularState?.placeholder ? 'Placeholder' : undefined}
            hover={regularState?.hover}
            focus={regularState?.focus || expanded}
            invalid={regularState?.invalid}
            disabled={regularState?.disabled}
            opened={expanded}
            popup={expanded ? popupContent(size, id) : undefined}
            style={{ width: expanded ? size.expandedWidth : size.inputWidth }}
        />
    );

    return (
        <Example label={regularState ? regularState.caption : 'Expanded'} gap={12}>
            {expanded ? (
                <Frame
                    name="AutoComplete popup anchor"
                    data-autocomplete-popup-anchor=""
                    data-figma-preserve-popup-position=""
                    gap={0}
                    style={{ position: 'relative' }}
                >
                    {example}
                </Frame>
            ) : example}
        </Example>
    );
}

function ClearButtonExamples() {
    return (
        <Example label="Icon Button" gap={16}>
            <Row name="Clear Button examples" gap={32} align="start">
                {(['Normal', 'Hover'] as const).map(state => (
                    <Example key={state} label={state} gap={8}>
                        <Input
                            className="k-autocomplete"
                            size="medium"
                            hover={state === 'Hover'}
                            style={{ width: 174 }}
                        >
                            <InputInnerInput
                                value="AutoComplete"
                                role="combobox"
                                aria-haspopup="listbox"
                                aria-expanded="false"
                                aria-label="AutoComplete"
                            />
                            <InputClearValue
                                value="AutoComplete"
                                className={state === 'Hover' ? 'k-hover' : undefined}
                            />
                        </Input>
                    </Example>
                ))}
            </Row>
        </Example>
    );
}

export default function AutoCompleteFigmaPage() {
    return (
        <Page name="AutoComplete page" gap={96}>
            <PageHeader name="Header" data-figma-instance="_Base Figma Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    aria-hidden="true"
                    style={{
                        width: 496.923,
                        height: 266,
                        boxSizing: 'border-box',
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column name="Header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1>AutoComplete</h1>
                    <a data-figma-name="Link" data-figma-instance="Link" href="https://www.telerik.com/kendo-react-ui/components/dropdowns/autocomplete">
                        <Icon
                            icon="hyperlink-open"
                            size="small"
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            data-figma-swap="Instance"
                        />
                        <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                            DOCUMENTATION
                        </span>
                    </a>
                    <p>
                        The AutoComplete component provides suggestions as you type, making it easier and faster to input data.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet
                name="AutoComplete"
                layout="grid"
                columns={fillModes.length * 2}
                gap={32}
                padding={24}
                style={{ columnGap: 24 }}
            >
                {sizes.map(size => (
                    <Frame
                        key={size.value}
                        name={`${size.label} variants`}
                        layout="grid"
                        columns="subgrid"
                        gap={24}
                    >
                        <LayoutGrid
                            name={`${size.label} fill modes`}
                            columns="subgrid"
                            gap={24}
                            align="start"
                            style={{ justifyItems: 'start' }}
                        >
                            {fillModes.map(fillMode => (
                                <Example
                                    key={fillMode.label}
                                    label={`${size.label} ${fillMode.caption} Autocomplete`}
                                    gap={16}
                                    layout="grid"
                                    columns="subgrid"
                                    columnSpan={2}
                                    style={{ columnGap: 16 }}
                                >
                                    <LayoutGrid
                                        name={`${size.label} ${fillMode.label} specimens`}
                                        columns="subgrid"
                                        gap={16}
                                        align="start"
                                        style={{ justifyItems: 'start' }}
                                    >
                                        <AutoCompleteExample
                                            size={size}
                                            fillMode={fillMode}
                                            state="Expanded"
                                        />
                                        <Column name={`${fillMode.label} states`} gap={8}>
                                            {regularStates.map(state => (
                                                <AutoCompleteExample
                                                    key={state.label}
                                                    size={size}
                                                    fillMode={fillMode}
                                                    state={state}
                                                />
                                            ))}
                                        </Column>
                                    </LayoutGrid>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Frame>
                ))}
            </ComponentSet>

            <ClearButtonExamples />
        </Page>
    );
}
