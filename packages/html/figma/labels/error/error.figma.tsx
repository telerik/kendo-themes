import { FormError, FormHint } from '../../../src/form';
import { Icon } from '../../../src/icon';
import { Label } from '../../../src/label';
import { Textbox } from '../../../src/textbox';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type Position = 'Start' | 'End';

const positions: Position[] = [ 'Start', 'End' ];
const errorWidth = 33;
const description =
    'The Error component visually indicates validation issues or errors in the associated components and provides information on how to correct them.';

function ErrorMessage({ id }: { id?: string }) {
    return (
        <div
            data-figma-name="_Base Input Hint Text"
            data-figma-instance="_Base Input Hint Text"
            style={{ display: 'flow-root', width: errorWidth }}
        >
            <FormError id={id} data-figma-name="Hint Text" data-figma-text="Text">
                Error
            </FormError>
        </div>
    );
}

function ErrorInputExample({ position }: { position: Position }) {
    const id = `error-example-${position.toLowerCase()}`;
    const alignment = position === 'Start' ? 'Left' : 'Right';

    return (
        <Example label={`Input With ${alignment} Aligned Error`}>
            <Frame name="Form Element / Medium" gap={0} align="stretch" style={{ width: 174, minHeight: 62 }}>
                <div data-figma-name="Label" data-figma-instance="Label" data-figma-hidden="" aria-hidden="true">
                    <Label htmlFor={id} optional data-figma-name="_Base Input Label">
                        Label
                    </Label>
                </div>
                <Textbox
                    id={id}
                    aria-label={`Input with ${position.toLowerCase()} aligned error`}
                    aria-describedby={`${id}-message`}
                    data-figma-name="Input"
                    data-figma-instance="Input"
                    data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
                    size="medium"
                    fillMode="solid"
                    value="Input Value"
                />
                <div
                    data-figma-name="Error"
                    data-figma-instance="Error"
                    data-figma-instance-variant={`Position=${position}`}
                    className={position === 'End' ? 'k-text-end' : 'k-text-start'}
                    style={{ display: 'flex' }}
                >
                    <ErrorMessage id={`${id}-message`} />
                </div>
            </Frame>
        </Example>
    );
}

function ErrorHeader() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                <Frame
                    name="components-error-schematic"
                    data-figma-fill="--kendo-color-base"
                    data-figma-sizing="fixed,fixed"
                    style={{
                        width: 496.923,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1 data-figma-name="Title">Error</h1>
                    <Row
                        name="Link"
                        data-figma-instance="Link"
                        gap={8}
                        align="center"
                        style={{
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
                            size="medium"
                            variant="outline"
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            aria-hidden="true"
                        />
                        <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                            DOCUMENTATION
                        </span>
                    </Row>
                    <p data-figma-name="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.">
                        {description}
                    </p>
                </Column>
            </PageHeader>
            <Frame
                name="Figma Separator"
                data-figma-instance="Figma Separator"
                data-figma-stroke="--kendo-color-border-alt 50%"
                data-figma-stroke-weight="2"
                data-figma-stretch=""
                style={{
                    width: 1610.923,
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                    opacity: 0.5,
                }}
            />
        </Column>
    );
}

function BaseComponentsHeading() {
    return (
        <Row
            name="Base Components Title"
            data-figma-color="--kendo-color-subtle"
            data-figma-sizing="hug,hug"
            gap={16}
            align="center"
            style={{
                fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                fontSize: 30,
                lineHeight: 1.4,
                fontWeight: 400,
                textTransform: 'uppercase',
                color: 'var(--kendo-color-subtle)',
            }}
        >
            <svg
                data-figma-name="Component"
                data-figma-fill="--kendo-color-subtle"
                viewBox="0 0 22 22"
                aria-hidden="true"
                style={{ width: 22, height: 22, fill: 'currentColor', stroke: 'none' }}
            >
                <path d="M11 0l4 4-4 4-4-4zM4 7l4 4-4 4-4-4zM18 7l4 4-4 4-4-4zM11 14l4 4-4 4-4-4z" />
            </svg>
            <span data-figma-name="Title">Base Components</span>
        </Row>
    );
}

export default function ErrorFigmaPage() {
    return (
        <Page name="Error page" gap={96}>
            <ErrorHeader />

            <Column name="Error examples" gap={64}>
                <Row name="Error and input examples" gap={96} align="start">
                    <ComponentSet name="Error" layout="column" gap={16}>
                        {positions.map((position) => (
                            <Example
                                key={position}
                                label={position}
                                data-figma-component="Error"
                                data-figma-variant={`Position=${position}`}
                            >
                                <div
                                    className={position === 'End' ? 'k-text-end' : 'k-text-start'}
                                    style={{ display: 'flex', width: errorWidth }}
                                >
                                    <ErrorMessage />
                                </div>
                            </Example>
                        ))}
                    </ComponentSet>

                    <Row name="Input examples" gap={96} align="start">
                        {positions.map((position) => (
                            <ErrorInputExample key={position} position={position} />
                        ))}
                    </Row>
                </Row>

                <Column
                    name="Base components"
                    data-figma-section="Base components"
                    data-figma-fill="--kendo-color-surface"
                    data-figma-color="--kendo-color-subtle"
                    gap={24}
                    style={{ background: 'var(--kendo-color-surface)', color: 'var(--kendo-color-subtle)' }}
                >
                    <BaseComponentsHeading />
                    <Example label="Hint Text">
                        <Frame name="_Base Input Hint Text" style={{ display: 'flow-root', width: 60 }}>
                            <FormHint data-figma-name="Hint Text" data-figma-text="Text">
                                Hint Text
                            </FormHint>
                        </Frame>
                    </Example>
                </Column>
            </Column>
        </Page>
    );
}
