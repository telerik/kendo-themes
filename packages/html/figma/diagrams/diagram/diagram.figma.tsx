import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { Diagram } from '../../../src/diagram';
import { Icon } from '../../../src/icon';
import { Input, InputInnerInput } from '../../../src/input';
import { Label } from '../../../src/label';
import { Toolbar } from '../../../src/toolbar';
import { Window } from '../../../src/window';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import { DiagramExample, diagramVariants, ViewBoxExample } from './diagram-examples';

const description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';

function OptionalLabel({ label }: { label: string }) {
    return (
        <span
            className="k-label-optional"
            data-figma-name="(Optional)"
            data-figma-text={label}
            data-figma-hidden=""
            aria-hidden="true"
            hidden
        >
            (Optional)
        </span>
    );
}

function WindowExample() {
    const windowActions = (
        <>
            <Button
                icon="cancel"
                size="medium"
                fillMode="solid"
                themeColor="base"
                aria-label="Cancel"
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon & Text, State=Normal"
            >
                Cancel
            </Button>
            <Button
                icon="check"
                size="medium"
                fillMode="solid"
                themeColor="primary"
                aria-label="Update"
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Primary, Content=Icon & Text, State=Normal"
            >
                Update
            </Button>
        </>
    );

    return (
        <Window
            data-figma-name="Window"
            data-figma-instance="Window"
            data-figma-instance-variant="State=Normal"
            title="Edit"
            actions={[ 'window-minimize', 'window', 'x' ]}
            actionButtonsAlign="end"
            actionButtons={windowActions}
            style={{ width: 434, height: 236 }}
        >
            <Column name="Window form" gap={14} style={{ width: 400 }}>
                <Row name="Job Title field" gap={10} align="center" style={{ width: 400, height: 38 }}>
                    <Label
                        data-figma-name="Label"
                        data-figma-instance="Label"
                        data-figma-instance-variant="State=Normal"
                        htmlFor="diagram-job-title"
                        style={{ flex: '0 0 120px', textAlign: 'right' }}
                    >
                        Job Title
                        <OptionalLabel label="Job Title" />
                    </Label>
                    <Input
                        data-figma-name="Input"
                        data-figma-instance="Input"
                        data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
                        style={{ flex: '0 0 270px', width: 270 }}
                    >
                        <InputInnerInput id="diagram-job-title" value="" placeholder="" />
                    </Input>
                </Row>
                <Row name="Color field" gap={10} align="center" style={{ width: 400, height: 38 }}>
                    <Label
                        data-figma-name="Label"
                        data-figma-instance="Label"
                        data-figma-instance-variant="State=Normal"
                        htmlFor="diagram-color"
                        style={{ flex: '0 0 120px', textAlign: 'right' }}
                    >
                        Color
                        <OptionalLabel label="Color" />
                    </Label>
                    <Input
                        data-figma-name="Input"
                        data-figma-instance="Input"
                        data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Normal"
                        style={{ flex: '0 0 270px', width: 270 }}
                    >
                        <InputInnerInput id="diagram-color" value="" placeholder="" />
                    </Input>
                </Row>
            </Column>
        </Window>
    );
}

export default function DiagramFigmaPage() {
    return (
        <Page name="Diagram page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Diagram</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            href="https://www.telerik.com/kendo-react-ui/components/diagrams/diagram"
                            data-figma-hidden=""
                            aria-hidden="true"
                            hidden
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
                        <p data-figma-name="Description" data-figma-hidden="" aria-hidden="true" hidden>
                            {description}
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-instance="Figma Separator"
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <ComponentSet name="Diagram" layout="column" gap={24} padding={24}>
                <LayoutGrid name="Diagram type variants" columns={3} gap={32} align="start">
                    {diagramVariants.map(variant => (
                        <Example key={variant.type} label={`Diagram / ${variant.type}`} gap={12}>
                            <DiagramExample {...variant} />
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <Row name="Diagram parts and examples" gap={48} align="start">
                <ComponentSet name="ViewBox" layout="row" gap={24} align="start" padding={24}>
                    <Example label="Normal">
                        <ViewBoxExample state="Normal" />
                    </Example>
                    <Example label="Hover">
                        <ViewBoxExample state="Hover" />
                    </Example>
                </ComponentSet>

                <Example label="Path">
                    <Diagram
                        data-figma-component="Path"
                        data-figma-name="Path"
                        aria-label="Path"
                        style={{ position: 'relative', width: 0, height: 153, overflow: 'visible' }}
                    >
                        <svg
                            data-figma-name="Path"
                            width="2"
                            height="153"
                            viewBox="0 0 2 153"
                            aria-hidden="true"
                            style={{ position: 'absolute', top: 0, left: -1, display: 'block', overflow: 'visible' }}
                        >
                            <line
                                x1="1"
                                y1="0"
                                x2="1"
                                y2="153"
                                fill="none"
                                stroke="var(--kendo-color-on-app-surface)"
                                strokeWidth="1"
                            />
                        </svg>
                    </Diagram>
                </Example>

                <Example label="Toolbar">
                    <Toolbar
                        data-figma-component="Diagram Toolbar"
                        data-figma-name="Diagram Toolbar"
                        size="medium"
                        fillMode="solid"
                        style={{ width: 379, height: 60 }}
                    >
                        <Button
                            icon="shapes"
                            size="medium"
                            fillMode="solid"
                            themeColor="base"
                            aria-label="Shapes"
                            data-figma-name="Button"
                            data-figma-instance="Button"
                            data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon Only, State=Normal"
                        />
                        <ButtonGroup
                            fillMode="solid"
                            data-figma-name="ButtonGroup"
                            data-figma-instance="ButtonGroup"
                            data-figma-instance-variant="Size=Medium, Fill Mode=Solid"
                        >
                            <Button
                                icon="undo"
                                size="medium"
                                fillMode="solid"
                                aria-label="Undo"
                                data-figma-name="ButtonGroup Buttons"
                                data-figma-instance="ButtonGroup Buttons"
                                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Position=First, Content=Icon, State=Normal"
                            />
                            <Button
                                icon="redo"
                                size="medium"
                                fillMode="solid"
                                aria-label="Redo"
                                data-figma-name="ButtonGroup Buttons"
                                data-figma-instance="ButtonGroup Buttons"
                                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Position=Last, Content=Icon, State=Normal"
                            />
                        </ButtonGroup>
                        <ButtonGroup
                            fillMode="solid"
                            data-figma-name="ButtonGroup"
                            data-figma-instance="ButtonGroup"
                            data-figma-instance-variant="Size=Medium, Fill Mode=Solid"
                        >
                            <Button
                                icon="rotate-right"
                                size="medium"
                                fillMode="solid"
                                aria-label="Rotate right"
                                data-figma-name="ButtonGroup Buttons"
                                data-figma-instance="ButtonGroup Buttons"
                                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Position=First, Content=Icon, State=Normal"
                            />
                            <Button
                                icon="rotate-left"
                                size="medium"
                                fillMode="solid"
                                aria-label="Rotate left"
                                data-figma-name="ButtonGroup Buttons"
                                data-figma-instance="ButtonGroup Buttons"
                                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Position=Last, Content=Icon, State=Normal"
                            />
                        </ButtonGroup>
                    </Toolbar>
                </Example>

                <Example label="WINDOW">
                    <WindowExample />
                </Example>
            </Row>
        </Page>
    );
}
