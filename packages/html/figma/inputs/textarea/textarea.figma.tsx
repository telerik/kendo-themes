import { Icon } from '../../../src/icon';
import { Textarea } from '../../../src/textarea';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

const fillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

const states = [
    { label: 'Normal', hover: false, focus: false, invalid: false, disabled: false, placeholder: false },
    { label: 'Hover', hover: true, focus: false, invalid: false, disabled: false, placeholder: false },
    { label: 'Focus', hover: false, focus: true, invalid: false, disabled: false, placeholder: false },
    { label: 'Invalid', hover: false, focus: false, invalid: true, disabled: false, placeholder: false },
    { label: 'Invalid Focus', hover: false, focus: true, invalid: true, disabled: false, placeholder: false },
    { label: 'Placeholder', hover: false, focus: false, invalid: false, disabled: false, placeholder: true },
    { label: 'Disabled', hover: false, focus: false, invalid: false, disabled: true, placeholder: false },
] as const;

type Size = typeof sizes[number];
type FillMode = typeof fillModes[number];
type State = typeof states[number];

const hiddenAffixStyles = `
    [data-figma-name="TextArea page"] .k-textarea > .k-input-prefix,
    [data-figma-name="TextArea page"] .k-textarea > .k-input-suffix,
    [data-figma-name="TextArea page"] .k-textarea > .k-input-separator {
        position: absolute;
        visibility: hidden;
        pointer-events: none;
    }
`;

function renderAffix(name: 'Prefix' | 'Suffix') {
    return (
        <span
            data-figma-name={name}
            data-figma-slot={name}
            data-figma-hidden=""
            aria-hidden="true"
        >
            <Icon
                icon="envelope"
                aria-hidden="true"
                data-figma-name="envelope"
                data-figma-instance="envelope"
                data-figma-instance-variant="Style=Outline"
            />
        </span>
    );
}

function renderTextarea(size: Size, fillMode: FillMode, state: State) {
    const variant = `Size=${size.label}, Fill Mode=${fillMode.label}, State=${state.label}`;
    const id = `textarea-${size.value}-${fillMode.value}-${state.label.toLowerCase().replace(/ /g, '-')}`;

    return (
        <Textarea
            key={variant}
            id={id}
            data-figma-name="TextArea"
            data-figma-component="TextArea"
            data-figma-variant={variant}
            data-figma-sizing="hug,hug"
            size={size.value}
            fillMode={fillMode.value}
            hover={state.hover}
            focus={state.focus}
            invalid={state.invalid}
            disabled={state.disabled}
            value={state.placeholder ? undefined : 'TextArea\n'}
            placeholder={state.placeholder ? 'Placeholder' : undefined}
            aria-label={state.placeholder ? 'Placeholder' : 'TextArea'}
            prefix={renderAffix('Prefix')}
            suffix={renderAffix('Suffix')}
            style={{ width: 252 }}
        />
    );
}

function renderMainSize(size: Size) {
    return (
        <Example key={size.value} label={size.label} gap={16}>
            <LayoutGrid name={`${size.label} fill modes`} columns={3} gap={32} align="start">
                {fillModes.map(fillMode => (
                    <Example
                        key={fillMode.value}
                        label={`${size.label} / ${fillMode.label}`}
                        gap={16}
                    >
                        <Column name={`${fillMode.label} states`} gap={16}>
                            {states.map(state => (
                                <Example key={state.label} label={state.label} gap={8}>
                                    {renderTextarea(size, fillMode, state)}
                                </Example>
                            ))}
                        </Column>
                    </Example>
                ))}
            </LayoutGrid>
        </Example>
    );
}

