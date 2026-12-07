import { FormHint } from '../../../src/form';
import { Icon } from '../../../src/icon';
import { Label } from '../../../src/label';
import { Textbox } from '../../../src/textbox';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type HintPosition = 'Start' | 'End';

const positions: HintPosition[] = [ 'Start', 'End' ];
const description = 'Hints add text that provides contextual information or guidance related to the correct use of the associated component.';

function HintText({ id }: { id?: string }) {
    return (
        <FormHint id={id} data-figma-name="Hint Text" data-figma-text="Text">
            Hint Text
        </FormHint>
    );
}

function HintInstance({ id, master = false }: { id?: string; master?: boolean }) {
    return (
        <div
            data-figma-name="_Base Input Hint Text"
            data-figma-component={master ? '_Base Input Hint Text' : undefined}
            data-figma-instance={master ? undefined : '_Base Input Hint Text'}
            style={{ display: 'flow-root', width: 60 }}
        >
            <HintText id={id} />
        </div>
    );
}

function HintVariant({ position }: { position: HintPosition }) {
    return (
        <div
            data-figma-component="Hint"
            data-figma-variant={`Position=${position}`}
            className={position === 'End' ? 'k-text-end' : 'k-text-start'}
            style={{ display: 'flex', width: 60 }}
        >
            <HintInstance />
        </div>
    );
}

function HintInputExample({ position }: { position: HintPosition }) {
    const id = `hint-example-${position.toLowerCase()}`;

    return (
        <Column name="Form Element / Medium" gap={0} style={{ width: 174, minHeight: 62 }}>
            <div
                data-figma-name="Label"
                data-figma-instance="Label"
                data-figma-hidden=""
                aria-hidden="true"
            >
                <Label htmlFor={id} optional data-figma-name="_Base Input Label">
                    Label
                </Label>
            </div>
            <Textbox
                id={id}
                aria-label={`Input with ${position.toLowerCase()} aligned hint`}
                aria-describedby={`${id}-message`}
                data-figma-name="Input"
                data-figma-instance="Input"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
                size="medium"
                fillMode="solid"
                value="Input Value"
            />
            <div
                data-figma-name="Hint"
                data-figma-instance="Hint"
                data-figma-instance-variant={`Position=${position}`}
                className={position === 'End' ? 'k-text-end' : 'k-text-start'}
                style={{ display: 'flex' }}
            >
                <HintInstance id={`${id}-message`} />
            </div>
        </Column>
    );
}

export default function HintPage() {
    return (
        <Page name="Hint page" gap={96}>
            <PageHeader
                name="Figma Header"
                gap={64}
                style={{ flexDirection: 'column', borderBottom: 0 }}
            >
                <Row name="Header content" gap={64} align="start">
                    <Frame
                        name="components-hint-schematic"
                        aria-hidden="true"
                        style={{
                            width: 497,
                            height: 266,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050 }}
                    >
                        <h1 data-figma-name="Title">Hint</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/inputs/form/"
                        >
                            <Icon
                                icon="hyperlink-open"
                                size="small"
                                data-figma-name="hyperlink-open"
                                data-figma-instance="hyperlink-open"
                                data-figma-instance-variant="Style=Outline"
                            />
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </a>
                        <p
                            data-figma-name="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget."
                            data-figma-text={description}
                        >
                            {description}
                        </p>
                    </Column>
                </Row>
                <Frame
                    name="Figma Separator"
                    data-figma-instance="Figma Separator"
                    aria-hidden="true"
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </PageHeader>

            <Row name="Hint variants and usage examples" gap={72} align="start">
                <Example label="Hint Message" gap={24}>
                    <ComponentSet name="Hint" layout="row" gap={32}>
                        {positions.map((position) => (
                            <Example key={position} label={`Position=${position}`}>
                                <HintVariant position={position} />
                            </Example>
                        ))}
                    </ComponentSet>
                </Example>
                {positions.map((position) => (
                    <Example
                        key={position}
                        label={`Input With ${position === 'Start' ? 'Left' : 'Right'} Aligned Hint`}
                    >
                        <HintInputExample position={position} />
                    </Example>
                ))}
            </Row>

            <Column name="Base components" gap={24}>
                <Row name="Base components title" gap={12} align="center">
                    <svg
                        data-figma-name="Component"
                        viewBox="0 0 22 22"
                        aria-hidden="true"
                        focusable="false"
                        style={{ width: 22, height: 22, color: 'var(--kendo-color-subtle)', fill: 'currentColor' }}
                    >
                        <path d="M11 0l4 4-4 4-4-4zM4 7l4 4-4 4-4-4zM18 7l4 4-4 4-4-4zM11 14l4 4-4 4-4-4z" />
                    </svg>
                    <h2
                        data-figma-name="Base components"
                        style={{ margin: 0, fontSize: 24, fontWeight: 400, color: 'var(--kendo-color-subtle)' }}
                    >
                        Base components
                    </h2>
                </Row>
                <Example label="_Base Input Hint Text">
                    <HintInstance master />
                </Example>
            </Column>
        </Page>
    );
}
