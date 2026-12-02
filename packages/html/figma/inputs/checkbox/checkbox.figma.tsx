import {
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
type State = 'Normal' | 'Hover' | 'Focus' | 'Invalid' | 'Disabled';
type LabelPosition = 'After' | 'Before';

const sizes: { value: Size; label: string }[] = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
];

const labelPositions: LabelPosition[] = [ 'After', 'Before' ];
const modes: Mode[] = [ 'Unselected', 'Selected', 'Indeterminate' ];
const states: State[] = [ 'Normal', 'Hover', 'Focus', 'Invalid', 'Disabled' ];
const variantColumns = labelPositions.flatMap(labelPosition => modes.map(mode => ({ mode, labelPosition })));
const rowsPerSize = states.length + 1;

function checkboxBaseVariant(size: string, labelPosition: LabelPosition) {
    return `Size=${size}, Label Position=${labelPosition}`;
}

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
    const suppliesStateLayers = (state === 'Normal' && mode !== 'Unselected')
        || (mode === 'Unselected' && state === 'Focus');

    return (
        <span
            data-figma-component="Checkbox"
            data-figma-variant={variant}
            data-figma-instance="_Base Checkbox"
            data-figma-instance-variant={checkboxBaseVariant(size.label, labelPosition)}
            data-figma-instance-add-state-layers={suppliesStateLayers ? '' : undefined}
            data-figma-name="_Base Checkbox"
        >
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

function BaseCheckboxExample({
    size,
    labelPosition,
}: {
    size: { value: Size; label: string };
    labelPosition: LabelPosition;
}) {
    const variant = checkboxBaseVariant(size.label, labelPosition);

    return (
        <Example label={variant}>
            <span data-figma-component="_Base Checkbox" data-figma-variant={variant}>
                <CheckboxControl
                    id={`checkbox-base-${size.value}-${labelPosition}`}
                    size={size.value}
                    mode="Unselected"
                    state="Normal"
                    labelPosition={labelPosition}
                />
            </span>
        </Example>
    );
}

function CheckboxMatrix() {
    return (
        <LayoutGrid
            name="Checkbox matrix"
            columns={2}
            gap={16}
            align="center"
            style={{ gridTemplateRows: `auto 8px repeat(${sizes.length * rowsPerSize}, auto) 8px` }}
        >
            {/* Let the set title and bordered set share the outer grid with the caption gutter. */}
            <style>{`
                [data-figma-name="Checkbox matrix"] > [data-figma-name="Checkbox presentation"] {
                    display: contents !important;
                }

                [data-figma-name="Checkbox matrix"] > [data-figma-name="Checkbox presentation"] > .layout-set-title {
                    grid-column: 2;
                    grid-row: 1;
                }
            `}</style>
            <ComponentSet
                name="Checkbox"
                layout="grid"
                columns={variantColumns.length}
                gap={24}
                style={{
                    gridColumn: 2,
                    gridRow: '2 / -1',
                    gridTemplateRows: 'subgrid',
                    rowGap: 'normal',
                    alignSelf: 'stretch',
                    paddingBlock: 0,
                }}
            >
                {sizes.map((size, sizeIndex) => (
                    <LayoutGrid
                        key={size.value}
                        columns="subgrid"
                        gap={16}
                        align="center"
                        style={{
                            gridRow: `${2 + sizeIndex * rowsPerSize} / span ${rowsPerSize}`,
                            gridTemplateRows: 'subgrid',
                            rowGap: 'normal',
                            alignSelf: 'stretch',
                            justifyItems: 'start',
                        }}
                    >
                        {variantColumns.map(({ mode, labelPosition }) => (
                            <Example
                                key={`${mode}-${labelPosition}`}
                                label={`${size.label} ${mode} - Label ${labelPosition}`}
                                style={{ marginBlockStart: sizeIndex === 0 ? 0 : 24 }}
                            />
                        ))}
                        {states.flatMap(state => variantColumns.map(({ mode, labelPosition }) => (
                            state === 'Invalid' && mode !== 'Unselected'
                                ? <span key={`${state}-${mode}-${labelPosition}`} aria-hidden="true" />
                                : (
                                    <CheckboxVariant
                                        key={`${state}-${mode}-${labelPosition}`}
                                        size={size}
                                        mode={mode}
                                        state={state}
                                        labelPosition={labelPosition}
                                    />
                                )
                        )))}
                    </LayoutGrid>
                ))}
            </ComponentSet>
            {sizes.flatMap((size, sizeIndex) => states.map((state, stateIndex) => (
                <Example
                    key={`${size.value}-${state}`}
                    label={state}
                    style={{
                        gridColumn: 1,
                        gridRow: 4 + sizeIndex * rowsPerSize + stateIndex,
                        justifySelf: 'end',
                    }}
                />
            )))}
        </LayoutGrid>
    );
}

export default function CheckboxFigmaPage() {
    return (
        <Page gap={96}>
            <PageHeader gap={48} align="center" style={{ justifyContent: 'space-between' }}>
                <Column gap={16}>
                    <h1>Checkbox</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/inputs/checkboxes/">Documentation</a>
                    <p>Checkboxes indicate non-binary choices or allow users to select one or more options from a multiple-choice list.</p>
                </Column>
                <Frame
                    name="Checkbox header illustration placeholder"
                    style={{ width: 496.923, height: 266 }}
                    aria-hidden="true"
                />
            </PageHeader>

            <CheckboxMatrix />

            <Frame name="_Base Checkbox examples" layout="column" gap={24}>
                <LayoutGrid columns={6} gap={24} align="start">
                    {sizes.flatMap(size => labelPositions.map(labelPosition => (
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
