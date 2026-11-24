import { FloatingActionButton, FloatingActionButtonItem, FloatingActionButtonItems } from '../../../src/fab';
import { Icon } from '../../../src/icon';
import { Label } from '../../../src/label';
import { Textbox } from '../../../src/textbox';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const labelStates = [
    { name: 'Normal', disabled: false },
    { name: 'Invalid', disabled: false },
    { name: 'Disabled', disabled: true },
] as const;

const formExamples = [
    { id: 'label-example-normal', heading: 'Input With Label', invalid: false, disabled: false },
    { id: 'label-example-invalid', heading: 'Input With Invalid Label', invalid: true, disabled: false },
    { id: 'label-example-disabled', heading: 'Input With Disabled Label', invalid: false, disabled: true },
] as const;

function LabelVariant({ name, disabled }: (typeof labelStates)[number]) {
    const variant = `State=${name}`;

    return (
        <Example label={variant} gap={8}>
            <Frame
                name={variant}
                layout="row"
                align="flex-start"
                data-figma-component="Label"
                data-figma-variant={variant}
                data-figma-sizing="hug,hug"
                style={{ width: 'max-content', height: 24 }}
            >
                <Label data-figma-name="_Base Input Label" optional disabled={disabled}>
                    Label
                </Label>
            </Frame>
        </Example>
    );
}

function LabelFormExample({ id, heading, invalid, disabled }: (typeof formExamples)[number]) {
    return (
        <Example label={heading} gap={12}>
            <Frame
                name="Form Element / Medium"
                gap={0}
                style={{
                    width: 174,
                    height: 62,
                }}
            >
                <Frame name="Label row" layout="row" gap={0} style={{ height: 24 }}>
                    <Label data-figma-name="_Base Input Label" htmlFor={id} optional disabled={disabled}>
                        Label
                    </Label>
                </Frame>
                <Textbox
                    data-figma-name="Input"
                    id={id}
                    value="Input Value"
                    style={{ width: 174 }}
                    invalid={invalid || undefined}
                    disabled={disabled || undefined}
                />
            </Frame>
        </Example>
    );
}

function LabelPositionVariant({ position, align }: { position: 'Right' | 'Left'; align: 'left' | 'right' }) {
    const variant = `Label Position=${position}`;

    return (
        <Example label={variant}>
            <FloatingActionButtonItems>
                <FloatingActionButtonItem
                    data-figma-component="_Base Label Position"
                    data-figma-variant={variant}
                    data-figma-name="FloatingActionButton / Speed Dial Item"
                    data-figma-instance="FloatingActionButton / Speed Dial Item"
                    data-figma-instance-variant="State=Normal"
                    align={align}
                    text="Label"
                    icon="star"
                />
            </FloatingActionButtonItems>
        </Example>
    );
}

export default function LabelFigmaPage() {
    return (
        <Page name="Label page" gap={96}>
            <PageHeader
                name="Figma Header"
                data-figma-sizing="hug,hug"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Label schematic placeholder"
                            aria-hidden="true"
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
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, system-ui, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">Label</h1>
                            <a
                                data-figma-name="Documentation"
                                data-figma-sizing="hug,hug"
                                href="https://www.telerik.com/kendo-react-ui/components/labels/label"
                            >
                                <Icon icon="hyperlink-open" size="small" data-figma-name="Icon" />
                                <span data-figma-name="Label" data-figma-text="Documentation">
                                    Documentation
                                </span>
                            </a>
                            <p data-figma-name="Description">
                                Labels provide descriptive text for components, enhancing user understanding and interaction.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-stroke="--kendo-color-border-alt 50%"
                        data-figma-stroke-weight="2"
                        data-figma-stretch=""
                        style={{
                            width: '100%',
                            height: 2,
                            opacity: 0.5,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="Label" layout="column" gap={24}>
                <LayoutGrid name="Label state variants" columns={3} gap={32}>
                    {labelStates.map(state => (
                        <LabelVariant key={state.name} {...state} />
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <LayoutGrid name="Label form examples" columns={3} gap={64}>
                {formExamples.map(example => (
                    <LabelFormExample key={example.id} {...example} />
                ))}
            </LayoutGrid>

            <ComponentSet name="_Base Label Position" layout="row" gap={24}>
                <LabelPositionVariant position="Right" align="left" />
                <LabelPositionVariant position="Left" align="right" />
            </ComponentSet>

            <Example label="_Base Floating Action Button">
                <FloatingActionButton
                    data-figma-name="_Base Floating Action Button"
                    data-figma-component="_Base Floating Action Button"
                    data-figma-component-parts=".k-fab-icon,.k-fab-text"
                    data-figma-sizing="hug,hug"
                    icon="star"
                    text="Action"
                />
            </Example>
        </Page>
    );
}
