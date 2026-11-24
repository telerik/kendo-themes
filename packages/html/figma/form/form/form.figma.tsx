import './form.css';
import type { JSX } from 'react';
import { ActionButtons } from '../../../src/action-buttons';
import { Button } from '../../../src/button';
import { DropdownList } from '../../../src/dropdownlist';
import { Fieldset, Form, FormField } from '../../../src/form';
import { FloatingLabel } from '../../../src/floating-label';
import { MessageBox } from '../../../src/message-box';
import { RadioButton } from '../../../src/radio';
import { Textbox } from '../../../src/textbox';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type FormSize = 'small' | 'medium' | 'large';
type FormType = 'Horizontal' | 'Vertical' | 'Floating Labels' | 'Validation Summary';

const sizes = [
    { name: 'Medium', value: 'medium', verticalWidth: 174, horizontalWidth: 293 },
    { name: 'Small', value: 'small', verticalWidth: 174, horizontalWidth: 293 },
    { name: 'Large', value: 'large', verticalWidth: 174, horizontalWidth: 293 },
] as const;

const buttonPositions = [
    { position: 'Left', alignment: 'start' },
    { position: 'Right', alignment: 'end' },
] as const;

const fieldVariants = sizes.flatMap((size) => [
    { ...size, orientation: 'Vertical' as const },
    { ...size, orientation: 'Horizontal' as const },
]);

const button = (
    text: string,
    primary: boolean,
    size: FormSize = 'medium',
    className?: string,
) => (
    <Button
        className={className}
        data-figma-name="Button"
        data-figma-instance="Button"
        data-figma-instance-variant={`Size=${size[0].toUpperCase()}${size.slice(1)}, Fill Mode=Solid, Theme Color=${primary ? 'Primary' : 'Base'}, Content=Text, State=Normal`}
        size={size}
        themeColor={primary ? 'primary' : undefined}
        icon={null}
        endIcon={null}
        text={text}
    />
);

const formButtons = (size: FormSize = 'medium') => (
    <>
        {button('Submit', true, size, 'k-form-submit')}
        {button('Clear', false, size, 'k-form-clear')}
    </>
);

const input = (
    id: string,
    size: FormSize = 'medium',
    value = 'Input Value',
    invalid = false,
    describedBy?: string,
    ariaLabel = 'Label',
) => (
    <Textbox
        data-figma-name="Input"
        data-figma-instance="Input"
        data-figma-instance-variant={`Size=${size[0].toUpperCase()}${size.slice(1)}, Fill Mode=Solid, State=${invalid ? 'Invalid' : 'Normal'}`}
        id={id}
        aria-label={ariaLabel}
        aria-describedby={describedBy || (invalid ? `${id}-error` : undefined)}
        size={size}
        value={value}
        invalid={invalid}
    />
);

const dropdown = (
    id: string,
    invalid = false,
    describedBy?: string,
    ariaLabel = 'Label',
) => (
    <DropdownList
        data-figma-name="DropDownList"
        data-figma-instance="DropDownList"
        data-figma-instance-variant={`Size=Medium, Fill Mode=Solid, State=${invalid ? 'Invalid' : 'Normal'}`}
        id={id}
        aria-label={ariaLabel}
        aria-describedby={describedBy || (invalid ? `${id}-error` : undefined)}
        size="medium"
        value="Dropdown List"
        invalid={invalid}
    />
);

const radioGroup = (name: string, size: FormSize = 'medium') => (
    <ul className="k-radio-list k-list-horizontal" data-figma-name="Radio Group">
        {[ 0, 1, 2 ].map((index) => {
            const id = `${name}-${index + 1}`;
            return (
                <li className="k-radio-list-item" key={id}>
                    <RadioButton
                        id={id}
                        name={name}
                        defaultChecked={index === 0}
                        size={size}
                    />
                    <label className="k-radio-label" htmlFor={id}>
                        Label
                        <span
                            className="k-label-optional"
                            data-figma-name="(Optional)"
                            data-figma-text="Text"
                            data-figma-hidden=""
                            aria-hidden="true"
                        >(Optional)</span>
                    </label>
                </li>
            );
        })}
    </ul>
);

const formField = (
    label: string | null,
    id: string,
    editor: JSX.Element,
    options: { hint?: string; error?: string; optional?: boolean; hiddenOptional?: boolean } = {},
) => (
    <FormField
        data-figma-name="Form Field"
        className={options.hiddenOptional ? 'form-hidden-optional' : undefined}
        editorId={id}
        label={label}
        optional={options.optional || options.hiddenOptional}
        hint={options.hint}
        error={options.error}
        editor={editor}
    />
);

