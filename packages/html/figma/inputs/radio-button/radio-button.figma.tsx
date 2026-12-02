import { RadioButtonWithLabelAfter, RadioButtonWithLabelBefore } from '../../../src/radio';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type Size = 'small' | 'medium' | 'large';
type Mode = 'Selected' | 'Unselected';
type ButtonState = 'Normal' | 'Hover' | 'Focus' | 'Disabled' | 'Invalid';
type LabelPosition = 'After' | 'Before';

const sizes: { value: Size; label: string }[] = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
];

const labelPositions: LabelPosition[] = [ 'After', 'Before' ];

const modes: Mode[] = [ 'Unselected', 'Selected' ];
const states: ButtonState[] = [ 'Normal', 'Hover', 'Focus', 'Invalid', 'Disabled' ];
const variantColumns = labelPositions.flatMap(labelPosition => modes.map(mode => ({ mode, labelPosition })));
const rowsPerSize = states.length + 1;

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

function RadioButtonMatrix() {
    return (
        <LayoutGrid
            name="RadioButton matrix"
            columns={2}
            gap={16}
            align="center"
            style={{ gridTemplateRows: `auto 8px repeat(${sizes.length * rowsPerSize}, auto) 8px` }}
        >
            <style>{`
                [data-figma-name="RadioButton matrix"] > [data-figma-name="RadioButton presentation"] {
                    display: contents !important;
                }

                [data-figma-name="RadioButton matrix"] > [data-figma-name="RadioButton presentation"] > .layout-set-title {
                    grid-column: 2;
                    grid-row: 1;
                }
            `}</style>
            <ComponentSet
                name="RadioButton"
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
                            state === 'Invalid' && mode === 'Selected'
                                ? <span key={`${state}-${mode}-${labelPosition}`} aria-hidden="true" />
                                : (
                                    <RadioButtonVariant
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

            <RadioButtonMatrix />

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

        </Page>
    );
}
