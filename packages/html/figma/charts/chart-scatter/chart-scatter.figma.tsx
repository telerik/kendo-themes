import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Tooltip } from '../../../src/tooltip';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type Point = {
    x: number;
    y: number;
    state?: 'Normal' | 'Hover';
    hidden?: boolean;
};

type Series = {
    name: string;
    color: number;
    points: Point[];
};

type AxisLabelSpec = {
    value: string;
    x: number;
    y: number;
    width: number;
    height: number;
};

const scatterSeries: Series[] = [
    {
        name: 'Series B',
        color: 5,
        points: [
            { x: 65.5, y: 112.25 },
            { x: 160.5, y: 131.25 },
            { x: 255.5, y: 112.25 },
            { x: 445.5, y: 77.25 },
        ],
    },
    {
        name: 'Series D',
        color: 1,
        points: [
            { x: 65.5, y: 126.25 },
            { x: 160.5, y: 133.25 },
            { x: 255.5, y: 74.25 },
            { x: 350.5, y: 127.25 },
            { x: 445.5, y: 192.25 },
        ],
    },
    {
        name: 'Series A',
        color: 6,
        points: [
            { x: 160.5, y: 162.25 },
            { x: 65.5, y: 204.25 },
            { x: 255.5, y: 117.25 },
            { x: 350.5, y: 167.25 },
            { x: 445.5, y: 206.25 },
        ],
    },
    {
        name: 'Series E',
        color: 2,
        points: [
            { x: 65.5, y: 225.25 },
            { x: 65.5, y: 237.25 },
            { x: 160.5, y: 192.25 },
            { x: 255.5, y: 173.25 },
            { x: 255.5, y: 185.25 },
            { x: 350.5, y: 153.25 },
            { x: 350.5, y: 236.25 },
            { x: 445.5, y: 171.25 },
            { x: 445.5, y: 213.25 },
        ],
    },
    {
        name: 'Series F',
        color: 3,
        points: [
            { x: 65.5, y: 284.25 },
            { x: 160.5, y: 251.25 },
            { x: 350.5, y: 221.25 },
            { x: 255.5, y: 232.25, state: 'Hover' },
        ],
    },
];

const scatterLineSeries: Series[] = [
    {
        name: 'Series E',
        color: 2,
        points: [
            { x: 347.314, y: 121 },
            { x: 252.501, y: 141 },
            { x: 442.127, y: 139 },
            { x: 157.689, y: 160 },
            { x: 62.876, y: 193 },
        ],
    },
    {
        name: 'Series D',
        color: 1,
        points: [
            { x: 347.314, y: 204 },
            { x: 252.501, y: 153, hidden: true },
            { x: 442.127, y: 181 },
            { x: 157.689, y: 219 },
            { x: 62.876, y: 205 },
        ],
    },
    {
        name: 'Series F',
        color: 3,
        points: [
            { x: 252.501, y: 80 },
            { x: 347.314, y: 94 },
            { x: 442.127, y: 45 },
            { x: 157.689, y: 99 },
            { x: 62.876, y: 80 },
        ],
    },
];

const scatterCategoryLabels: AxisLabelSpec[] = [
    { value: '35', x: 0.5, y: 31.75, width: 18, height: 14 },
    { value: '30', x: 0.5, y: 72.75, width: 18, height: 14 },
    { value: '25', x: 0.5, y: 113.75, width: 17, height: 14 },
    { value: '20', x: 0.5, y: 154.75, width: 18, height: 14 },
    { value: '15', x: 0.5, y: 195.75, width: 16, height: 14 },
    { value: '10', x: 0.5, y: 236.75, width: 16, height: 14 },
    { value: '5', x: 0.5, y: 277.75, width: 9, height: 14 },
    { value: '0', x: 0.5, y: 318.75, width: 9, height: 14 },
];

const scatterValueLabels: AxisLabelSpec[] = [
    { value: '0', x: 21.5, y: 322.25, width: 7, height: 14 },
    { value: '5', x: 135.5, y: 322.25, width: 7, height: 14 },
    { value: '10', x: 249.5, y: 322.25, width: 14, height: 28 },
    { value: '15', x: 370.5, y: 322.25, width: 14, height: 28 },
    { value: '20', x: 491.5, y: 322.25, width: 14, height: 28 },
];

