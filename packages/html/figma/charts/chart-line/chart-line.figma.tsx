import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const categories = [ 'Mon', 'Tue', 'Wed', 'Thu', 'Fri' ];
const xPositions = [ 73, 171, 269, 367, 466 ];
const valueTicks = [ 35, 30, 25, 20, 15, 10, 5, 0 ];
const plotTop = 7;
const plotBottom = 294;

type LineSeries = {
    token: string;
    values: number[];
    selectedIndex?: number;
};

type PlotPoint = {
    x: number;
    y: number;
};

const charts = {
    Default: {
        width: 501,
        height: 334,
        smooth: false,
        verticalGrid: false,
        categoryRotation: 45,
        ariaLabel: 'Line chart with four series and a crosshair',
        series: [
            { token: '--kendo-chart-series-1', values: [ 21.7, 20.9, 28, 21.7, 13.7 ], selectedIndex: 2 },
            { token: '--kendo-chart-series-2', values: [ 9.6, 13.7, 16, 18.4, 16.2 ], selectedIndex: 2 },
            { token: '--kendo-chart-series-3', values: [ 8.2, 6.5, 14.5, 8.3, 11.1 ], selectedIndex: 2 },
            { token: '--kendo-chart-series-4', values: [ 2.4, 6.5, 8.8, 10.1, 12 ], selectedIndex: 2 },
        ],
    },
    Smooth: {
        width: 514,
        height: 337,
        smooth: true,
        verticalGrid: true,
        categoryRotation: 90,
        ariaLabel: 'Smooth line chart with six series and a tooltip',
        series: [
            { token: '--kendo-chart-series-1', values: [ 23.4, 21.1, 23.4, 21.6, 27.7 ], selectedIndex: 3 },
            { token: '--kendo-chart-series-2', values: [ 21.7, 20.9, 28, 21.6, 13.7 ] },
            { token: '--kendo-chart-series-5', values: [ 12.2, 17.3, 22.8, 16.7, 12 ] },
            { token: '--kendo-chart-series-4', values: [ 9.6, 13.7, 16, 18.4, 16.2 ] },
            { token: '--kendo-chart-series-3', values: [ 8.2, 6.5, 14.5, 8.3, 11.1 ] },
            { token: '--kendo-chart-series-6', values: [ 2.4, 6.5, 8.8, 10.1, 11.6 ] },
        ],
    },
    Trendline: {
        width: 514,
        height: 334,
        smooth: false,
        verticalGrid: false,
        categoryRotation: 45,
        ariaLabel: 'Line chart with a trendline',
        series: [
            { token: '--kendo-chart-series-1', values: [ 21.8, 20.9, 28, 21.8, 23.5 ] },
        ],
    },
} satisfies Record<string, {
    width: number;
    height: number;
    smooth: boolean;
    verticalGrid: boolean;
    categoryRotation: number;
    ariaLabel: string;
    series: LineSeries[];
}>;

const yPosition = (value: number) => plotBottom - (value / 35) * (plotBottom - plotTop);

function linePath(points: PlotPoint[], smooth: boolean) {
    if (!smooth) {
        return points.map(({ x, y }, index) => `${index ? 'L' : 'M'} ${x} ${y}`).join(' ');
    }

    return points.reduce((path, point, index) => {
        if (index === 0) {
            return `M ${point.x} ${point.y}`;
        }

        const previous = points[Math.max(0, index - 2)];
        const beforeNext = points[index - 1];
        const next = point;
        const after = points[Math.min(points.length - 1, index + 1)];
        const control1 = {
            x: beforeNext.x + (next.x - previous.x) / 6,
            y: beforeNext.y + (next.y - previous.y) / 6,
        };
        const control2 = {
            x: next.x - (after.x - beforeNext.x) / 6,
            y: next.y - (after.y - beforeNext.y) / 6,
        };
        return `${path} C ${control1.x} ${control1.y}, ${control2.x} ${control2.y}, ${next.x} ${next.y}`;
    }, '');
}

