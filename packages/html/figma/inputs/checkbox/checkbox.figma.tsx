import {
    CheckboxGroup,
    CheckboxItem,
    CheckboxWithLabelAfter,
    CheckboxWithLabelBefore,
} from '../../../src/checkbox';
import {
    Column,
    ComponentSet,
    Example,
    Frame,
    LayoutGrid,
    Page,
    PageHeader,
} from '../../shared/layout';

type Size = 'small' | 'medium' | 'large';
type Mode = 'Selected' | 'Unselected' | 'Indeterminate';
type State = 'Normal' | 'Hover' | 'Focus' | 'Disabled' | 'Invalid';
type LabelPosition = 'After' | 'Before';

const sizes: { value: Size; label: string }[] = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
];

const labelPositions: LabelPosition[] = [ 'After', 'Before' ];

const modes: { value: Mode; states: State[] }[] = [
    { value: 'Unselected', states: [ 'Normal', 'Hover', 'Focus', 'Disabled', 'Invalid' ] },
    { value: 'Selected', states: [ 'Normal', 'Hover', 'Focus', 'Disabled' ] },
    { value: 'Indeterminate', states: [ 'Normal', 'Hover', 'Focus', 'Disabled' ] },
];

const groupItems: { mode: Mode; state: State }[] = [
    { mode: 'Selected', state: 'Normal' },
    { mode: 'Unselected', state: 'Normal' },
    { mode: 'Unselected', state: 'Normal' },
    { mode: 'Unselected', state: 'Normal' },
    { mode: 'Unselected', state: 'Disabled' },
];

function CheckboxControl({
    id,
    size,
    mode,
    state,
    labelPosition,
}: {
    id: string;
    size: Size;
    mode: Mode;
    state: State;
    labelPosition: LabelPosition;
}) {
    const CheckboxWithLabel = labelPosition === 'Before'
        ? CheckboxWithLabelBefore
        : CheckboxWithLabelAfter;

    return (
        <CheckboxWithLabel
            id={id}
            size={size}
            checked={mode === 'Selected'}
            indeterminate={mode === 'Indeterminate'}
            hover={state === 'Hover'}
            focus={state === 'Focus'}
            disabled={state === 'Disabled'}
            invalid={state === 'Invalid'}
            data-figma-name="CheckBox"
        >
            <span data-figma-name="Label">Label</span>
            <span data-figma-name="(Optional)" data-figma-hidden="" hidden>(Optional)</span>
        </CheckboxWithLabel>
    );
}

function CheckboxVariant({
    size,
    mode,
    state,
    labelPosition,
}: {
    size: { value: Size; label: string };
    mode: Mode;
    state: State;
    labelPosition: LabelPosition;
}) {
    const variant = `Size=${size.label}, Mode=${mode}, State=${state}, Label Position=${labelPosition}`;
    const id = `checkbox-${size.value}-${mode}-${labelPosition}-${state}`;

    return (
        <span data-figma-component="Checkbox" data-figma-variant={variant}>
            <CheckboxControl
                id={id}
                size={size.value}
                mode={mode}
                state={state}
                labelPosition={labelPosition}
            />
        </span>
    );
}

function CheckboxGroupVariant({
    size,
    orientation,
    labelPosition,
}: {
    size: { value: Size; label: string };
    orientation: 'vertical' | 'horizontal';
    labelPosition: LabelPosition;
}) {
    const orientationLabel = orientation === 'vertical' ? 'Vertical' : 'Horizontal';
    const variant = `Size=${size.label}, Orientation=${orientationLabel}, Label Position=${labelPosition}`;

    return (
        <CheckboxGroup
            layout={orientation}
            data-figma-component="CheckboxGroup"
            data-figma-variant={variant}
            data-figma-slot-inside="CheckBox Group Slot"
        >
            {groupItems.map((item, index) => (
                <CheckboxItem
                    key={index}
                    data-figma-instance="Checkbox"
                    data-figma-name="Checkbox"
                    data-figma-instance-variant={`Size=${size.label}, Mode=${item.mode}, State=${item.state}, Label Position=${labelPosition}`}
                >
                    <CheckboxControl
                        id={`checkbox-group-${size.value}-${orientation}-${labelPosition}-${index}`}
                        size={size.value}
                        mode={item.mode}
                        state={item.state}
                        labelPosition={labelPosition}
                    />
                </CheckboxItem>
            ))}
        </CheckboxGroup>
    );
}