const lineCategoryLabels: AxisLabelSpec[] = [
    { value: '35', x: 0, y: 0, width: 18, height: 14 },
    { value: '30', x: 0, y: 40.571, width: 18, height: 14 },
    { value: '25', x: 1, y: 81.143, width: 17, height: 14 },
    { value: '20', x: 0, y: 121.714, width: 18, height: 14 },
    { value: '15', x: 2, y: 162.286, width: 16, height: 14 },
    { value: '10', x: 2, y: 202.857, width: 16, height: 14 },
    { value: '5', x: 9, y: 243.429, width: 9, height: 14 },
    { value: '0', x: 9, y: 284, width: 9, height: 14 },
];

const lineValueLabels: AxisLabelSpec[] = [
    { value: '0', x: 23, y: 299, width: 9, height: 14 },
    { value: '5', x: 135.75, y: 299, width: 9, height: 14 },
    { value: '10', x: 248.5, y: 299, width: 16, height: 14 },
    { value: '15', x: 368.25, y: 299, width: 16, height: 14 },
    { value: '20', x: 488, y: 299, width: 18, height: 14 },
];

function AxisLine({
    type,
    x1,
    y1,
    x2,
    y2,
}: {
    type: 'Category' | 'Value';
    x1: number;
    y1: number;
    x2: number;
    y2: number;
}) {
    return (
        <g data-figma-name="Axis" data-chart-axis-type={type}>
            <line
                data-figma-name="Line"
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="var(--kendo-chart-major-lines, color-mix(in srgb, var(--kendo-color-on-app-surface) 8%, transparent))"
                strokeWidth="1"
            />
        </g>
    );
}

function AxisLabel({ value, x, y, width, height }: AxisLabelSpec) {
    const centerX = x + width / 2;
    const baseline = y + 11;
    const wrap = height > 14;

    return (
        <g data-figma-name="Axis Label" data-axis-value={value}>
            <text
                data-figma-name="Label"
                x={centerX}
                y={baseline}
                textAnchor="middle"
                fill="var(--kendo-chart-text, var(--kendo-color-on-app-surface))"
                fontFamily="var(--kendo-chart-font-family, var(--kendo-font-family, inherit))"
                fontSize="var(--kendo-chart-label-font-size, var(--kendo-font-size-sm, 12px))"
            >
                {wrap
                    ? (
                        <>
                            <tspan x={centerX}>{value[0]}</tspan>
                            <tspan x={centerX} dy="14">{value[1]}</tspan>
                        </>
                    )
                    : value}
            </text>
        </g>
    );
}

function ChartCircle({
    point,
    color,
}: {
    point: Point;
    color: number;
}) {
    const hover = point.state === 'Hover';
    const radius = hover ? 6 : 4;

    return (
        <div
            data-figma-name="Chart Circle"
            data-chart-circle-state={point.state || 'Normal'}
            style={{
                position: 'absolute',
                left: point.x,
                top: point.y,
                width: 10,
                height: 10,
            }}
        >
            <svg
                data-figma-name="Circle"
                data-chart-mark="point"
                data-chart-mark-state={point.state || 'Normal'}
                data-figma-hidden={point.hidden ? '' : undefined}
                aria-hidden={point.hidden ? 'true' : undefined}
                viewBox="0 0 10 10"
                style={{
                    display: 'block',
                    width: 10,
                    height: 10,
                    overflow: 'visible',
                    visibility: point.hidden ? 'hidden' : 'visible',
                }}
            >
                <circle
                    cx="5"
                    cy="5"
                    r={radius}
                    fill={hover ? `var(--kendo-chart-series-${color})` : 'var(--kendo-color-surface-alt)'}
                    stroke={hover ? 'var(--kendo-color-surface-alt)' : `var(--kendo-chart-series-${color})`}
                    strokeWidth="2"
                />
            </svg>
        </div>
    );
}

function CrosshairTooltip({ id, x, y }: { id: string; x: number; y: number }) {
    return (
        <Tooltip
            id={id}
            className="k-chart-crosshair-tooltip"
            data-figma-name="Tooltip"
            closable={false}
            callout={null}
            content="9.9"
            style={{ left: x, top: y }}
        />
    );
}

