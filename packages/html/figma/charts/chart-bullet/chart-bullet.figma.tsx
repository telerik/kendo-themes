import type { CSSProperties } from 'react';
import Chart from '../../../src/chart/chart.spec';
import Icon from '../../../src/icon/icon.spec';
import Popup from '../../../src/popup/popup.spec';
import Tooltip from '../../../src/tooltip/tooltip.spec';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';
import './chart-bullet.css';

const componentName = 'Bullet';
const description = 'The Bullet chart is used to compare a single measure against a goal, displaying progress and context in a compact format.';
const descriptionIdentity = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';

type BulletVariant = {
    series: 'Single' | 'Multiple Series';
    state: 'Normal' | 'Hover';
    width: number;
    height: number;
    chartArea: {
        x: number;
        y: number;
        width: number;
        height: number;
        axis: {
            name?: string;
            x: number;
            y: number;
            width: number;
            height: number;
            lineX: number;
            lineY: number;
            lineWidth: number;
            ticks: {
                name: string;
                x: number;
                y: number;
                tickXs: number[];
            };
        };
    };
    axisLabels: {
        name: string;
        x: number;
        y: number;
        width: number;
        height: number;
    };
    chart: { x: number; y: number; width: number; height: number };
    ranges: { x: number; width: number; fill?: string; opacity?: number }[];
    axis: { labelXs: number[]; labelWidths: number[]; labelY: number };
    bar: { x: number; y: number; width: number; fill: string };
    target: {
        x: number;
        y: number;
        label: string;
        labelX: number;
        labelY: number;
        labelWidth: number;
        color: string;
        labelColor: string;
    };
    hiddenHoverOverlay?: boolean;
    tooltip?: boolean;
    cursor?: { x: number; y: number; width: number; height: number };
};

const variants: BulletVariant[] = [
    {
        series: 'Single',
        state: 'Normal',
        width: 494,
        height: 98.5,
        chartArea: {
            x: 9.25,
            y: 75.5,
            width: 479,
            height: 7,
            axis: {
                name: 'CategoryAxis',
                x: 0,
                y: 1,
                width: 479,
                height: 6,
                lineX: 0,
                lineY: -0.5,
                lineWidth: 476,
                ticks: { name: 'majorTicks', x: -0.5, y: 0, tickXs: [ 0, 119, 238, 357, 476 ] },
            },
        },
        axisLabels: {
            name: 'Category',
            x: 0,
            y: 84.5,
            width: 494,
            height: 14,
        },
        chart: { x: 8.75, y: 25.5, width: 357, height: 50 },
        ranges: [
            { x: 0, width: 120, opacity: 0.2 },
            { x: 120, width: 119, opacity: 0.1 },
            { x: 239, width: 118, opacity: 0.05 },
        ],
        axis: {
            labelXs: [ 0, 119, 238, 357, 476 ],
            labelWidths: [ 18, 18, 18, 18, 18 ],
            labelY: 0,
        },
        bar: { x: 0.5, y: 10, width: 334, fill: '--kendo-color-series-a' },
        target: {
            x: 292,
            y: 0,
            label: 'MIN',
            labelX: 289.75,
            labelY: 0,
            labelWidth: 27,
            color: '#424242',
            labelColor: '--kendo-color-on-app-surface',
        },
        hiddenHoverOverlay: true,
    },
    {
        series: 'Single',
        state: 'Hover',
        width: 485,
        height: 108,
        chartArea: {
            x: 3.5,
            y: 84,
            width: 477,
            height: 7,
            axis: {
                name: 'Category Axis',
                x: 0.5,
                y: 1.5,
                width: 476,
                height: 5,
                lineX: 0,
                lineY: 0,
                lineWidth: 476,
                ticks: { name: 'majorTicks', x: -0.5, y: 0.5, tickXs: [ 0, 119, 238, 357, 476 ] },
            },
        },
        axisLabels: {
            name: 'Axis Labels',
            x: 0,
            y: 94,
            width: 485,
            height: 14,
        },
        chart: { x: 3.5, y: 35, width: 358, height: 50 },
        ranges: [
            { x: 0, width: 120.5, opacity: 0.2 },
            { x: 120, width: 118.5, opacity: 0.1 },
            { x: 238, width: 119.5, opacity: 0.05 },
        ],
        axis: {
            labelXs: [ 0, 116.745, 233.491, 350.236, 466.981 ],
            labelWidths: [ 18.019, 18.019, 18.019, 18.019, 18.019 ],
            labelY: 0,
        },
        bar: { x: 0.5, y: 9.5, width: 164, fill: '--kendo-color-series-a' },
        target: {
            x: 292.5,
            y: -0.5,
            label: 'MAX',
            labelX: 280.5,
            labelY: 9.5,
            labelWidth: 31,
            color: '--kendo-color-success',
            labelColor: '--kendo-color-success',
        },
        tooltip: true,
        cursor: { x: 130, y: 46, width: 35, height: 35 },
    },
    {
        series: 'Multiple Series',
        state: 'Hover',
        width: 485,
        height: 98.5,
        chartArea: {
            x: 4,
            y: 76.5,
            width: 481,
            height: 5,
            axis: {
                x: 0,
                y: 0,
                width: 476,
                height: 0,
                lineX: 0.5,
                lineY: -0.5,
                lineWidth: 476,
                ticks: { name: 'majorTicks', x: 0, y: 0, tickXs: [ 0, 119, 238, 357, 476 ] },
            },
        },
        axisLabels: {
            name: 'Axis Labels',
            x: 0,
            y: 84.5,
            width: 485,
            height: 14,
        },
        chart: { x: 4, y: 25.5, width: 357.5, height: 50 },
        ranges: [
            { x: 0, width: 120.5, fill: '--kendo-color-series-b', opacity: 0.35 },
            { x: 120, width: 118.5, fill: '--kendo-color-series-c', opacity: 0.35 },
            { x: 238, width: 119.5, fill: '--kendo-color-series-d', opacity: 0.35 },
        ],
        axis: {
            labelXs: [ 0, 116.741, 233.481, 350.222, 466.963 ],
            labelWidths: [ 18.037, 18.037, 18.037, 18.037, 18.037 ],
            labelY: 0,
        },
        bar: { x: 0, y: 10, width: 164.5, fill: '--kendo-color-series-a' },
        target: {
            x: 292.5,
            y: 0,
            label: 'MAX',
            labelX: 281,
            labelY: 0,
            labelWidth: 31,
            color: '--kendo-color-on-app-surface',
            labelColor: '--kendo-color-on-app-surface',
        },
    },
];

