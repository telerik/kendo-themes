import { FloatingLabel } from '../../../src/floating-label';
import { Textbox } from '../../../src/textbox';
import { Column, ComponentSet, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { label: 'Medium', value: 'medium' },
    { label: 'Small', value: 'small' },
    { label: 'Large', value: 'large' },
] as const;

const fillModes = [
    { label: 'Solid', value: 'solid' },
    { label: 'Outline', value: 'outline' },
    { label: 'Flat', value: 'flat' },
] as const;

const types = [
    { label: 'Default' },
    { label: 'Empty' },
] as const;

const states = [
    { label: 'Normal', props: {} },
    { label: 'Focus', props: { focus: true } },
    { label: 'Invalid', props: { invalid: true } },
    { label: 'Invalid Focus', props: { invalid: true, focus: true } },
    { label: 'Disabled', props: { disabled: true } },
] as const;

function emptyPlaceholder(size: string, fillMode: string, state: string) {
    if (size === 'Large' && fillMode === 'Flat' && state === 'Invalid Focus') {
        return 'Placeholder';
    }

    return [ 'Normal', 'Invalid' ].includes(state) ? undefined : 'Input Value';
}

function renderVariant(
    size: typeof sizes[number],
    fillMode: typeof fillModes[number],
    type: typeof types[number],
    state: typeof states[number],
) {
    const variant = `Size=${size.label}, Fill Mode=${fillMode.label}, Type=${type.label}, State=${state.label}`;
    const textboxProps = {
        size: size.value,
        fillMode: fillMode.value,
        style: { width: 174 },
        ...state.props,
        ...(type.label === 'Default'
            ? { value: 'Input Value' }
            : { placeholder: emptyPlaceholder(size.label, fillMode.label, state.label) }),
    };
    const showLabel = type.label === 'Default' || state.label !== 'Disabled';

    return (
        <FloatingLabel
            key={variant}
            data-figma-name="Floating Label"
            data-figma-component="Floating Label"
            data-figma-variant={variant}
            {...(showLabel ? { label: 'Input Label', optional: true } : {})}
            {...(type.label === 'Empty' && state.label !== 'Disabled' ? { empty: true } : {})}
            {...state.props}
        >
            <Textbox data-figma-name="Input" {...textboxProps} />
        </FloatingLabel>
    );
}

export default function FloatingLabelPage() {
    return (
        <Page name="Floating Label page" gap={96}>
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
                    <h1 data-figma-name="Title">Floating Label</h1>
                    <a
                        data-figma-name="Documentation"
                        href="https://www.telerik.com/kendo-react-ui/components/inputs/floatinglabel"
                    >
                        Documentation
                    </a>
                    <p data-figma-name="Description">
                        Floating Labels enhance the interactivity of the components by adding labels
                        that float on top when the associated fields are focused or filled.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="Floating Label">
                {sizes.map((size) => (
                    <Column key={size.label} name={`${size.label} size`} gap={24}>
                        <Frame name="Size" style={{ fontSize: 24, fontWeight: 600 }}>
                            {size.label}
                        </Frame>
                        <Row name={`${size.label} column headings`} gap={24} align="start">
                            <Frame name="State heading" style={{ width: 112 }} />
                            {fillModes.flatMap((fillMode) => types.map((type) => (
                                <Frame
                                    key={`${fillMode.label}-${type.label}`}
                                    name={`${fillMode.label} / ${type.label}`}
                                    style={{ width: 174, fontSize: 12, textTransform: 'uppercase' }}
                                >
                                    {fillMode.label} / {type.label}
                                </Frame>
                            )))}
                        </Row>
                        {states.map((state) => (
                            <LayoutGrid
                                key={state.label}
                                name={`${size.label} / ${state.label} state row`}
                                columns={7}
                                gap={24}
                                align="start"
                            >
                                <Frame name="State" style={{ width: 112 }}>
                                    {state.label}
                                </Frame>
                                {fillModes.flatMap((fillMode) => types.map((type) =>
                                    renderVariant(size, fillMode, type, state),
                                ))}
                            </LayoutGrid>
                        ))}
                    </Column>
                ))}
            </ComponentSet>
        </Page>
    );
}