function ScatterChartSvg() {
    const horizontalLines = [ 38.25, 79.25, 120.25, 161.25, 202.25, 243.25, 284.25, 325.25 ];
    const verticalLines = [ 26.5, 145.5, 264.5, 383.5, 502.5 ];

    return (
        <>
            <svg
                data-figma-name="Scatter Chart Art"
                viewBox="0 0 564 351"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
            >
                <g data-figma-name="Chart Area">
                    <g data-figma-name="Category Axis">
                        {horizontalLines.map((y) => (
                            <AxisLine key={`category-${y}`} type="Category" x1={18.5} y1={y} x2={501.5} y2={y} />
                        ))}
                    </g>
                    <g data-figma-name="Value Axis">
                        {verticalLines.map((x) => (
                            <AxisLine key={`value-${x}`} type="Value" x1={x} y1={37.75} x2={x} y2={324.75} />
                        ))}
                        {verticalLines.map((x) => (
                            <AxisLine key={`tick-${x}`} type="Value" x1={x} y1={325.25} x2={x} y2={330.25} />
                        ))}
                    </g>
                </g>
                <g data-figma-name="x-Axis">
                    {scatterCategoryLabels.map((label, index) => <AxisLabel key={`category-label-${index}`} {...label} />)}
                </g>
                <g data-figma-name="y-Axis">
                    {scatterValueLabels.map((label, index) => <AxisLabel key={`value-label-${index}`} {...label} />)}
                </g>
                <g data-figma-name="Target">
                    <line
                        x1="26.5"
                        y1="237.25"
                        x2="502.5"
                        y2="237.25"
                        stroke="var(--kendo-color-on-app-surface)"
                        strokeWidth="2"
                    />
                </g>
                <g data-figma-name="Target">
                    <line
                        x1="260.5"
                        y1="37.25"
                        x2="260.5"
                        y2="325.25"
                        stroke="var(--kendo-color-on-app-surface)"
                        strokeWidth="2"
                    />
                </g>
            </svg>
            <Chart
                data-figma-name="Chart"
                ariaRoleDescription="Scatter data points"
                style={{ position: 'absolute', left: 65.5, top: 74.25, width: 390, height: 220 }}
            >
                <div data-figma-name="Series" style={{ position: 'relative', width: '100%', height: '100%' }}>
                    {scatterSeries.map((series) => (
                        <div
                            key={series.name}
                            data-figma-name={series.name}
                            style={{ position: 'absolute', inset: 0 }}
                        >
                            {series.points.map((point, index) => (
                                <ChartCircle
                                    key={`${series.name}-${index}`}
                                    point={{ ...point, x: point.x - 65.5, y: point.y - 74.25 }}
                                    color={series.color}
                                />
                            ))}
                        </div>
                    ))}
                </div>
            </Chart>
            <svg
                data-figma-name="Cursor"
                viewBox="0 0 35 35"
                style={{ position: 'absolute', left: 249.5, top: 229.25, width: 35, height: 35, overflow: 'visible', pointerEvents: 'none' }}
                aria-hidden="true"
            >
                <path
                    d="M13 10.814V25.19l4.3-4.39 3.7 5.19 1.65-1.05-3.75-5.7 4.265-.44z"
                    fill="var(--kendo-color-on-app-surface)"
                    stroke="var(--kendo-color-app-surface)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                />
            </svg>
            <CrosshairTooltip id="scatter-crosshair-top" x={242} y={3.75} />
            <CrosshairTooltip id="scatter-crosshair-side" x={504} y={221.75} />
        </>
    );
}

function ScatterLineChartSvg() {
    const horizontalLines = [ 5, 46, 87, 128, 169, 210, 251, 292 ];
    const verticalLines = [ 26, 145.25, 264.5, 383.75, 503 ];

    return (
        <svg
            data-figma-name="Scatter Line Chart Art"
            viewBox="0 0 504 313"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
        >
            <g data-figma-name="Axis Labels">
                <g data-figma-name="x-Axis">
                    {lineCategoryLabels.map((label, index) => <AxisLabel key={`category-label-${index}`} {...label} />)}
                </g>
                <g data-figma-name="y-Axis">
                    {lineValueLabels.map((label, index) => <AxisLabel key={`value-label-${index}`} {...label} />)}
                </g>
            </g>
            <g data-figma-name="Chart Area">
                <g data-figma-name="Category Axis">
                    {horizontalLines.map((y) => (
                        <AxisLine key={`category-${y}`} type="Category" x1={18} y1={y} x2={502} y2={y} />
                    ))}
                </g>
                <g data-figma-name="Value Axis">
                    {verticalLines.map((x) => (
                        <AxisLine key={`value-${x}`} type="Value" x1={x} y1={4.5} x2={x} y2={291.5} />
                    ))}
                    {verticalLines.map((x) => (
                        <AxisLine key={`tick-${x}`} type="Value" x1={x} y1={292} x2={x} y2={297} />
                    ))}
                </g>
            </g>
        </svg>
    );
}