const calloutParts = [
    'top',
    'bottom',
    'left',
    'right',
] as const;

function positioned(x: number, y: number, width: number, height: number): CSSProperties {
    return { position: 'absolute', left: x, top: y, width, height };
}

function AxisLine({ name, width, color }: { name: string; width: number; color: string }) {
    return (
        <svg
            data-figma-name={name}
            style={{ position: 'absolute', left: 0, top: 0.5, width, height: 1, overflow: 'visible' }}
            viewBox={`0 0 ${width} 1`}
            aria-hidden="true"
        >
            <line
                x1={0}
                y1={0.5}
                x2={width}
                y2={0.5}
                stroke={`var(${color})`}
                strokeOpacity={0.35}
                strokeWidth={1}
            />
        </svg>
    );
}

function BulletChartArea({ variant }: { variant: BulletVariant }) {
    const { chartArea } = variant;
    const { axis } = chartArea;
    const axisMarkup = (
        <>
            {axis.lineWidth > 0 && (
                <div data-figma-name="Axis" style={positioned(axis.lineX, axis.lineY, axis.lineWidth, 0)}>
                    <AxisLine name="Axis X" width={axis.lineWidth} color="--kendo-color-border" />
                </div>
            )}
            <div data-figma-name={axis.ticks.name} style={positioned(axis.ticks.x, axis.ticks.y, 476, 5)}>
                {axis.ticks.tickXs.map((x, index) => (
                    <div key={`tick-${index}`} data-figma-name="Axis" style={positioned(x, 0, 0, 5)}>
                        <svg
                            data-figma-name="Axis Y"
                            style={{ position: 'absolute', left: -0.5, top: 0, width: 1, height: 5, overflow: 'visible' }}
                            viewBox="0 0 1 5"
                            aria-hidden="true"
                        >
                            <line
                                x1={0.5}
                                y1={0}
                                x2={0.5}
                                y2={5}
                                stroke="var(--kendo-color-border)"
                                strokeOpacity={0.35}
                                strokeWidth={1}
                            />
                        </svg>
                    </div>
                ))}
            </div>
        </>
    );

    return (
        <div data-figma-name="Chart Area" style={positioned(chartArea.x, chartArea.y, chartArea.width, chartArea.height)}>
            {axis.name ? (
                <div data-figma-name={axis.name} style={positioned(axis.x, axis.y, axis.width, axis.height)}>
                    {axisMarkup}
                </div>
            ) : axisMarkup}
        </div>
    );
}

