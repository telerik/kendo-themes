import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type AxisVariant = 'Category' | 'Value';
type AxisInstanceProps = {
    sourceId: string;
    variant: AxisVariant;
    lineName: 'Axis X' | 'Axis Y';
    x: number;
    y: number;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
};

type AxisLabelProps = {
    sourceId: string;
    text: string;
    x: number;
    y: number;
    color: '--kendo-color-base-on-surface' | '--kendo-color-on-app-surface';
};

const axisBorder = '--kendo-color-border';
const seriesA = '--kendo-color-series-a';
const baseOnSurface = '--kendo-color-base-on-surface';
const onAppSurface = '--kendo-color-on-app-surface';

const valueAxisInstances = [
    { sourceId: '11330:381843', x: 1.5 },
    { sourceId: '11330:381844', x: 96.5 },
    { sourceId: '11330:381845', x: 191.5 },
    { sourceId: '11330:381846', x: 286.5 },
    { sourceId: '11330:381847', x: 381.5 },
    { sourceId: '11330:381848', x: 476.5 },
] as const;

const categoryAxisInstances = [
    { sourceId: '11330:381851', y: 20 },
    { sourceId: '11330:381852', y: 61 },
    { sourceId: '11330:381853', y: 102 },
    { sourceId: '11330:381854', y: 143 },
    { sourceId: '11330:381855', y: 184 },
    { sourceId: '11330:381856', y: 225 },
    { sourceId: '11330:381857', y: 266 },
    { sourceId: '11330:381859', y: 0 },
    { sourceId: '11330:381860', y: 41 },
    { sourceId: '11330:381861', y: 82 },
    { sourceId: '11330:381862', y: 123 },
    { sourceId: '11330:381863', y: 164 },
    { sourceId: '11330:381864', y: 205 },
    { sourceId: '11330:381865', y: 246 },
    { sourceId: '11330:381866', y: 287 },
] as const;

const majorTickInstances = [
    '11330:381868',
    '11330:381869',
    '11330:381870',
    '11330:381871',
    '11330:381872',
    '11330:381873',
    '11330:381874',
    '11330:381875',
].map((sourceId, index) => ({ sourceId, y: 1 + index * 41 }));

const valueLabels = [
    { sourceId: '29685:11481', text: '35', x: -4, y: 0 },
    { sourceId: '29685:11482', text: '30', x: -4, y: 40.714 },
    { sourceId: '29685:11483', text: '25', x: -3, y: 81.429 },
    { sourceId: '29685:11484', text: '20', x: -4, y: 122.143 },
    { sourceId: '29685:11485', text: '15', x: -2, y: 162.857 },
    { sourceId: '29685:11486', text: '10', x: -2, y: 203.571 },
    { sourceId: '29685:11487', text: '5', x: 5, y: 244.286 },
    { sourceId: '29685:11488', text: '0', x: 5, y: 285 },
] as const;

const categoryLabels = [
    { sourceId: '29685:11527', text: 'Mon', x: 0, y: 0 },
    { sourceId: '29685:11528', text: 'Tue', x: 97, y: 0 },
    { sourceId: '29685:11529', text: 'Wed', x: 190, y: 0 },
    { sourceId: '29685:11530', text: 'Thu', x: 288, y: 0 },
    { sourceId: '29685:11531', text: 'Fri', x: 382, y: 0 },
] as const;

const waterfallBars = [
    { sourceId: '11330:381894', value: '20', x: 0, y: 57, height: 164, labelX: -2, labelY: 56, labelId: '11330:381904' },
    { sourceId: '11330:381895', value: '-7', x: 95, y: 57, height: 58, labelX: 93.5, labelY: 133, labelId: '11330:381905' },
    { sourceId: '11330:381896', value: '5', x: 190, y: 74, height: 41, labelX: 190.801, labelY: 72, labelId: '11330:381906' },
    { sourceId: '11330:381897', value: '4', x: 285, y: 41, height: 33, labelX: 286.801, labelY: 40, labelId: '11330:381907' },
    { sourceId: '11330:381898', value: '5', x: 380, y: 0, height: 41, labelX: 380.801, labelY: 0, labelId: '11330:381908' },
] as const;