function HiddenCallout({ name, left, top, direction }: {
    name: string;
    left: number;
    top: number;
    direction: 'top' | 'bottom' | 'left' | 'right';
}) {
    const paths = {
        top: 'M 0 6 L 6 0 L 12 6 Z',
        bottom: 'M 0 0 L 12 0 L 6 6 Z',
        left: 'M 6 0 L 0 3 L 6 6 Z',
        right: 'M 0 0 L 6 3 L 0 6 Z',
    };

    return (
        <svg
            data-figma-name={name}
            data-figma-hidden=""
            aria-hidden="true"
            viewBox="0 0 12 6"
            width="12"
            height="6"
            style={{
                position: 'absolute',
                left,
                top,
                visibility: 'hidden',
                pointerEvents: 'none',
            }}
        >
            <path d={paths[direction]} />
        </svg>
    );
}

function StaticLineChart({ type }: { type: keyof typeof charts }) {
    const chart = charts[type];
    const pointsFor = (series: LineSeries) => series.values.map((value, index) => ({
        x: xPositions[index],
        y: yPosition(value),
    }));

    return (
        <Chart
            data-figma-name={`Type=${type}`}
            data-figma-component="Line Chart"
            data-figma-variant={`Type=${type}`}
            aria-label={chart.ariaLabel}
            style={{
                position: 'relative',
                width: `${chart.width}px`,
                height: `${chart.height}px`,
            }}
        >
            <svg
                aria-hidden="true"
                viewBox={`0 0 ${chart.width} ${chart.height}`}
                width={chart.width}
                height={chart.height}
                style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'block',
                    width: '100%',
                    height: '100%',
                }}
            >
                <g data-chart-grid="value">
                    {valueTicks.map((tick) => {
                        const y = yPosition(tick);
                        return (
                            <g key={tick}>
                                <line
                                    x1="40"
                                    y1={y}
                                    x2="476"
                                    y2={y}
                                    stroke="var(--kendo-chart-major-lines)"
                                    strokeWidth="1"
                                />
                                <text
                                    x="18"
                                    y={y + 4}
                                    textAnchor="end"
                                    fill="var(--kendo-chart-text)"
                                    fontFamily="var(--kendo-chart-font-family)"
                                    fontSize="12"
                                >
                                    {tick}
                                </text>
                            </g>
                        );
                    })}
                </g>
                {chart.verticalGrid && (
                    <g data-chart-grid="category">
                        {xPositions.map((x, index) => (
                            <line
                                key={categories[index]}
                                x1={x}
                                y1={plotTop}
                                x2={x}
                                y2={plotBottom}
                                stroke="var(--kendo-chart-major-lines)"
                                strokeWidth="1"
                            />
                        ))}
                    </g>
                )}
                {type === 'Default' && (
                    <line
                        data-chart-cursor=""
                        x1={xPositions[2]}
                        y1={plotTop}
                        x2={xPositions[2]}
                        y2={plotBottom}
                        stroke="var(--kendo-chart-text)"
                        strokeWidth="1.5"
                    />
                )}
                {chart.series.map((series) => {
                    const points = pointsFor(series);
                    return (
                        <g key={series.token} data-chart-series={series.token}>
                            <path
                                d={linePath(points, chart.smooth)}
                                fill="none"
                                stroke={`var(${series.token})`}
                                strokeWidth="2.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            {points.map((point, index) => {
                                const selected = series.selectedIndex === index;
                                return (
                                    <circle
                                        key={`${series.token}-${categories[index]}`}
                                        data-chart-value={series.values[index]}
                                        cx={point.x}
                                        cy={point.y}
                                        r="5"
                                        fill={selected ? `var(${series.token})` : 'var(--kendo-chart-bg)'}
                                        stroke={selected ? 'var(--kendo-color-app-surface)' : `var(${series.token})`}
                                        strokeWidth="2"
                                    />
                                );
                            })}
                        </g>
                    );
                })}
                {type === 'Trendline' && (
                    <line
                        data-chart-trendline=""
                        x1={xPositions[0]}
                        y1={yPosition(26)}
                        x2={xPositions[xPositions.length - 1]}
                        y2={yPosition(26)}
                        stroke="var(--kendo-chart-series-1)"
                        strokeWidth="1"
                        strokeDasharray="3 4"
                    />
                )}
                <g data-chart-axis="category">
                    {categories.map((category, index) => {
                        const x = xPositions[index] + (chart.categoryRotation === 45 ? 6 : 0);
                        const y = chart.categoryRotation === 90 ? 331 : 319;
                        return (
                            <text
                                key={category}
                                x={x}
                                y={y}
                                transform={`rotate(${chart.categoryRotation} ${x} ${y})`}
                                textAnchor="end"
                                fill="var(--kendo-chart-text)"
                                fontFamily="var(--kendo-chart-font-family)"
                                fontSize="12"
                            >
                                {category}
                            </text>
                        );
                    })}
                </g>
            </svg>
            {type === 'Default' && (
                <>
                    <div
                        className="k-chart-shared-tooltip"
                        data-figma-name="Shared Tooltip"
                        style={{
                            position: 'absolute',
                            left: 292,
                            top: 36,
                            display: 'flex',
                            flexDirection: 'column',
                            gap: 8,
                            boxSizing: 'border-box',
                            width: 133,
                            height: 92,
                            padding: '6px 10px',
                        }}
                    >
                        {chart.series.map((series) => (
                            <div
                                data-figma-name="Chart Legend Label"
                                key={series.token}
                                style={{
                                    position: 'relative',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    width: 113,
                                    height: 14,
                                    flex: 'none',
                                    whiteSpace: 'nowrap',
                                    fontSize: 12,
                                    lineHeight: '14px',
                                }}
                            >
                                <span
                                    className="k-chart-shared-tooltip-marker"
                                    style={{ backgroundColor: `var(${series.token})` }}
                                />
                                <span>Legend Label</span>
                                <span
                                    data-figma-name="Square Color Marker"
                                    data-figma-hidden=""
                                    aria-hidden="true"
                                    style={{
                                        position: 'absolute',
                                        left: 0,
                                        top: 0,
                                        width: 15,
                                        height: 15,
                                        visibility: 'hidden',
                                        pointerEvents: 'none',
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                    <svg
                        aria-hidden="true"
                        viewBox={`0 0 ${chart.width} ${chart.height}`}
                        style={{
                            position: 'absolute',
                            inset: 0,
                            width: '100%',
                            height: '100%',
                            pointerEvents: 'none',
                        }}
                    >
                        <line x1="77" y1="184" x2="77" y2="202" stroke="var(--kendo-chart-text)" strokeWidth="1.5" />
                        <circle cx="77" cy="202" r="4" fill="var(--kendo-chart-text)" />
                        <text
                            x="48"
                            y="178"
                            fill="var(--kendo-chart-text)"
                            fontFamily="var(--kendo-chart-font-family)"
                            fontSize="12"
                        >
                            MIN: 9:9
                        </text>
                    </svg>
                    <div
                        className="k-chart-tooltip"
                        data-figma-name="Pill"
                        style={{
                            position: 'absolute',
                            left: 335.8,
                            top: 162,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxSizing: 'border-box',
                            width: 72,
                            height: 24,
                            backgroundColor: 'var(--kendo-chart-text)',
                            borderColor: 'var(--kendo-chart-text)',
                            padding: 0,
                        }}
                    >
                        MIN: 9.9
                    </div>
                </>
            )}
            {type === 'Smooth' && (
                <div
                    className="k-chart-tooltip"
                    data-figma-name="Tooltip"
                    style={{
                        position: 'absolute',
                        left: 343.5,
                        top: 77.5,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxSizing: 'border-box',
                        width: 49,
                        height: 32,
                        padding: 0,
                        backgroundColor: 'var(--kendo-chart-series-1)',
                        borderColor: 'var(--kendo-chart-series-1)',
                        borderWidth: 1,
                        opacity: 1,
                    }}
                >
                    <span
                        data-figma-name="Content"
                        style={{
                            position: 'relative',
                            display: 'block',
                            width: 29,
                            height: 20,
                            lineHeight: '20px',
                        }}
                    >
                        28.5
                        <span
                            data-figma-name="Tooltip Title"
                            data-figma-hidden=""
                            aria-hidden="true"
                            style={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                width: 98,
                                height: 18,
                                visibility: 'hidden',
                                pointerEvents: 'none',
                            }}
                        >
                            Tooltip Title
                        </span>
                    </span>
                    <span
                        data-figma-name="Close Button"
                        data-figma-hidden=""
                        aria-hidden="true"
                        style={{
                            position: 'absolute',
                            left: 68,
                            top: 8,
                            display: 'block',
                            width: 16,
                            height: 16,
                            visibility: 'hidden',
                            pointerEvents: 'none',
                        }}
                    >
                        <Icon
                            icon="x"
                            variant="outline"
                            data-figma-name="x"
                            data-figma-instance="x"
                            data-figma-instance-variant="Style=Outline"
                            aria-hidden="true"
                            style={{ width: 16, height: 16 }}
                        />
                    </span>
                    <HiddenCallout name="Top Callout" left={19} top={-6} direction="top" />
                    <HiddenCallout name="Bottom Callout" left={31} top={38} direction="bottom" />
                    <HiddenCallout name="Left Callout" left={-6} top={22} direction="left" />
                    <HiddenCallout name="Right Callout" left={55} top={10} direction="right" />
                </div>
            )}
        </Chart>
    );
}

function PageChrome() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                gap={64}
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column
                    name="Header text"
                    data-figma-color="--kendo-color-on-app-surface"
                    gap={24}
                    style={{
                        width: 1050,
                        color: 'var(--kendo-color-on-app-surface)',
                        fontFamily: 'Roboto, Inter, sans-serif',
                    }}
                >
                    <h1 data-figma-name="Title">Line</h1>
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
                            textDecoration: 'underline',
                            textTransform: 'uppercase',
                        }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            variant="outline"
                            size="xlarge"
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            aria-hidden="true"
                            style={{ width: 24, height: 24, flex: 'none' }}
                        />
                        <span data-figma-name="Documentation Label" data-figma-text="DOCUMENTATION">
                            DOCUMENTATION
                        </span>
                    </Row>
                    <p data-figma-name="Description">
                        The Line chart connects data points with a continuous line, effectively showing trends over time.
                    </p>
                </Column>
            </PageHeader>
            <Frame
                name="Figma Separator"
                data-figma-instance="Figma Separator"
                data-figma-stroke="--kendo-color-border-alt"
                data-figma-stroke-weight="2"
                data-figma-stretch=""
                style={{
                    alignSelf: 'stretch',
                    width: '100%',
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                }}
            />
        </Column>
    );
}

export default function ChartLinePage() {
    return (
        <Page name="Line page" gap={96} style={{ borderRadius: 24 }}>
            <PageChrome />
            <ComponentSet name="Line Chart" layout="column" gap={32} padding={24}>
                <Example label="Line Chart">
                    <StaticLineChart type="Default" />
                </Example>
                <Example label="Smooth Line Chart">
                    <StaticLineChart type="Smooth" />
                </Example>
                <Example label="Line Chart With A Trendline">
                    <StaticLineChart type="Trendline" />
                </Example>
            </ComponentSet>
        </Page>
    );
}