const formVariants: { type: FormType; content: JSX.Element }[] = [
    {
        type: 'Horizontal',
        content: (
            <Fieldset legend="Horizontal Form">
                {formField('Label', 'horizontal-name', input('horizontal-name'), { hiddenOptional: true })}
                {formField(
                    'Label',
                    'horizontal-dropdown',
                    dropdown('horizontal-dropdown', false, 'horizontal-dropdown-hint'),
                    { hint: 'Hint', hiddenOptional: true },
                )}
                {formField('Label', 'horizontal-city-1', radioGroup('horizontal-city'), { hiddenOptional: true })}
            </Fieldset>
        ),
    },
    {
        type: 'Vertical',
        content: (
            <Fieldset legend="Vertical Form">
                {formField('Label', 'vertical-name', input('vertical-name'), { hiddenOptional: true })}
                {formField(
                    'Label',
                    'vertical-dropdown',
                    dropdown('vertical-dropdown', false, 'vertical-dropdown-hint'),
                    { hint: 'Hint Text', hiddenOptional: true },
                )}
                {formField('Label', 'vertical-city-1', radioGroup('vertical-city'), { hiddenOptional: true })}
            </Fieldset>
        ),
    },
    {
        type: 'Floating Labels',
        content: (
            <Fieldset legend="Floating Labels">
                {formField(
                    null,
                    'floating-name',
                    <FloatingLabel data-figma-name="Floating Label" label="Input label" optional empty>
                        {input('floating-name', 'medium', ' ', false, 'floating-name-hint', 'Input label')}
                    </FloatingLabel>,
                    { hint: 'This field is required' },
                )}
                <FloatingLabel data-figma-name="Floating Label" label="Input label" optional>
                    {dropdown('floating-dropdown', false, undefined, 'Input label')}
                </FloatingLabel>
                {formField('Label', 'floating-city-1', radioGroup('floating-city'), { hiddenOptional: true })}
            </Fieldset>
        ),
    },
    {
        type: 'Validation Summary',
        content: (
            <Fieldset legend="Validation Summary">
                <MessageBox
                    themeColor="error"
                    role="alert"
                    data-figma-name="Validation Summary"
                    style={{ width: 409 }}
                >
                    <div data-figma-name="Content" style={{ whiteSpace: 'pre-line' }}>
                        {'Please fill in the following fields.\n• User Name is required.\n• Email is required and should be in a valid format.'}
                    </div>
                </MessageBox>
                {formField(null, 'validation-name', input('validation-name', 'medium', 'Input Value', true), { error: 'Error' })}
                {formField(
                    'Label',
                    'validation-dropdown',
                    dropdown('validation-dropdown', true),
                    { error: 'Error', hiddenOptional: true },
                )}
                {formField('Label', 'validation-city', radioGroup('validation-city'), { hiddenOptional: true })}
            </Fieldset>
        ),
    },
];

export default function FormPage() {
    return (
        <Page name="Form page" gap={96}>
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
                    <h1>Form</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/form">Documentation</a>
                    <p>
                        Forms are structural presentation of related components that facilitate the
                        collection and submission of user data.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Form examples" gap={96} align="start">
                <Column name="Form parts" gap={64}>
                    <Example label="Form Legend">
                        <Frame name="Form Legend example" style={{ width: 240, height: 41 }}>
                            <Form tag="div">
                                <Fieldset legend="Form Legend" />
                            </Form>
                        </Frame>
                    </Example>

                    <Example label="Form Separator">
                        <div
                            className="k-separator"
                            data-figma-name="Form Separator"
                            data-figma-stroke="--kendo-color-border"
                            data-figma-stroke-weight="1"
                            role="separator"
                            aria-orientation="horizontal"
                            style={{ width: 240, height: 0, borderColor: 'var(--kendo-color-border)' }}
                        />
                    </Example>

                    <ComponentSet name="Form Buttons" layout="grid" columns={2} gap={40}>
                        {buttonPositions.map(({ position, alignment }) => (
                            <Example key={position} label={position}>
                                <ActionButtons
                                    className="k-form-buttons"
                                    alignment={alignment}
                                    orientation="horizontal"
                                    data-figma-component="Form Buttons"
                                    data-figma-variant={`Position=${position}`}
                                    style={{ width: 174 }}
                                >
                                    {formButtons()}
                                </ActionButtons>
                            </Example>
                        ))}
                    </ComponentSet>
                </Column>

                <Column name="Field examples" gap={64}>
                    <ComponentSet name="Form Field" layout="grid" columns={2} gap={40}>
                        {fieldVariants.map((variant) => {
                            const id = `form-field-${variant.name.toLowerCase()}-${variant.orientation.toLowerCase()}`;
                            const horizontal = variant.orientation === 'Horizontal';
                            const width = horizontal ? variant.horizontalWidth : variant.verticalWidth;

                            return (
                                <Example
                                    key={`${variant.name}-${variant.orientation}`}
                                    label={`${variant.name} / ${variant.orientation}`}
                                    data-figma-component="Form Field"
                                    data-figma-variant={`Size=${variant.name}, Orientation=${variant.orientation}`}
                                >
                                    <div style={{ width }}>
                                        <Form size={variant.value} orientation={horizontal ? 'horizontal' : undefined}>
                                            {formField(
                                                'Label',
                                                id,
                                                input(id, variant.value, 'Input Value', false, `${id}-hint`),
                                                { hint: 'Hint text', optional: true },
                                            )}
                                        </Form>
                                    </div>
                                </Example>
                            );
                        })}
                    </ComponentSet>
                </Column>

                <Column name="Complete forms" gap={64}>
                    <ComponentSet name="Form" layout="grid" columns={2} gap={40}>
                        {formVariants.map(({ type, content }) => (
                            <Example
                                key={type}
                                label={type}
                                data-figma-component="Form"
                                data-figma-variant={`Type=${type}`}
                            >
                                <div style={{ width: 400 }}>
                                    <Form
                                        orientation={type === 'Horizontal' ? 'horizontal' : undefined}
                                        size="medium"
                                        formButtons={formButtons()}
                                    >
                                        {content}
                                    </Form>
                                </div>
                            </Example>
                        ))}
                    </ComponentSet>
                </Column>
            </Row>
        </Page>
    );
}
