import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, Frame, Page, PageHeader, Row } from '../../shared/layout';

type SankeyLink = {
    name: string;
    x0: number;
    x1: number;
    sourceTop: number;
    sourceBottom: number;
    targetTop: number;
    targetBottom: number;
    series: string;
};

type SankeyNode = {
    category: string;
    x: number;
    y: number;
    width: number;
    height: number;
    labelX: number;
    labelY: number;
    labelWidth: number;
    labelAlign: 'left' | 'right';
    rectangle: string;
    rectangleX: number;
    rectangleHeight: number;
    series: string;
};

const description = 'The Sankey diagram visualizes the flow of quantities between different nodes, with the width of the arrows proportional to the flow rate.';

const links: SankeyLink[] = [
    { name: 'Link B->D W8', x0: 24, x1: 382, sourceTop: 214, sourceBottom: 294, targetTop: 166, targetBottom: 246, series: 'b' },
    { name: 'Link E->H W8', x0: 406, x1: 765, sourceTop: 262, sourceBottom: 342, targetTop: 262, targetBottom: 342, series: 'e' },
    { name: 'Link A->D W8', x0: 24, x1: 382, sourceTop: 48, sourceBottom: 128, targetTop: 86, targetBottom: 166, series: 'a' },
    { name: 'Link D->F W7', x0: 406, x1: 765, sourceTop: 86, sourceBottom: 156, targetTop: 0, targetBottom: 70, series: 'd' },
    { name: 'Link D->H W6', x0: 406, x1: 765, sourceTop: 186, sourceBottom: 246, targetTop: 202, targetBottom: 262, series: 'd' },
    { name: 'Link C->G W4', x0: 406, x1: 765, sourceTop: 0, sourceBottom: 40, targetTop: 86, targetBottom: 126, series: 'c' },
    { name: 'Link B->E W4', x0: 24, x1: 382, sourceTop: 294, sourceBottom: 334, targetTop: 302, targetBottom: 342, series: 'b' },
    { name: 'Link A->E W4', x0: 24, x1: 382, sourceTop: 128, sourceBottom: 168, targetTop: 262, targetBottom: 302, series: 'a' },
    { name: 'Link A->C W4', x0: 24, x1: 382, sourceTop: 8, sourceBottom: 48, targetTop: 0, targetBottom: 40, series: 'a' },
    { name: 'Link D->G W3', x0: 406, x1: 765, sourceTop: 156, sourceBottom: 186, targetTop: 126, targetBottom: 156, series: 'd' },
    { name: 'Link C->H W3', x0: 406, x1: 765, sourceTop: 40, sourceBottom: 70, targetTop: 172, targetBottom: 202, series: 'c' },
    { name: 'Link B->C W3', x0: 24, x1: 382, sourceTop: 184, sourceBottom: 214, targetTop: 40, targetBottom: 70, series: 'b' }
];

const nodes: SankeyNode[] = [
    { category: 'H', x: 678, y: 172, width: 111.001, height: 170, labelX: -7.999, labelY: 73, labelWidth: 87, labelAlign: 'right', rectangle: 'Rectangle 7', rectangleX: 87.001, rectangleHeight: 170, series: 'b-bold' },
    { category: 'G', x: 678, y: 86, width: 111.001, height: 70, labelX: -7.999, labelY: 23, labelWidth: 87, labelAlign: 'right', rectangle: 'Rectangle 8', rectangleX: 87.001, rectangleHeight: 70, series: 'a-bold' },
    { category: 'F', x: 678, y: 0, width: 111.001, height: 70, labelX: -4.999, labelY: 23, labelWidth: 84, labelAlign: 'right', rectangle: 'Rectangle 6', rectangleX: 87.001, rectangleHeight: 70, series: 'f-bold' },
    { category: 'E', x: 382, y: 262, width: 111.001, height: 80, labelX: 32, labelY: 28, labelWidth: 85, labelAlign: 'left', rectangle: 'Rectangle 5', rectangleX: 0, rectangleHeight: 80, series: 'e' },
    { category: 'D', x: 382, y: 86, width: 111.001, height: 160, labelX: 32, labelY: 68, labelWidth: 87, labelAlign: 'left', rectangle: 'Rectangle 4', rectangleX: 0, rectangleHeight: 160, series: 'd' },
    { category: 'C', x: 382, y: 0, width: 111.001, height: 70, labelX: 32, labelY: 23, labelWidth: 87, labelAlign: 'left', rectangle: 'Rectangle 3', rectangleX: 0, rectangleHeight: 70, series: 'c' },
    { category: 'B', x: 0, y: 184, width: 101, height: 150, labelX: 32, labelY: 63, labelWidth: 86, labelAlign: 'left', rectangle: 'Rectangle 2', rectangleX: 0, rectangleHeight: 150, series: 'b' },
    { category: 'A', x: 0, y: 8, width: 101, height: 160, labelX: 32, labelY: 68, labelWidth: 86, labelAlign: 'left', rectangle: 'Rectangle 1', rectangleX: 0, rectangleHeight: 160, series: 'a' }
];

