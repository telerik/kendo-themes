import { RadioButtonWithLabelAfter, RadioButtonWithLabelBefore, RadioGroup, RadioItem } from '../../../src/radio';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type Size = 'small' | 'medium' | 'large';
type Mode = 'Selected' | 'Unselected';
type ButtonState = 'Normal' | 'Hover' | 'Focus' | 'Disabled' | 'Invalid';
type LabelPosition = 'After' | 'Before';
type GroupState = 'Default' | 'Disabled';
type Orientation = 'vertical' | 'horizontal';

const sizes: { value: Size; label: string }[] = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
];

const labelPositions: LabelPosition[] = [ 'After', 'Before' ];

const modes: { value: Mode; states: ButtonState[] }[] = [
    { value: 'Unselected', states: [ 'Normal', 'Hover', 'Focus', 'Invalid', 'Disabled' ] },
    { value: 'Selected', states: [ 'Normal', 'Hover', 'Focus', 'Disabled' ] },
];

const groupItems: { mode: Mode; state: ButtonState }[] = [
    { mode: 'Selected', state: 'Normal' },
    { mode: 'Unselected', state: 'Normal' },
    { mode: 'Unselected', state: 'Normal' },
];

const orientations: { value: Orientation; label: string }[] = [
    { value: 'vertical', label: 'Vertical' },
    { value: 'horizontal', label: 'Horizontal' },
];

const groupStates: GroupState[] = [ 'Default', 'Disabled' ];

function DocumentationLink({ href }: { href: string }) {
    return (
        <a
            data-figma-name="Link"
            data-figma-instance="Link"
            href={href}
            style={{ color: 'var(--kendo-color-secondary)', fontSize: 20, textTransform: 'uppercase' }}
        >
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
    );
}

function SchematicPlaceholder({ name }: { name: string }) {
    return (
        <Frame
            name={name}
            aria-hidden="true"
            data-figma-sizing="fixed,fixed"
            data-figma-fill="--kendo-color-base"
            style={{
                width: 496.923,
                height: 266,
                boxSizing: 'border-box',
                borderRadius: 24,
                background: 'var(--kendo-color-base)',
            }}
        />
    );
}

function RadioControl({
    id,
    name = id,
    size,
    mode,
    labelPosition,
    state,
    optionalLabel = false,
}: {
    id: string;
    name?: string;
    size: Size;
    mode: Mode;
    labelPosition: LabelPosition;
    state: ButtonState;
    optionalLabel?: boolean;
}) {
    const RadioWithLabel = labelPosition === 'Before' ? RadioButtonWithLabelBefore : RadioButtonWithLabelAfter;
    return (
        <RadioWithLabel
            id={id}
            name={name}
            size={size}
            checked={mode === 'Selected'}
            readOnly
            hover={state === 'Hover'}
            focus={state === 'Focus'}
            disabled={state === 'Disabled'}
            invalid={state === 'Invalid'}
            data-figma-name="RadioButton"
        >
            <span data-figma-name="Label">
                Label
            </span>
            {optionalLabel && (
                <span data-figma-name="(Optional)" data-figma-hidden="" aria-hidden="true" hidden>
                    (Optional)
                </span>
            )}
        </RadioWithLabel>
    );
}

function RadioButtonVariant({
    size,
    mode,
    labelPosition,
    state,
}: {
    size: { value: Size; label: string };
    mode: Mode;
    labelPosition: LabelPosition;
    state: ButtonState;
}) {
    const variant = `Size=${size.label}, Mode=${mode}, State=${state}, Label Position=${labelPosition}`;
    const id = `radio-${size.value}-${mode}-${labelPosition}-${state}`;

    return (
        <span data-figma-component="RadioButton" data-figma-variant={variant}>
            <RadioControl
                id={id}
                size={size.value}
                mode={mode}
                labelPosition={labelPosition}
                state={state}
            />
        </span>
    );
}

function BaseRadioButton({ size, labelPosition }: { size: { value: Size; label: string }; labelPosition: LabelPosition }) {
    const variant = `Size=${size.label}, Label Position=${labelPosition}`;
    const id = `base-radio-${size.value}-${labelPosition}`;

    return (
        <span data-figma-component="_Base RadioButton" data-figma-variant={variant}>
            <RadioControl
                id={id}
                size={size.value}
                mode="Unselected"
                labelPosition={labelPosition}
                state="Normal"
                optionalLabel
            />
        </span>
    );
}

function RadioGroupVariant({
    size,
    orientation,
    labelPosition,
    state,
}: {
    size: { value: Size; label: string };
    orientation: { value: Orientation; label: string };
    labelPosition: LabelPosition;
    state: GroupState;
}) {
    const variant = `Size=${size.label}, Orientation=${orientation.label}, Label Position=${labelPosition}, State=${state}`;
    const name = `radio-group-${size.value}-${orientation.value}-${labelPosition}-${state}`;
    const itemState: ButtonState = state === 'Disabled' ? 'Disabled' : 'Normal';

    return (
        <RadioGroup
            layout={orientation.value}
            data-figma-component="RadioGroup"
            data-figma-variant={variant}
            data-figma-slot-inside="RadioGroup Slot"
        >
            {groupItems.map(({ mode }, index) => (
                <RadioItem
                    key={`${name}-${index}`}
                    className={state === 'Disabled' ? 'k-disabled' : undefined}
                    data-figma-instance="RadioButton"
                    data-figma-name="RadioButton"
                    data-figma-instance-variant={`Size=${size.label}, Mode=${mode}, Label Position=${labelPosition}, State=${itemState}`}
                >
                    <RadioControl
                        id={`${name}-${index}`}
                        name={name}
                        size={size.value}
                        mode={mode}
                        labelPosition={labelPosition}
                        state={itemState}
                    />
                </RadioItem>
            ))}
        </RadioGroup>
    );
}

