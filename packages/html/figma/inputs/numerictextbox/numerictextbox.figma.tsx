import { Icon } from '../../../src/icon';
import { NumericTextbox } from '../../../src/numerictextbox';
import { SpinButton } from '../../../src/spinbutton';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium', baseWidth: 220 },
    { value: 'small', label: 'Small', baseWidth: 220 },
    { value: 'large', label: 'Large', baseWidth: 293 },
] as const;

const fillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

const states = [
    'Normal',
    'Hover',
    'Focus',
    'Invalid',
    'Invalid Focus',
    'Placeholder',
    'Disabled',
    'Read-only',
] as const;

function renderNumericVariant(
    size: typeof sizes[number],
    fillMode: typeof fillModes[number],
    state: typeof states[number]
) {
    const variant = `Size=${size.label}, Fill Mode=${fillMode.label}, State=${state}`;
    const valueProps = state === 'Placeholder'
        ? { placeholder: 'Placeholder' }
        : { value: 'Text' };

    return (
        <NumericTextbox
            key={variant}
            id={`numerictextbox-${size.value}-${fillMode.value}-${state.toLowerCase().replace(/ /g, '-')}`}
            data-figma-name="NumericTextBox"
            data-figma-component="NumericTextBox"
            data-figma-variant={variant}
            aria-label="Numeric value"
            size={size.value}
            fillMode={fillMode.value}
            showClearButton
            showSpinButton
            style={{ width: 174 }}
            hover={state === 'Hover'}
            focus={state === 'Focus' || state === 'Invalid Focus'}
            invalid={state === 'Invalid' || state === 'Invalid Focus'}
            disabled={state === 'Disabled'}
            readonly={state === 'Read-only'}
            {...valueProps}
        />
    );
}

function renderSizeVariants(size: typeof sizes[number]) {
    return (
        <Example key={size.value} label={size.label} gap={24}>
            <LayoutGrid name={`${size.label} fill modes`} columns={3} gap={32}>
                {fillModes.map((fillMode) => (
                    <Example
                        key={fillMode.value}
                        label={`${size.label} / ${fillMode.label}`}
                        gap={12}
                    >
                        <Column name={`${fillMode.label} states`} gap={12}>
                            {states.map((state) => (
                                <Row key={state} name={`${state} state`} align="center" gap={12}>
                                    <span
                                        data-figma-name={state}
                                        style={{
                                            width: 96,
                                            flex: '0 0 96px',
                                            color: 'var(--kendo-color-subtle)',
                                            fontFamily: 'Inter, sans-serif',
                                            fontSize: 12,
                                            textAlign: 'right',
                                        }}
                                    >
                                        {state}
                                    </span>
                                    {renderNumericVariant(size, fillMode, state)}
                                </Row>
                            ))}
                        </Column>
                    </Example>
                ))}
            </LayoutGrid>
        </Example>
    );
}

function renderBaseExample(size: typeof sizes[number]) {
    const envelope = (
        <Icon
            icon="envelope"
            size="small"
            aria-hidden="true"
            data-figma-name="envelope"
            data-figma-instance="envelope"
            data-figma-instance-variant="Style=Outline"
            data-figma-instance-part="svg"
        />
    );

    return (
        <Example key={size.value} label={`_Base Numeric / ${size.label}`}>
            <NumericTextbox
                id={`numerictextbox-base-${size.value}`}
                data-figma-name="_Base Numeric"
                data-figma-component="_Base Numeric"
                data-figma-variant={`Size=${size.label}`}
                size={size.value}
                aria-label="Base numeric value"
                placeholder="Placeholder"
                invalid
                showClearButton
                showSpinButton
                prefix={envelope}
                suffix={envelope}
                style={{ width: size.baseWidth }}
            />
        </Example>
    );
}

export default function NumericTextBoxPage() {
    return (
        <Page name="NumericTextBox page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    style={{
                        width: 497,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1>NumericTextBox</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/inputs/numerictextbox/">
                        Documentation
                    </a>
                    <p>
                        NumericTextBoxes allow users to provide numeric values in a specific and
                        predefined format.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Variant and base examples" gap={128} align="start">
                <Column name="Public variants" gap={48}>
                    <ComponentSet name="NumericTextBox" gap={32}>
                        {sizes.map(renderSizeVariants)}
                    </ComponentSet>

                    <ComponentSet name="Spin Button" layout="grid" columns={2} gap={32}>
                        {([ 'Normal', 'Hover' ] as const).map((state) => (
                            <Example key={state} label={state}>
                                <SpinButton
                                    data-figma-name="Spin Button"
                                    data-figma-component="Spin Button"
                                    data-figma-variant={`State=${state}`}
                                    size="small"
                                    fillMode="flat"
                                />
                            </Example>
                        ))}
                    </ComponentSet>
                </Column>

                <Column name="Base examples" gap={32}>
                    <ComponentSet name="_Base Numeric" layout="grid" columns={3} gap={32}>
                        {sizes.map(renderBaseExample)}
                    </ComponentSet>
                </Column>
            </Row>
        </Page>
    );
}