function renderFeatureVariant(state: State) {
    const id = `textarea-feature-${state.label.toLowerCase().replace(/ /g, '-')}`;
    const labelColor = state.invalid
        ? 'var(--kendo-color-error)'
        : state.disabled
            ? 'var(--kendo-color-subtle)'
            : 'var(--kendo-color-on-app-surface)';
    const hintColor = state.invalid ? 'var(--kendo-color-error)' : 'var(--kendo-color-subtle)';
    const variant = `Label=true, Hint and Character Counter=true, State=${state.label}`;

    return (
        <Example key={state.label} label={state.label} gap={8}>
            <Frame
                layout="column"
                gap={0}
                style={{ width: 252 }}
                data-figma-component="TextArea / Features"
                data-figma-variant={variant}
                data-figma-sizing="fixed,hug"
                data-state={state.label}
            >
                <label
                    htmlFor={id}
                    data-figma-name="Label"
                    style={{
                        boxSizing: 'border-box',
                        display: 'block',
                        flex: '0 0 24px',
                        height: 24,
                        margin: 0,
                        color: labelColor,
                        fontSize: 12,
                        lineHeight: '20px',
                    }}
                >
                    Label
                </label>
                <Textarea
                    id={id}
                    data-figma-name="TextArea"
                    data-figma-sizing="fixed,hug"
                    size="medium"
                    fillMode="solid"
                    hover={state.hover}
                    focus={state.focus}
                    invalid={state.invalid}
                    disabled={state.disabled}
                    value={state.placeholder ? undefined : 'TextArea\n'}
                    placeholder={state.placeholder ? 'Placeholder' : undefined}
                    prefix={renderAffix('Prefix')}
                    suffix={renderAffix('Suffix')}
                    style={{ width: 252 }}
                />
                <Row
                    name="Hint and character counter"
                    gap={0}
                    style={{
                        boxSizing: 'border-box',
                        width: 252,
                        height: 24,
                        flex: '0 0 24px',
                        justifyContent: 'space-between',
                        paddingTop: 4,
                        color: hintColor,
                        fontSize: 12,
                        fontStyle: 'italic',
                        lineHeight: '20px',
                    }}
                >
                    <span data-figma-name="Hint Text">Hint Text</span>
                    <span data-figma-name="Character counter">0 / 200</span>
                </Row>
            </Frame>
        </Example>
    );
}

function renderBaseTextarea(size: Size) {
    return (
        <Example key={size.value} label={size.label}>
            <Textarea
                id={`textarea-base-${size.value}`}
                data-figma-name="_Base TextArea"
                data-figma-component="_Base TextArea"
                data-figma-variant={`Size=${size.label}`}
                data-figma-sizing="hug,hug"
                size={size.value}
                value="TextArea\n"
                aria-label="TextArea"
                style={{ width: 252 }}
            />
        </Example>
    );
}

function renderBaseHintCounter() {
    return (
        <Example label="_Base Hint text and Character counter">
            <Row
                name="_Base Hint text and Character counter"
                gap={0}
                style={{
                    boxSizing: 'border-box',
                    width: 248,
                    height: 24,
                    justifyContent: 'space-between',
                    paddingTop: 4,
                    color: 'var(--kendo-color-subtle)',
                    fontSize: 12,
                    fontStyle: 'italic',
                    lineHeight: '20px',
                }}
                data-figma-component="_Base Hint text and Character counter"
                data-figma-sizing="fixed,fixed"
            >
                <span data-figma-name="Hint">Hint Text</span>
                <span data-figma-name="Character counter">0 / 200</span>
            </Row>
        </Example>
    );
}

export default function TextAreaFigmaPage() {
    return (
        <Page name="TextArea page" gap={96}>
            <style>{hiddenAffixStyles}</style>

            <Column name="Header composition" gap={0} style={{ width: 1610.923 }}>
                <PageHeader
                    name="Figma Header"
                    gap={64}
                    data-figma-sizing="hug,hug"
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="components-textarea-schematic"
                        data-figma-sizing="fixed,fixed"
                        data-figma-fill="--kendo-color-base"
                        style={{
                            width: 496.923,
                            height: 266,
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column
                        name="Header Text"
                        gap={24}
                        data-figma-color="--kendo-color-on-app-surface"
                        data-figma-sizing="fixed,hug"
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">TextArea</h1>
                        <a
                            href="https://www.telerik.com/kendo-react-ui/components/inputs/textarea/"
                            data-figma-name="Documentation"
                            data-figma-sizing="hug,hug"
                            data-figma-color="--kendo-color-secondary"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                height: 28,
                                fontSize: 20,
                                lineHeight: 1.42,
                                textTransform: 'uppercase',
                                textDecoration: 'underline',
                            }}
                        >
                            <Icon
                                icon="hyperlink-open"
                                size="small"
                                data-figma-name="Icon"
                                aria-hidden="true"
                                style={{ width: 24, height: 24 }}
                            />
                            <span data-figma-name="Label">Documentation</span>
                        </a>
                        <p data-figma-name="Description">
                            As opposed to the TextBox, the TextArea allows users to enter multi-line content.
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-stroke="--kendo-color-border-alt 50%"
                    data-figma-stroke-weight="2"
                    data-figma-stretch
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <Row name="Public TextArea sets" gap={64} align="start">
                <ComponentSet name="TextArea" layout="column" gap={48} padding={24}>
                    {sizes.map(renderMainSize)}
                </ComponentSet>

                <ComponentSet name="TextArea / Features" layout="column" gap={16} padding={24}>
                    {states.map(renderFeatureVariant)}
                </ComponentSet>
            </Row>

            <Row name="Base examples" gap={64} align="start">
                <ComponentSet name="_Base TextArea" layout="row" gap={48} padding={24}>
                    {sizes.map(renderBaseTextarea)}
                </ComponentSet>
                {renderBaseHintCounter()}
            </Row>
        </Page>
    );
}