export default function RadioButtonFigmaPage() {
    return (
        <Page name="RadioButton page" gap={64}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={48} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <SchematicPlaceholder name="components-radiobutton-schematic" />
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1>RadioButton</h1>
                            <DocumentationLink href="https://www.telerik.com/kendo-react-ui/components/inputs/radio-button" />
                            <p>
                                RadioButtons allow for single selections out of predefined sets of mutually exclusive options.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <Column name="RadioButton base examples" gap={24}>
                <ComponentSet name="_Base RadioButton" layout="column" gap={24} padding={24}>
                    <LayoutGrid name="RadioButton bases by size" columns={3} gap={48}>
                        {sizes.map(size => (
                            <Column key={size.value} name={`${size.label} RadioButton bases`} gap={12}>
                                <h2>{size.label}</h2>
                                <Row name={`${size.label} base variants`} gap={24}>
                                    {labelPositions.map(labelPosition => (
                                        <Example
                                            key={`${size.value}-${labelPosition}`}
                                            label={`_Base RadioButton · Size=${size.label} · Label Position=${labelPosition}`}
                                        >
                                            <BaseRadioButton size={size} labelPosition={labelPosition} />
                                        </Example>
                                    ))}
                                </Row>
                            </Column>
                        ))}
                    </LayoutGrid>
                </ComponentSet>
            </Column>

            <Row name="RadioButton and RadioGroup variants" gap={64} align="start">
                <ComponentSet name="RadioButton" layout="column" gap={24} padding={24}>
                    {sizes.map(size => (
                        <Example key={size.value} label={size.label} gap={12}>
                            <LayoutGrid name={`${size.label} RadioButton variants`} columns={4} gap={24}>
                                {labelPositions.flatMap(labelPosition => modes.map(({ value: mode, states }) => (
                                    <Column
                                        key={`${mode}-${labelPosition}`}
                                        name={`${mode} / Label ${labelPosition}`}
                                        gap={12}
                                    >
                                        <span>{`${mode} / Label ${labelPosition}`}</span>
                                        {states.map(state => (
                                            <Row
                                                key={state}
                                                name={`${size.label} / ${mode} / ${state} / ${labelPosition}`}
                                                gap={8}
                                                align="center"
                                            >
                                                <span>{state}</span>
                                                <RadioButtonVariant
                                                    size={size}
                                                    mode={mode}
                                                    labelPosition={labelPosition}
                                                    state={state}
                                                />
                                            </Row>
                                        ))}
                                    </Column>
                                )))}
                            </LayoutGrid>
                        </Example>
                    ))}
                </ComponentSet>

                <Column name="RadioGroup section" gap={24}>
                    <Row name="RadioGroup header content" gap={32} align="center">
                        <SchematicPlaceholder name="components-radiogroup-schematic" />
                        <Column name="RadioGroup header text" gap={24}>
                            <h2>RadioGroup</h2>
                            <DocumentationLink href="https://www.telerik.com/kendo-react-ui/components/inputs/radio-group" />
                            <p>
                                The RadioGroup component presents a list of radio buttons that allows users to make a single
                                selection from a predefined set of mutually exclusive options.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                    <ComponentSet
                        name="RadioGroup"
                        layout="grid"
                        columns={4}
                        gap={24}
                        padding={24}
                    >
                        {sizes.map(size => (
                            <Example
                                key={size.value}
                                label={size.label}
                                layout="grid"
                                columns="subgrid"
                                gap={12}
                            >
                                <LayoutGrid
                                    name={`${size.label} RadioGroup variants`}
                                    columns="subgrid"
                                    gap={24}
                                >
                                    {labelPositions.flatMap(labelPosition => orientations.map(orientation => (
                                        <LayoutGrid
                                            key={`${orientation.value}-${labelPosition}`}
                                            name={`${orientation.label} / Label ${labelPosition}`}
                                            columns="subgrid"
                                            columnSpan={1}
                                            gap={12}
                                        >
                                            <span>{`${orientation.label} / Label ${labelPosition}`}</span>
                                            {groupStates.map(state => (
                                                <Frame
                                                    key={state}
                                                    name={state}
                                                    layout="grid"
                                                    columns="subgrid"
                                                    gap={8}
                                                    style={{ justifyItems: 'start' }}
                                                >
                                                    <span>{state}</span>
                                                    <RadioGroupVariant
                                                        size={size}
                                                        orientation={orientation}
                                                        labelPosition={labelPosition}
                                                        state={state}
                                                    />
                                                </Frame>
                                            ))}
                                        </LayoutGrid>
                                    )))}
                                </LayoutGrid>
                            </Example>
                        ))}
                    </ComponentSet>
                </Column>
            </Row>
        </Page>
    );
}
