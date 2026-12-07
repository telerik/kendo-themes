import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';
import {
    Input,
    InputClearValue,
    InputInnerInput,
    InputPrefix,
    InputSeparator,
    InputSuffix,
    InputValidationIcon,
} from '../../../src/input';
import { SpinButton } from '../../../src/spinbutton';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium', baseWidth: 230 },
    { value: 'small', label: 'Small', baseWidth: 220 },
    { value: 'large', label: 'Large', baseWidth: 255 },
] as const;

const fillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

interface InputStateExample {
    label: string;
    value: boolean;
    validation: boolean;
    props: {
        hover?: boolean;
        focus?: boolean;
        invalid?: boolean;
        disabled?: boolean;
        readonly?: boolean;
    };
}

const states: InputStateExample[] = [
    { label: 'Normal', props: {}, value: true, validation: false },
    { label: 'Hover', props: { hover: true }, value: true, validation: false },
    { label: 'Focus', props: { focus: true }, value: true, validation: false },
    { label: 'Invalid', props: { invalid: true }, value: true, validation: true },
    { label: 'Invalid Focus', props: { invalid: true, focus: true }, value: true, validation: true },
    { label: 'Placeholder', props: {}, value: false, validation: false },
    { label: 'Disabled', props: { disabled: true }, value: true, validation: false },
    { label: 'Read-only', props: { readonly: true }, value: true, validation: false },
];

function renderEnvelopeIcon(swap: string) {
    return (
        <Icon
            icon="envelope"
            data-figma-name="envelope"
            data-figma-instance="envelope"
            data-figma-instance-variant="Style=Outline"
            data-figma-instance-part="svg"
            data-figma-swap={swap}
        />
    );
}

function renderInput(size: typeof sizes[number], fillMode: typeof fillModes[number], state: InputStateExample) {
    const variant = `Size=${size.label}, Fill Mode=${fillMode.label}, State=${state.label}`;
    const disabled = state.label === 'Disabled';
    const readonly = state.label === 'Read-only';

    return (
        <Input
            data-figma-component="Input"
            data-figma-variant={variant}
            size={size.value}
            fillMode={fillMode.value}
            {...state.props}
            style={{ width: 174 }}
        >
            <InputPrefix
                data-figma-name="Prefix"
                data-figma-bool="Show Prefix"
                data-figma-base-visible=""
                data-figma-hidden=""
            >
                {renderEnvelopeIcon('Prefix instance')}
            </InputPrefix>
            <InputSeparator
                data-figma-name="Separator Before"
                data-figma-bool="Show Separator Before"
                data-figma-base-visible=""
                data-figma-hidden=""
            />
            <InputInnerInput
                value={state.value ? 'Input Value' : undefined}
                placeholder={state.value ? undefined : 'Placeholder'}
                disabled={disabled}
                readOnly={readonly}
                aria-label="Input"
                aria-invalid={state.validation ? 'true' : undefined}
                data-figma-name="Label"
                data-figma-text="Text"
            />
            {state.validation && <InputValidationIcon invalid />}
            <InputClearValue
                value={state.value ? 'Input Value' : undefined}
                disabled={disabled}
                readonly={readonly}
            />
            <InputSeparator
                data-figma-name="Separator After"
                data-figma-bool="Show Separator After"
                data-figma-base-visible=""
                data-figma-hidden=""
            />
            <InputSuffix
                data-figma-name="Suffix"
                data-figma-bool="Show Suffix"
                data-figma-base-visible=""
                data-figma-hidden=""
            >
                {renderEnvelopeIcon('Suffix instance')}
            </InputSuffix>
        </Input>
    );
}

function renderBaseInput(size: typeof sizes[number]) {
    return (
        <Input
            data-figma-component="_Base Input"
            data-figma-variant={`Size=${size.label}`}
            size={size.value}
            style={{ width: size.baseWidth }}
        >
            <InputPrefix
                data-figma-name="Prefix"
                data-figma-bool="Show Prefix"
                data-figma-base-visible=""
            >
                {renderEnvelopeIcon('Prefix instance')}
            </InputPrefix>
            <InputSeparator
                data-figma-name="Separator Before"
                data-figma-bool="Show Separator Before"
                data-figma-base-visible=""
            />
            <InputInnerInput
                placeholder="Placeholder"
                aria-label="Input"
                data-figma-name="Label"
                data-figma-text="Text"
            />
            <InputValidationIcon invalid />
            <InputClearValue value="Input Value" />
            <InputSeparator
                data-figma-name="Separator After"
                data-figma-bool="Show Separator After"
                data-figma-base-visible=""
            />
            <InputSuffix
                data-figma-name="Suffix"
                data-figma-bool="Show Suffix"
                data-figma-base-visible=""
            >
                {renderEnvelopeIcon('Suffix instance')}
            </InputSuffix>
        </Input>
    );
}

function renderBaseInputButton() {
    return (
        <span
            data-figma-component="_Base Input Button"
            style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                width: 28,
                height: 28,
                flex: 'none',
            }}
        >
            <Button
                data-figma-name="Icon"
                size="xsmall"
                fillMode="flat"
                icon={
                    <Icon
                        className="k-button-icon"
                        icon="chevron-down"
                        data-figma-name="chevron-down"
                        data-figma-instance="chevron-down"
                        data-figma-instance-variant="Style=Outline"
                        data-figma-instance-part="svg"
                    />
                }
                aria-label="Open Input menu"
            />
            <SpinButton
                data-figma-name="Spin Button"
                data-figma-hidden=""
                aria-hidden="true"
                size="small"
                fillMode="flat"
            />
        </span>
    );
}

export default function InputFigmaPage() {
    return (
        <Page name="Input (TextBox) page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Input schematic"
                            style={{
                                width: 496.923,
                                height: 266,
                                boxSizing: 'border-box',
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                                border: '1.462px solid var(--kendo-color-border-alt)',
                            }}
                        />
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">Input (TextBox)</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                href="https://www.telerik.com/kendo-react-ui/components/inputs/textbox"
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
                            <p data-figma-name="Description">
                                The Input (TextBox) is a UI element that allows users to enter short text into an application.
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

            <ComponentSet name="Input" layout="column" gap={64} padding={32}>
                {sizes.map(size => (
                    <Example key={size.value} label={size.label} gap={16}>
                        <LayoutGrid name={`${size.label} fill modes`} columns={3} gap={48} align="start">
                            {fillModes.map(fillMode => (
                                <Example key={fillMode.value} label={`${fillMode.label} Fill Mode`} gap={16}>
                                    <Column name={`${fillMode.label} states`} gap={16}>
                                        {states.map(state => (
                                            <Example key={state.label} label={state.label} gap={8}>
                                                {renderInput(size, fillMode, state)}
                                            </Example>
                                        ))}
                                    </Column>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="_Base Input" layout="row" gap={48} padding={32}>
                {sizes.map(size => (
                    <Example key={size.value} label={size.label}>
                        {renderBaseInput(size)}
                    </Example>
                ))}
            </ComponentSet>

            <Example label="_Base Input Button">
                {renderBaseInputButton()}
            </Example>
        </Page>
    );
}