function ScatterLineChartMarks() {
    const chartX = 62.876;
    const chartY = 45;
    const pointInChart = (point: Point) => ({
        ...point,
        x: point.x - chartX,
        y: point.y - chartY,
    });

    return (
        <div data-figma-name="Series" style={{ position: 'relative', width: '100%', height: '100%' }}>
            {scatterLineSeries.map((series) => {
                const points = series.points.map(pointInChart).sort((a, b) => a.x - b.x);
                return (
                    <div
                        key={series.name}
                        data-figma-name={series.name}
                        style={{ position: 'absolute', inset: 0 }}
                    >
                        <svg
                            data-figma-name="Line"
                            viewBox="0 0 389.231 184"
                            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', overflow: 'visible' }}
                        >
                            <polyline
                                data-chart-series={series.name}
                                points={points.map((point) => `${point.x + 5},${point.y + 5}`).join(' ')}
                                fill="none"
                                stroke={`var(--kendo-chart-series-${series.color})`}
                                strokeWidth="2"
                            />
                        </svg>
                        {series.points.map((point, index) => (
                            <ChartCircle
                                key={`${series.name}-${index}`}
                                point={pointInChart(point)}
                                color={series.color}
                            />
                        ))}
                    </div>
                );
            })}
        </div>
    );
}

function ScatterChart() {
    return (
        <div
            data-figma-component="Scatter Chart"
            data-figma-variant="Type=Scatter Chart"
            style={{ position: 'relative', width: 564, height: 351 }}
        >
            <div data-figma-name="Scatter Slot" style={{ position: 'relative', width: '100%', height: '100%' }}>
                <ScatterChartSvg />
            </div>
        </div>
    );
}

function ScatterLineChart() {
    return (
        <div
            data-figma-component="Scatter Chart"
            data-figma-variant="Type=Scatter Line Chart"
            style={{ position: 'relative', width: 504, height: 313 }}
        >
            <div data-figma-name="Scatter Slot" style={{ position: 'relative', width: '100%', height: '100%' }}>
                <ScatterLineChartSvg />
                <Chart
                    data-figma-name="Chart"
                    ariaRoleDescription="Scatter line chart"
                    style={{ position: 'absolute', left: 62.876, top: 45, width: 389.231, height: 184 }}
                >
                    <ScatterLineChartMarks />
                </Chart>
            </div>
        </div>
    );
}

function ScatterHeader() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader
                name="Figma Header"
                data-figma-instance="Figma Header"
                gap={64}
                align="center"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1 data-figma-name="Title">Scatter</h1>
                    <Row
                        name="Documentation"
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
                            textDecoration: 'underline',
                        }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            size="medium"
                            data-figma-name="Icon"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            data-figma-swap="Instance"
                            style={{ width: 24, height: 24, flex: '0 0 24px' }}
                        />
                        <span data-figma-name="Label" data-figma-text="Documentation">Documentation</span>
                    </Row>
                    <p data-figma-name="Description">
                        The Scatter chart plots individual data points on a two-dimensional plane, highlighting correlations or patterns between two variables.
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
    );
}

export default function ChartScatterPage() {
    return (
        <Page name="Scatter page" gap={96}>
            <ScatterHeader />
            <LayoutGrid name="Scatter examples" columns={1} gap={64} align="start">
                <ComponentSet name="Scatter Chart" gap={64}>
                    <Example label="Scatter Chart">
                        <ScatterChart />
                    </Example>
                    <Example label="Scatter Line Chart">
                        <ScatterLineChart />
                    </Example>
                </ComponentSet>
            </LayoutGrid>
        </Page>
    );
}