const connectors = [
    { sourceId: '11330:381899', x: 0, y: 57.003 },
    { sourceId: '11330:381900', x: 95, y: 114.003 },
    { sourceId: '11330:381901', x: 190, y: 73.003 },
    { sourceId: '11330:381902', x: 285, y: 41.003 },
] as const;

function axisInstance({
    sourceId,
    variant,
    lineName,
    x,
    y,
    x1,
    y1,
    x2,
    y2,
}: AxisInstanceProps) {
    return (
        <g
            key={sourceId}
            data-figma-name="Axis"
            data-figma-instance="Axis"
            data-figma-instance-variant={`Type=${variant}`}
            data-figma-swap="Instance"
            data-chart-source-node-id={sourceId}
            transform={`translate(${x} ${y})`}
            stroke={`var(${axisBorder})`}
            strokeWidth={1}
        >
            <line
                data-figma-name={lineName}
                data-figma-stroke={`${axisBorder} 35%`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={`var(${axisBorder})`}
                strokeWidth={1}
                strokeOpacity={0.35}
            />
        </g>
    );
}

function axisLabel({ sourceId, text, x, y, color }: AxisLabelProps) {
    return (
        <g
            key={sourceId}
            data-figma-name="Axis Label"
            data-figma-instance="Axis Label"
            data-figma-swap="Instance"
            data-chart-source-node-id={sourceId}
            transform={`translate(${x} ${y})`}
        >
            <text
                data-figma-name="Label"
                data-figma-color={color}
                x={0}
                y={12}
                fontFamily="Inter"
                fontSize={14}
                fontWeight={400}
                fill={`var(${color})`}
            >
                {text}
            </text>
        </g>
    );
}

function barInstance(bar: (typeof waterfallBars)[number]) {
    const baseId = `I${bar.sourceId};11330:383914`;

    return (
        <g
            key={bar.sourceId}
            data-figma-name="Bar"
            data-figma-instance="Bar"
            data-figma-instance-variant="Series Color=Series A, State=Normal"
            data-figma-swap="Instance"
            data-chart-source-node-id={bar.sourceId}
        >
            <g
                data-figma-name="_Base Bar Chart"
                data-figma-instance="_Base Bar Chart"
                data-figma-swap="Instance"
                data-chart-source-node-id={baseId}
            >
                <rect
                    data-figma-name="Bar"
                    data-figma-fill={seriesA}
                    data-chart-source-node-id={`${baseId};11330:383923`}
                    data-chart-value={bar.value}
                    x={bar.x}
                    y={bar.y}
                    width={30}
                    height={bar.height}
                    fill={`var(${seriesA})`}
                />
                <rect
                    data-figma-name="Hover Overlay"
                    data-figma-hidden=""
                    aria-hidden="true"
                    data-chart-source-node-id={`${baseId};11330:383924`}
                    x={bar.x}
                    y={bar.y}
                    width={30}
                    height={bar.height}
                    fill="#ffffff"
                    opacity={0.35}
                    style={{ visibility: 'hidden' }}
                />
            </g>
        </g>
    );
}

const pointLabels = waterfallBars.map((bar) => ({
    sourceId: bar.labelId,
    text: bar.value,
    x: bar.labelX,
    y: bar.labelY,
}));

export default function ChartWaterfallFigmaPage() {
    return (
        <Page name="Waterfall Chart page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Column name="Header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                        <h1 data-figma-name="Title">Waterfall</h1>
                        <Row
                            name="Link"
                            data-figma-instance="Link"
                            gap={8}
                            align="center"
                            style={{
                                color: 'var(--kendo-color-secondary)',
                                fontSize: 20,
                                lineHeight: '28px',
                                textDecoration: 'underline',
                                textTransform: 'uppercase',
                            }}
                        >
                            <Icon
                                icon="hyperlink-open"
                                size="xlarge"
                                data-figma-name="hyperlink-open"
                                data-figma-instance="hyperlink-open"
                                data-figma-instance-variant="Style=Outline"
                                data-figma-swap="Instance"
                                style={{ width: 24, height: 24, flex: 'none' }}
                            />
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </Row>
                        <p data-figma-name="Description">
                            The Waterfall chart shows the cumulative effect of sequentially introduced positive or negative values, typically used to visualize financial data.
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
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <Example label="Waterfall">
                <Chart
                    data-figma-component="Waterfall Chart"
                    data-figma-name="Waterfall Chart"
                    ariaRoleDescription="Waterfall chart"
                    style={{ position: 'relative', width: 502, height: 321 }}
                >
                    <svg
                        viewBox="0 0 502 321"
                        role="img"
                        aria-labelledby="waterfall-chart-title waterfall-chart-description"
                        style={{ display: 'block', width: '100%', height: '100%' }}
                    >
                        <title id="waterfall-chart-title">Waterfall chart</title>
                        <desc id="waterfall-chart-description">
                            Cumulative values across Monday through Friday: 20, minus 7, plus 5, plus 4, and plus 5.
                        </desc>
                        <g data-figma-name="Chart Area" transform="translate(1 0)">
                            <g data-figma-name="ValueAxis" transform="translate(24 10)">
                                {valueAxisInstances.map(({ sourceId, x }) =>
                                    axisInstance({
                                        sourceId,
                                        variant: 'Value',
                                        lineName: 'Axis Y',
                                        x,
                                        y: 0.5,
                                        x1: 0.5,
                                        y1: 0,
                                        x2: 0.5,
                                        y2: 287,
                                    }))}
                            </g>
                            <g data-figma-name="Category Axis" transform="translate(25.5 11)">
                                {categoryAxisInstances.map(({ sourceId, y }) =>
                                    axisInstance({
                                        sourceId,
                                        variant: 'Category',
                                        lineName: 'Axis X',
                                        x: 0,
                                        y,
                                        x1: 0,
                                        y1: 0.5,
                                        x2: 475,
                                        y2: 0.5,
                                    }))}
                            </g>
                            <g data-figma-name="majorTicks" transform="translate(19.5 10)">
                                {majorTickInstances.map(({ sourceId, y }) =>
                                    axisInstance({
                                        sourceId,
                                        variant: 'Category',
                                        lineName: 'Axis X',
                                        x: 0,
                                        y,
                                        x1: 0,
                                        y1: 0.5,
                                        x2: 5,
                                        y2: 0.5,
                                    }))}
                            </g>
                        </g>
                        <g data-figma-name="Axis Labels" transform="translate(1 3)">
                            <g data-figma-name="Value" transform="translate(3 0)">
                                {valueLabels.map((label) => axisLabel({ ...label, color: baseOnSurface }))}
                            </g>
                            <g data-figma-name="Category" transform="translate(60 298)">
                                {categoryLabels.map((label) => axisLabel({ ...label, color: baseOnSurface }))}
                            </g>
                        </g>
                        <g data-figma-name="Chart" transform="translate(58.5 76.497)">
                            <g data-figma-name="Series">
                                {waterfallBars.map(barInstance)}
                                {connectors.map(({ sourceId, x, y }) => (
                                    <path
                                        key={sourceId}
                                        data-figma-name="Link"
                                        data-figma-fill={seriesA}
                                        data-chart-source-node-id={sourceId}
                                        d={`M ${x} ${y} h 125 v 1 h -125 z`}
                                        fill={`var(${seriesA})`}
                                    />
                                ))}
                            </g>
                            <g data-figma-name="Labels" transform="translate(9 -16.497)">
                                {pointLabels.map((label) => axisLabel({ ...label, color: onAppSurface }))}
                            </g>
                        </g>
                    </svg>
                </Chart>
            </Example>
        </Page>
    );
}