function BulletAxisLabels({ variant }: { variant: BulletVariant }) {
    const { axisLabels, axis } = variant;
    return (
        <div
            data-figma-name={axisLabels.name}
            style={positioned(axisLabels.x, axisLabels.y, axisLabels.width, axisLabels.height)}
        >
            {[ '0', '5', '10', '15', '20' ].map((label, index) => (
                <div
                    key={label}
                    data-figma-name="Axis Label"
                    style={positioned(axis.labelXs[index], 0, axis.labelWidths[index], 14)}
                >
                    <div
                        data-figma-name="Label"
                        data-figma-color="--kendo-color-on-app-surface"
                        style={{
                            position: 'absolute',
                            inset: 0,
                            display: 'flex',
                            justifyContent: 'center',
                            color: 'var(--kendo-color-on-app-surface)',
                            fontFamily: 'Inter, sans-serif',
                            fontSize: 14,
                            fontWeight: 400,
                            lineHeight: '14px',
                            textAlign: 'center',
                        }}
                    >
                        {label}
                    </div>
                </div>
            ))}
        </div>
    );
}

function BulletBar({ variant }: { variant: BulletVariant }) {
    const { bar } = variant;
    return (
        <div data-figma-name="Bar" style={positioned(bar.x, bar.y, bar.width, 30)}>
            <div data-figma-name="_Base Bar Chart" style={{ position: 'relative', width: '100%', height: '100%' }}>
                <div
                    data-figma-name="Bar"
                    data-figma-fill={bar.fill}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: `var(${bar.fill})`,
                    }}
                />
                {variant.hiddenHoverOverlay ? (
                    <div
                        data-figma-name="Hover Overlay"
                        data-figma-hidden=""
                        aria-hidden="true"
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: '#ffffff',
                            opacity: 0.35,
                            visibility: 'hidden',
                        }}
                    />
                ) : variant.state === 'Hover' ? (
                    <div
                        data-figma-name="Hover Overlay"
                        data-figma-fill="--kendo-color-surface-alt"
                        style={{
                            position: 'absolute',
                            inset: 0,
                            backgroundColor: 'var(--kendo-color-surface-alt)',
                            opacity: 0.35,
                        }}
                    />
                ) : null}
            </div>
        </div>
    );
}

function BulletChart({ variant }: { variant: BulletVariant }) {
    const { chart } = variant;
    const rangeWidth = Math.max(...variant.ranges.map(({ x, width }) => x + width));
    const targetColor = variant.target.color.startsWith('--')
        ? `var(${variant.target.color})`
        : variant.target.color;

    return (
        <div data-figma-name="Chart" style={positioned(chart.x, chart.y, chart.width, chart.height)}>
            <div data-figma-name="Range" style={positioned(0, 0, rangeWidth, 50)}>
                {variant.ranges.map((range, index) => (
                    <div
                        key={`range-${index}`}
                        data-figma-name="Range"
                        data-figma-fill={range.fill}
                        style={{
                            ...positioned(range.x, 0, range.width, 50),
                            backgroundColor: range.fill ? `var(${range.fill})` : '#000000',
                            opacity: range.opacity ?? 1,
                        }}
                    />
                ))}
            </div>
            <BulletBar variant={variant} />
            <svg
                data-figma-name="Target"
                data-figma-stroke={variant.target.color.startsWith('--') ? variant.target.color : undefined}
                style={positioned(variant.target.x - 1, variant.target.y, 2, 50)}
                viewBox="0 0 2 50"
                aria-hidden="true"
            >
                <line x1={1} y1={0} x2={1} y2={50} stroke={targetColor} strokeWidth={2} />
            </svg>
        </div>
    );
}

function BulletTargetLabel({ variant }: { variant: BulletVariant }) {
    return (
        <div
            data-figma-name={variant.target.label}
            data-figma-color={variant.target.labelColor}
            style={{
                ...positioned(variant.target.labelX, variant.target.labelY, variant.target.labelWidth, 14),
                display: 'flex',
                justifyContent: 'center',
                color: `var(${variant.target.labelColor})`,
                fontFamily: 'Roboto, sans-serif',
                fontSize: 14,
                fontWeight: 400,
                lineHeight: '14px',
                textAlign: 'center',
            }}
        >
            {variant.target.label}
        </div>
    );
}

function BulletCalloutSource({ direction }: { direction: (typeof calloutParts)[number] }) {
    return (
        <Tooltip
            id={`bullet-hidden-callout-${direction}`}
            data-figma-hidden=""
            aria-hidden="true"
            data-figma-unwrap=""
            callout={direction}
            style={{
                ...positioned(0, 2, 83, 52),
                visibility: 'hidden',
                pointerEvents: 'none',
            }}
        />
    );
}