function BaseCheckboxExample({
    size,
    labelPosition,
}: {
    size: { value: Size; label: string };
    labelPosition: LabelPosition;
}) {
    const variant = `Size=${size.label}, Label Position=${labelPosition}`;

    return (
        <Example
            label={variant}
            data-figma-component="_Base Checkbox"
            data-figma-variant={variant}
        >
            <CheckboxControl
                id={`checkbox-base-${size.value}-${labelPosition}`}
                size={size.value}
                mode="Unselected"
                state="Normal"
                labelPosition={labelPosition}
            />
        </Example>
    );
}

export default function CheckboxFigmaPage() {
    return (
        <Page gap={96}>
            <PageHeader gap={48} align="center" style={{ justifyContent: 'space-between' }}>
                <Column gap={16}>
                    <h1>Checkbox</h1>
                    <p>Checkboxes indicate non-binary choices or allow users to select one or more options from a multiple-choice list.</p>
                </Column>
                <Frame
                    name="Checkbox header illustration placeholder"
                    style={{ width: 496.923, height: 266 }}
                    aria-hidden="true"
                />
            </PageHeader>

            <ComponentSet name="Checkbox" layout="column" gap={48}>
                {sizes.map(size => (
                    <Example key={size.value} label={`Size=${size.label}`} gap={24}>
                        <LayoutGrid columns={6} gap={24} align="start">
                            {labelPositions.flatMap(labelPosition => modes.map(mode => (
                                <Example
                                    key={`${mode.value}-${labelPosition}`}
                                    label={`Mode=${mode.value} · Label Position=${labelPosition}`}
                                    gap={12}
                                >
                                    {mode.states.map(state => (
                                        <Example key={state} label={`State=${state}`} gap={8}>
                                            <CheckboxVariant
                                                size={size}
                                                mode={mode.value}
                                                state={state}
                                                labelPosition={labelPosition}
                                            />
                                        </Example>
                                    ))}
                                </Example>
                            )))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>

            <PageHeader gap={48} align="center" style={{ justifyContent: 'space-between' }}>
                <Column gap={16}>
                    <h1>CheckboxGroup</h1>
                    <p>CheckboxGroups present lists of checkboxes that allow users to make multiple selections in a list of non-mutually exclusive choices.</p>
                </Column>
                <Frame
                    name="CheckboxGroup header illustration placeholder"
                    style={{ width: 496.923, height: 266 }}
                    aria-hidden="true"
                />
            </PageHeader>

            <ComponentSet
                name="CheckboxGroup"
                layout="grid"
                columns={4}
                gap={48}
                style={{ columnGap: 24 }}
            >
                {sizes.map(size => (
                    <Example
                        key={size.value}
                        label={`Size=${size.label}`}
                        layout="grid"
                        columns="subgrid"
                        gap={24}
                    >
                        <LayoutGrid columns="subgrid" gap={24} align="start">
                            {([ 'vertical', 'horizontal' ] as const).flatMap(orientation => labelPositions.map(labelPosition => (
                                <Example
                                    key={`${orientation}-${labelPosition}`}
                                    label={`${orientation === 'vertical' ? 'Vertical' : 'Horizontal'} · Label Position=${labelPosition}`}
                                    gap={12}
                                >
                                    <CheckboxGroupVariant
                                        size={size}
                                        orientation={orientation}
                                        labelPosition={labelPosition}
                                    />
                                </Example>
                            )))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>

            <Frame name="_Base Checkbox examples" layout="column" gap={24}>
                <LayoutGrid columns={6} gap={24} align="start">
                    {[ sizes[1], sizes[0], sizes[2] ].flatMap(size => labelPositions.map(labelPosition => (
                        <BaseCheckboxExample
                            key={`${size.value}-${labelPosition}`}
                            size={size}
                            labelPosition={labelPosition}
                        />
                    )))}
                </LayoutGrid>
            </Frame>
        </Page>
    );
}
