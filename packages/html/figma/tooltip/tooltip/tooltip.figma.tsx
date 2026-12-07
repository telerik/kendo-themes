import { Icon } from '../../../src/icon';
import { Tooltip } from '../../../src/tooltip';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type TooltipVariant = {
    id: string;
    label: string;
    variant: string;
    closable: boolean;
    callout: 'top' | 'bottom' | 'left' | 'right' | null;
};

const tooltipVariants: TooltipVariant[] = [
    {
        id: 'tooltip-non-closable',
        label: 'Non-Closable',
        variant: 'Closable=false, Callout=false, Callout Position=NA',
        closable: false,
        callout: null,
    },
    {
        id: 'tooltip-closable',
        label: 'Closable',
        variant: 'Closable=true, Callout=false, Callout Position=NA',
        closable: true,
        callout: null,
    },
    {
        id: 'tooltip-callout-top',
        label: 'Top',
        variant: 'Closable=true, Callout=true, Callout Position=Top',
        closable: true,
        callout: 'top',
    },
    {
        id: 'tooltip-callout-bottom',
        label: 'Bottom',
        variant: 'Closable=true, Callout=true, Callout Position=Bottom',
        closable: true,
        callout: 'bottom',
    },
    {
        id: 'tooltip-callout-left',
        label: 'Left',
        variant: 'Closable=true, Callout=true, Callout Position=Left',
        closable: true,
        callout: 'left',
    },
    {
        id: 'tooltip-callout-right',
        label: 'Right',
        variant: 'Closable=true, Callout=true, Callout Position=Right',
        closable: true,
        callout: 'right',
    },
];

function TooltipExample({ item }: { item: TooltipVariant }) {
    return (
        <Tooltip
            id={item.id}
            content={
                <>
                    <span
                        data-figma-name="Tooltip Title"
                        data-figma-bool="Show Tooltip Title"
                        data-figma-hidden=""
                    >
                        Tooltip Title
                    </span>
                    Content
                </>
            }
            callout={item.callout}
            closable={item.closable}
            data-figma-component="Tooltip"
            data-figma-variant={item.variant}
            style={{ position: 'relative' }}
        />
    );
}

export default function TooltipFigmaPage() {
    const [nonCallout, callouts] = [tooltipVariants.slice(0, 2), tooltipVariants.slice(2)];

    return (
        <Page name="Tooltip page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Frame
                        name="components-tooltip-schematic"
                        data-figma-fill="--kendo-color-base"
                        aria-hidden="true"
                        style={{
                            width: 496.923,
                            height: 266,
                            boxSizing: 'border-box',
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
                        <h1 data-figma-name="Title">Tooltip</h1>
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
                                style={{ width: 24, height: 24 }}
                            />
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </Row>
                        <p data-figma-name="Description">
                            Tooltips are activated on hover, focus, or click, and display brief informative text or guidance about the respective element.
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
            <ComponentSet name="Tooltip" layout="row" gap={48} padding={24} align="start">
                <Example label="Tooltip" gap={16}>
                    <Column name="Tooltip variants" gap={32}>
                        {nonCallout.map(item => (
                            <Example key={item.id} label={item.label}>
                                <Frame name="Tooltip host" padding={16}>
                                    <TooltipExample item={item} />
                                </Frame>
                            </Example>
                        ))}
                    </Column>
                </Example>
                <Example label="Tooltip - Callout Position" gap={16}>
                    <LayoutGrid name="Tooltip callout positions" columns={2} gap={48} align="start">
                        {callouts.map(item => (
                            <Example key={item.id} label={item.label}>
                                <Frame name="Tooltip host" padding={16}>
                                    <TooltipExample item={item} />
                                </Frame>
                            </Example>
                        ))}
                    </LayoutGrid>
                </Example>
            </ComponentSet>
        </Page>
    );
}