function BulletTooltip() {
    return (
        <div data-figma-name="Tooltip" style={positioned(184.5, 3.5, 83, 52)}>
            <Popup
                data-figma-name="_Base Tooltip"
                containerClassName="k-chart-tooltip-wrapper"
                offset={{ top: -2, left: 0 }}
            >
                <div
                    data-figma-name="Tooltip"
                    data-figma-fill="--kendo-color-series-a"
                    data-figma-color="--kendo-color-surface-alt"
                    style={{
                        backgroundColor: 'var(--kendo-color-series-a)',
                        borderColor: 'var(--kendo-color-series-a)',
                        opacity: 1,
                        borderWidth: '1px',
                    }}
                    className="k-chart-tooltip"
                >
                    <div data-figma-name="Content" style={{ position: 'relative' }}>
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
                            }}
                        >
                            Tooltip Title
                        </span>
                        <span data-figma-name="Content" style={{ whiteSpace: 'pre-line' }}>
                            {'Max: 12.5\nAve: 7'}
                        </span>
                    </div>
                    <div
                        data-figma-name="Close Button"
                        data-figma-hidden=""
                        aria-hidden="true"
                        className="k-tooltip-button"
                        style={{
                            ...positioned(68, 8, 16, 16),
                            visibility: 'hidden',
                        }}
                    >
                        <Icon icon="x" data-figma-name="x" style={{ width: 16, height: 16 }} />
                    </div>
                </div>
                {calloutParts.map((direction) => (
                    <BulletCalloutSource key={direction} direction={direction} />
                ))}
            </Popup>
        </div>
    );
}

function BulletCursor({ variant }: { variant: BulletVariant }) {
    if (!variant.cursor) {
        return null;
    }

    const { x, y, width, height } = variant.cursor;
    return (
        <div data-figma-name="Cursor" aria-hidden="true" style={positioned(x, y, width, height)}>
            <div data-figma-name="Pointer" style={positioned(13, 10.814, 8.165, 14.376)}>
                <svg
                    data-figma-name="Union"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        width: '100%',
                        height: '100%',
                        overflow: 'visible',
                    }}
                    viewBox="0 0 8.165 14.376"
                    aria-hidden="true"
                >
                    <path
                        data-figma-name="Pointer Shape"
                        d="M0 0v10.6l2.5-2.5 2.7 6.1 1.7-.7-2.7-6.1h3.9z"
                        fill="#000000"
                        stroke="#ffffff"
                        strokeWidth={2}
                        paintOrder="stroke fill"
                        strokeLinejoin="miter"
                    />
                </svg>
            </div>
        </div>
    );
}

function BulletSlot({ variant }: { variant: BulletVariant }) {
    return (
        <div
            data-figma-name="Bullet Slot"
            style={{
                position: 'relative',
                width: '100%',
                height: '100%',
                overflow: 'hidden',
            }}
        >
            <BulletChartArea variant={variant} />
            <BulletAxisLabels variant={variant} />
            <BulletChart variant={variant} />
            <BulletTargetLabel variant={variant} />
            {variant.tooltip && <BulletTooltip />}
            <BulletCursor variant={variant} />
        </div>
    );
}

function BulletChartVariant({ variant }: { variant: BulletVariant }) {
    return (
        <Chart
            data-figma-name="Bullet"
            data-figma-component={componentName}
            data-figma-variant={`Series=${variant.series}, State=${variant.state}`}
            aria-label={`Bullet chart, ${variant.series} series, ${variant.state.toLowerCase()}`}
            ariaRoleDescription="Bullet chart"
            style={{ position: 'relative', width: variant.width, height: variant.height }}
        >
            <BulletSlot variant={variant} />
        </Chart>
    );
}

export default function ChartBulletFigmaPage() {
    return (
        <Page name="Bullet page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Column
                        name="Header text"
                        gap={24}
                        style={{ width: '100%', fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Bullet</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                color: 'var(--kendo-color-secondary)',
                                fontSize: 20,
                                lineHeight: '28px',
                                textTransform: 'uppercase',
                                textDecoration: 'underline',
                            }}
                        >
                            <Icon
                                icon="hyperlink-open"
                                variant="outline"
                                data-figma-name="Icon"
                                data-figma-instance="hyperlink-open"
                                data-figma-instance-variant="Style=Outline"
                                data-figma-swap="Instance"
                                style={{ width: 24, height: 24 }}
                            />
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </a>
                        <p data-figma-name={descriptionIdentity}>{description}</p>
                    </Column>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="Bullet" layout="column" gap={32} padding={24}>
                {variants.map((variant) => (
                    <Example
                        key={`${variant.series}-${variant.state}`}
                        label={`${variant.series} / ${variant.state}`}
                    >
                        <BulletChartVariant variant={variant} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