const legend = [
    { x: 0, y: 0, series: 'a' },
    { x: 121, y: 0, series: 'b' },
    { x: 242, y: 0, series: 'c' },
    { x: 363, y: 0, series: 'd' },
    { x: 484, y: 0, series: 'e' },
    { x: 605, y: 0, series: 'f-bold' },
    { x: 0, y: 22, series: 'a-bold' },
    { x: 121, y: 22, series: 'b-bold' }
];

const ribbonPath = ({ x0, x1, sourceTop, sourceBottom, targetTop, targetBottom }: SankeyLink) => {
    const midpoint = (x0 + x1) / 2;
    return `M ${x0} ${sourceTop} C ${midpoint} ${sourceTop}, ${midpoint} ${targetTop}, ${x1} ${targetTop} L ${x1} ${targetBottom} C ${midpoint} ${targetBottom}, ${midpoint} ${sourceBottom}, ${x0} ${sourceBottom} Z`;
};

function SankeyContents() {
    return (
        <div data-figma-name="Sankey Diagram Slot" style={{ position: 'relative', width: '100%', height: '100%' }}>
            <div data-figma-name="Title" style={{ position: 'absolute', left: 0, top: 0, width: 788, height: 26 }}>
                <span
                    data-figma-name="Chart Title"
                    data-figma-color="--kendo-color-on-app-surface"
                    style={{
                        position: 'absolute',
                        left: 292.5,
                        top: 1,
                        width: 203,
                        height: 24,
                        color: 'var(--kendo-color-on-app-surface)',
                        font: '500 20px/24px Inter, sans-serif',
                        whiteSpace: 'nowrap'
                    }}
                >
                    Sankey Diagram Title
                </span>
            </div>
            <div data-figma-name="Chart Body" style={{ position: 'absolute', left: 0, top: 46, width: 790, height: 342 }}>
                <svg aria-hidden="true" width="790" height="342" viewBox="0 0 790 342">
                    {links.map((link) => {
                        const fill = `--kendo-color-series-${link.series}`;
                        return (
                            <path
                                key={link.name}
                                data-figma-name={link.name}
                                data-figma-fill={fill}
                                d={ribbonPath(link)}
                                fill={`var(${fill})`}
                                opacity="0.4"
                            />
                        );
                    })}
                </svg>
                {nodes.map((node) => {
                    const fill = `--kendo-color-series-${node.series}`;
                    return (
                        <div
                            key={node.category}
                            data-figma-name="Node"
                            style={{
                                position: 'absolute',
                                left: node.x,
                                top: node.y,
                                width: node.width,
                                height: node.height
                            }}
                        >
                            <span
                                data-figma-name={`Category ${node.category}`}
                                data-figma-color="--kendo-color-on-app-surface"
                                style={{
                                    position: 'absolute',
                                    left: node.labelX,
                                    top: node.labelY,
                                    width: node.labelWidth,
                                    height: 24,
                                    color: 'var(--kendo-color-on-app-surface)',
                                    font: '400 16px/24px Inter, sans-serif',
                                    textAlign: node.labelAlign,
                                    whiteSpace: 'nowrap'
                                }}
                            >
                                Category {node.category}
                            </span>
                            <span
                                data-figma-name={node.rectangle}
                                data-figma-fill={fill}
                                style={{
                                    position: 'absolute',
                                    left: node.rectangleX,
                                    top: 0,
                                    width: 24,
                                    height: node.rectangleHeight,
                                    backgroundColor: `var(${fill})`
                                }}
                            />
                        </div>
                    );
                })}
            </div>
            <div data-figma-name="Legend" style={{ position: 'absolute', left: 0, top: 408, width: 788, height: 38 }}>
                <div data-figma-name="Legend" style={{ position: 'absolute', left: 0, top: 1, width: 788, height: 36 }}>
                    {legend.map((item, index) => {
                        const fill = `--kendo-color-series-${item.series}`;
                        return (
                            <div
                                key={index}
                                data-figma-name="Chart Legend Label"
                                data-figma-instance="Chart Legend Label"
                                data-figma-instance-variant="State=Normal"
                                style={{
                                    position: 'absolute',
                                    left: item.x,
                                    top: item.y,
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    width: 113,
                                    height: 14,
                                    color: 'var(--kendo-color-on-app-surface)',
                                    font: '400 14px/14px Inter, sans-serif'
                                }}
                            >
                                <span data-figma-name="Marker" style={{ position: 'relative', flex: 'none', width: 15, height: 14 }}>
                                    <span
                                        data-figma-name="Color Marker"
                                        data-figma-fill={fill}
                                        style={{
                                            position: 'absolute',
                                            left: 0,
                                            top: 5.5,
                                            width: 15,
                                            height: 3,
                                            backgroundColor: `var(${fill})`
                                        }}
                                    />
                                    <span
                                        data-figma-name="Square Color Marker"
                                        data-figma-fill="--kendo-color-series-f"
                                        data-figma-hidden=""
                                        aria-hidden="true"
                                        style={{
                                            position: 'absolute',
                                            left: 0,
                                            top: 0,
                                            width: 15,
                                            height: 15,
                                            backgroundColor: 'var(--kendo-color-series-f)',
                                            visibility: 'hidden',
                                            pointerEvents: 'none'
                                        }}
                                    />
                                </span>
                                <span data-figma-name="Text" style={{ width: 90, height: 14, whiteSpace: 'nowrap' }}>
                                    <span data-figma-name="Legend Label">Legend Label</span>
                                </span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

function SankeyCategoryLabel() {
    return (
        <div
            data-figma-name="Rangebar"
            data-figma-color="--kendo-color-subtle"
            data-figma-sizing="fixed,fixed"
            style={{
                width: 48,
                height: 18,
                color: 'var(--kendo-color-subtle)',
                font: '400 12px/18px Inter, sans-serif',
                textTransform: 'uppercase',
                whiteSpace: 'nowrap'
            }}
        >
            Sankey
        </div>
    );
}

function SankeyHeader() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader
                name="Figma Header"
                data-figma-instance="Figma Header"
                data-figma-color="--kendo-color-on-app-surface"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    gap={24}
                    style={{
                        width: 1050,
                        color: 'var(--kendo-color-on-app-surface)',
                        fontFamily: 'Roboto, Inter, sans-serif'
                    }}
                >
                    <h1 data-figma-name="Title">Sankey</h1>
                    <Row
                        name="Link"
                        data-figma-instance="Link"
                        data-figma-color="--kendo-color-secondary"
                        gap={8}
                        align="center"
                        style={{
                            height: 28,
                            width: 'fit-content',
                            color: 'var(--kendo-color-secondary)',
                            fontSize: 20,
                            lineHeight: '28px',
                            textTransform: 'uppercase',
                            textDecoration: 'underline'
                        }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            size="medium"
                            variant="outline"
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            data-figma-swap="Instance"
                            aria-hidden="true"
                            style={{ width: 24, height: 24, fontSize: 24, flex: '0 0 24px' }}
                        />
                        <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">DOCUMENTATION</span>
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
                    width: 1050,
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                    opacity: 0.5
                }}
            />
        </Column>
    );
}

function SankeyDiagram() {
    return (
        <Column name="Sankey example" gap={32}>
            <SankeyCategoryLabel />
            <Chart
                data-figma-component="Sankey Diagram"
                data-figma-name="Sankey Diagram"
                aria-label="Sankey Diagram"
                ariaRoleDescription="Sankey diagram"
                style={{ position: 'relative', width: 790, height: 446 }}
            >
                <SankeyContents />
            </Chart>
        </Column>
    );
}

export default function ChartSankeyPage() {
    return (
        <Page name="Sankey page" gap={96}>
            <SankeyHeader />
            <SankeyDiagram />
        </Page>
    );
}
