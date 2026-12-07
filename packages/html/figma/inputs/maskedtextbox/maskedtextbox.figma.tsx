import { Icon } from '../../../src/icon';
import { MaskedTextbox } from '../../../src/maskedtextbox';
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
    { label: 'Normal', props: {} },
    { label: 'Hover', props: { hover: true } },
    { label: 'Focus', props: { focus: true } },
    { label: 'Invalid', props: { invalid: true } },
    { label: 'Invalid Focus', props: { invalid: true, focus: true } },
    { label: 'Placeholder', props: {} },
    { label: 'Disabled', props: { disabled: true } },
    { label: 'Read-only', props: { readonly: true } },
] as const;

type Size = typeof sizes[number];
type State = typeof states[number];

function valueFor(size: Size['value'], state: State['label']) {
    if (state === 'Placeholder') {
        return undefined;
    }
    if (state === 'Invalid') {
        return '(___) ___-__-__-__';
    }
    if (state === 'Invalid Focus') {
        return {
            medium: '(359) 884-12-33',
            small: '(359) 884-12-33-21',
            large: '(___) ___-__-__-__',
        }[size];
    }
    return '(359) 884-12-33-21';
}

function renderVariant(size: Size, fillMode: typeof fillModes[number], state: State) {
    const variant = `Size=${size.label}, Fill Mode=${fillMode.label}, State=${state.label}`;

    return (
        <Frame
            key={variant}
            layout="row"
            align="center"
            style={{ width: 174 }}
            data-figma-component="MaskedTextBox"
            data-figma-variant={variant}
        >
            <MaskedTextbox
                data-figma-name="_Base Input"
                size={size.value}
                fillMode={fillMode.value}
                {...state.props}
                value={valueFor(size.value, state.label)}
                placeholder={state.label === 'Placeholder' ? 'Placeholder' : undefined}
                showClearButton
                separators
                aria-label="MaskedTextBox"
                style={{ width: 174 }}
            />
        </Frame>
    );
}

export default function MaskedTextBoxFigmaPage() {
    return (
        <Page name="MaskedTextBox page" gap={96}>
            <PageHeader name="Figma Header" style={{ paddingBottom: 0, borderBottom: 0 }}>
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="components-maskedtextbox-schematic"
                            style={{
                                width: 496.923,
                                height: 266,
                                boxSizing: 'border-box',
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                            }}
                        />
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">MaskedTextBox</h1>
                            <a
                                data-figma-name="Documentation"
                                href="https://www.telerik.com/kendo-react-ui/components/inputs/maskedtextbox/"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    height: 28,
                                    fontSize: 20,
                                    lineHeight: 1.42,
                                    textTransform: 'uppercase',
                                    textDecoration: 'underline',
                                    color: 'var(--kendo-color-secondary)',
                                }}
                            >
                                <Icon
                                    icon="hyperlink-open"
                                    size="small"
                                    data-figma-name="Icon"
                                    style={{ width: 24, height: 24 }}
                                />
                                <span data-figma-name="Label" data-figma-text="Documentation">
                                    Documentation
                                </span>
                            </a>
                            <p data-figma-name="Description">
                                MaskedTextBoxes provide a specific predefined format or a mask rule for the expected user input.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="MaskedTextBox" layout="column" gap={40} padding={24}>
                {sizes.map(size => (
                    <Example key={size.value} label={size.label} gap={12}>
                        <LayoutGrid
                            name={`${size.label} variants`}
                            columns={fillModes.length + 1}
                            gap={12}
                            align="center"
                        >
                            <Example label="State" gap={0} align="stretch" style={{ width: 96, textAlign: 'right' }} />
                            {fillModes.map(fillMode => (
                                <Example
                                    key={fillMode.value}
                                    label={`${size.label} / ${fillMode.label}`}
                                    gap={0}
                                />
                            ))}
                            {states.flatMap(state => [
                                <Example
                                    key={`${state.label}-label`}
                                    label={state.label === 'Read-only' ? 'Read-Only' : state.label}
                                    gap={0}
                                    align="stretch"
                                    style={{ width: 96, textAlign: 'right' }}
                                />,
                                ...fillModes.map(fillMode => renderVariant(size, fillMode, state)),
                            ])}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
