import type { ReactNode } from 'react';
import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type SeriesKey = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';

type DonutSeries = {
    key: SeriesKey;
    value: number;
    color: string;
};

const series: Record<SeriesKey, DonutSeries> = {
    A: { key: 'A', value: 60, color: '--kendo-color-series-a' },
    B: { key: 'B', value: 60, color: '--kendo-color-series-b' },
    C: { key: 'C', value: 60, color: '--kendo-color-series-c' },
    D: { key: 'D', value: 60, color: '--kendo-color-series-d' },
    E: { key: 'E', value: 60, color: '--kendo-color-series-e' },
    F: { key: 'F', value: 60, color: '--kendo-color-series-f' },
};

const seriesOrder: SeriesKey[] = [ 'C', 'D', 'E', 'F', 'A', 'B' ];
const defaultLabelPositions: Record<SeriesKey, { x: number; y: number }> = {
    A: { x: 15, y: 128 },
    B: { x: 64, y: 39 },
    C: { x: 172, y: 39 },
    D: { x: 221, y: 128 },
    E: { x: 172, y: 214 },
    F: { x: 64, y: 214 },
};

function pointAt(cx: number, cy: number, radius: number, angle: number) {
    const radians = (angle * Math.PI) / 180;
    const round = (value: number) => Number(value.toFixed(3));
    return {
        x: round(cx + radius * Math.cos(radians)),
        y: round(cy + radius * Math.sin(radians)),
    };
}

function sectorPath(cx: number, cy: number, outerRadius: number, innerRadius: number, startAngle: number, sweep: number) {
    const endAngle = startAngle + sweep;
    const outerStart = pointAt(cx, cy, outerRadius, startAngle);
    const outerEnd = pointAt(cx, cy, outerRadius, endAngle);
    const innerEnd = pointAt(cx, cy, innerRadius, endAngle);
    const innerStart = pointAt(cx, cy, innerRadius, startAngle);
    const largeArc = sweep > 180 ? 1 : 0;

    return [
        `M ${outerStart.x} ${outerStart.y}`,
        `A ${outerRadius} ${outerRadius} 0 ${largeArc} 1 ${outerEnd.x} ${outerEnd.y}`,
        `L ${innerEnd.x} ${innerEnd.y}`,
        `A ${innerRadius} ${innerRadius} 0 ${largeArc} 0 ${innerStart.x} ${innerStart.y}`,
        'Z',
    ].join(' ');
}

function ringParts(cx: number, cy: number, outerRadius: number, innerRadius: number, initialAngle: number) {
    const total = seriesOrder.reduce((sum, key) => sum + series[key].value, 0);
    let startAngle = initialAngle;

    return seriesOrder.map((key) => {
        const datum = series[key];
        const sweep = (datum.value / total) * 360;
        const path = sectorPath(cx, cy, outerRadius, innerRadius, startAngle, sweep);
        startAngle += sweep;

        return { ...datum, label: defaultLabelPositions[key], path };
    });
}

type DonutRingProps = {
    cx: number;
    cy: number;
    outerRadius: number;
    innerRadius: number;
    startAngle?: number;
    showValues?: boolean;
};

function DonutRing({
    cx,
    cy,
    outerRadius,
    innerRadius,
    startAngle = -90,
    showValues = false,
}: DonutRingProps) {
    const parts = ringParts(cx, cy, outerRadius, innerRadius, startAngle);

    return (
        <g data-figma-name="Series" data-chart-start-angle={startAngle}>
            {parts.map((part) => (
                <path
                    key={part.key}
                    data-chart-series={part.key}
                    data-figma-name={`Series ${part.key}`}
                    data-figma-fill={part.color}
                    d={part.path}
                    fill={`var(${part.color})`}
                />
            ))}
            {showValues && (
                <g data-figma-name="Axis Labels">
                    {parts.map((part) => (
                        <text
                            key={part.key}
                            data-chart-label={part.key}
                            data-figma-name="Label"
                            data-figma-fill={part.key === 'E' ? '--kendo-color-on-app-surface' : '--kendo-color-surface-alt'}
                            x={part.label.x}
                            y={part.label.y}
                            dominantBaseline="middle"
                            textAnchor="start"
                            fill={`var(${part.key === 'E' ? '--kendo-color-on-app-surface' : '--kendo-color-surface-alt'})`}
                            style={{
                                fontFamily: 'var(--kendo-font-family)',
                                fontSize: 'var(--kendo-font-size-sm)',
                                fontWeight: 'var(--kendo-font-weight-normal)',
                            }}
                        >
                            {part.value}
                        </text>
                    ))}
                </g>
            )}
        </g>
    );
}

const axisTextStyle = {
    fontFamily: 'var(--kendo-font-family)',
    fontSize: 'var(--kendo-font-size-sm)',
    fontWeight: 'var(--kendo-font-weight-normal)',
};

type LeaderLabelsProps = {
    width: number;
    height: number;
    cx: number;
    cy: number;
    radius: number;
    topY: number;
    middleY: number;
    bottomY: number;
    layout?: 'aligned' | 'multiple';
};

function LeaderLabels({
    width,
    height,
    cx,
    cy,
    radius,
    topY,
    middleY,
    bottomY,
    layout = 'aligned',
}: LeaderLabelsProps) {
    const alignedLabels = [
        { key: 'B', angle: -120, side: 'left', row: 'top' },
        { key: 'C', angle: -60, side: 'right', row: 'top' },
        { key: 'D', angle: 0, side: 'right', row: 'middle' },
        { key: 'E', angle: 60, side: 'right', row: 'bottom' },
        { key: 'F', angle: 120, side: 'left', row: 'bottom' },
        { key: 'A', angle: 180, side: 'left', row: 'middle' },
    ] as const;
    const multipleSeriesLabels = [
        { key: 'A', angle: -120, side: 'left', row: 'top' },
        { key: 'B', angle: -60, side: 'right', row: 'top' },
        { key: 'C', angle: 0, side: 'right', row: 'middle' },
        { key: 'D', angle: 60, side: 'right', row: 'bottom' },
        { key: 'E', angle: 120, side: 'left', row: 'bottom' },
        { key: 'F', angle: 180, side: 'left', row: 'middle' },
    ] as const;
    const labels = layout === 'multiple' ? multipleSeriesLabels : alignedLabels;
    const rowY = { top: topY, middle: middleY, bottom: bottomY };

    return (
        <svg
            data-figma-name="Leaders and Axis Labels"
            viewBox={`0 0 ${width} ${height}`}
            role="group"
            aria-label="Donut chart data labels"
            style={{
                position: 'absolute',
                left: 0,
                top: 0,
                display: 'block',
                width,
                height,
                overflow: 'visible',
                pointerEvents: 'none',
            }}
        >
            <g data-figma-name="Leaders">
                {labels.map((label) => {
                    const point = pointAt(cx, cy, radius, label.angle);
                    const isLeft = label.side === 'left';
                    const y = rowY[label.row];
                    const multipleSeries = layout === 'multiple';
                    const endpoint = multipleSeries
                        ? label.row === 'middle' ? (isLeft ? 50.5 : width - 48.5) : (isLeft ? 95.5 : width - 93.5)
                        : isLeft ? 29 : width - 29;
                    const elbow = multipleSeries
                        ? isLeft ? 115.5 : width - 115.5
                        : isLeft ? cx - 97 : cx + 97;
                    const elbowY = y;
                    const path = label.row === 'middle'
                        ? `M ${point.x} ${point.y} L ${endpoint} ${y}`
                        : `M ${point.x} ${point.y} L ${elbow} ${elbowY} L ${endpoint} ${y}`;

                    return (
                        <path
                            key={label.key}
                            data-figma-name="Leader"
                            data-figma-stroke="--kendo-color-border-alt"
                            data-figma-stroke-weight="2"
                            d={path}
                            fill="none"
                            stroke="var(--kendo-color-border-alt)"
                            strokeWidth={2}
                        />
                    );
                })}
            </g>
            <g data-figma-name="Axis Labels">
                {labels.map((label) => (
                    <text
                        key={label.key}
                        data-chart-label={label.key}
                        data-figma-name="Label"
                        data-figma-fill="--kendo-color-on-app-surface"
                        x={layout === 'multiple' && label.row !== 'middle'
                            ? label.side === 'left' ? 74 : width - 91
                            : label.side === 'left' ? -1 : width - 15}
                        y={rowY[label.row]}
                        dominantBaseline="middle"
                        textAnchor="start"
                        fill="var(--kendo-color-on-app-surface)"
                        style={axisTextStyle}
                    >
                        {series[label.key].value}
                    </text>
                ))}
            </g>
        </svg>
    );
}

function DonutSlot({ width, height, children }: { width: number; height: number; children: ReactNode }) {
    return (
        <div
            data-figma-name="Donut Slot"
            data-figma-slot="Donut Slot"
            data-figma-sizing="fixed,fixed"
            style={{ position: 'relative', width, height }}
        >
            {children}
        </div>
    );
}

type DonutType = 'Default' | 'Labels Aligned' | 'Multiple Series';

function DonutVariant({
    type,
    width,
    height,
    children,
}: {
    type: DonutType;
    width: number;
    height: number;
    children: ReactNode;
}) {
    return (
        <div
            data-figma-component="Donut Chart"
            data-figma-variant={`Type=${type}`}
            data-figma-name="Donut Chart"
            data-figma-sizing="fixed,fixed"
            style={{ position: 'relative', width, height }}
        >
            {children}
        </div>
    );
}

const description = 'The Donut chart is similar to a Pie chart but with a central hole, allowing for additional data representation or aesthetic design.';

export default function ChartDonutPage() {
    return (
        <Page name="Donut Chart page" gap={96}>
            <PageHeader name="_Base Figma Header" data-figma-instance="_Base Figma Header" gap={64}>
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1 data-figma-name="Title">Donut</h1>
                    <Row
                        name="Documentation"
                        data-figma-color="--kendo-color-secondary"
                        align="center"
                        gap={8}
                        style={{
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
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            aria-hidden="true"
                            style={{ width: 24, height: 24, flex: '0 0 24px' }}
                        />
                        <span data-figma-name="Documentation Label" data-figma-text="Documentation">Documentation</span>
                    </Row>
                    <p data-figma-name="Description">{description}</p>
                </Column>
                <Frame
                    name="Header Artwork Placeholder"
                    data-figma-sizing="fixed,fixed"
                    data-figma-fill="--kendo-color-base"
                    style={{
                        width: 326.5,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
            </PageHeader>

            <ComponentSet name="Donut Chart" layout="row" gap={48}>
                <Example label="Donut Chart" padding={4}>
                    <DonutVariant type="Default" width={254} height={254}>
                        <DonutSlot width={254} height={254}>
                            <Chart
                                data-figma-name="Chart"
                                ariaRoleDescription="Donut chart"
                                style={{ position: 'relative', width: 254, height: 254 }}
                            >
                                <svg
                                    data-figma-name="Series Plot"
                                    viewBox="0 0 254 254"
                                    style={{ display: 'block', width: '100%', height: '100%' }}
                                >
                                    <DonutRing cx={127} cy={127} outerRadius={127} innerRadius={76.2} showValues />
                                </svg>
                            </Chart>
                        </DonutSlot>
                    </DonutVariant>
                </Example>
                <Example label="Labels Aligned" padding={4}>
                    <DonutVariant type="Labels Aligned" width={369} height={298}>
                        <DonutSlot width={369} height={298}>
                            <Chart
                                data-figma-name="Chart"
                                ariaRoleDescription="Donut chart with aligned labels"
                                style={{ position: 'absolute', left: 59, top: 23, width: 254, height: 254 }}
                            >
                                <svg
                                    data-figma-name="Series Plot"
                                    viewBox="0 0 254 254"
                                    style={{ display: 'block', width: '100%', height: '100%' }}
                                >
                                    <DonutRing cx={127} cy={127} outerRadius={127} innerRadius={76.2} />
                                </svg>
                            </Chart>
                            <LeaderLabels
                                width={369}
                                height={298}
                                cx={186}
                                cy={150}
                                radius={127}
                                topY={7}
                                middleY={150}
                                bottomY={291}
                            />
                        </DonutSlot>
                    </DonutVariant>
                </Example>
                <Example label="Donut Chart - Multiple Series" padding={4}>
                    <DonutVariant type="Multiple Series" width={369} height={348}>
                        <DonutSlot width={369} height={348}>
                            <Chart
                                data-figma-name="Chart"
                                ariaRoleDescription="Multiple-series donut chart"
                                style={{ position: 'absolute', left: 12.5, top: 0.5, width: 347, height: 347 }}
                            >
                                <svg
                                    data-figma-name="Series Plot"
                                    viewBox="0 0 347 347"
                                    style={{ display: 'block', width: '100%', height: '100%' }}
                                >
                                    <g data-figma-name="Big Donut">
                                        <DonutRing cx={173.5} cy={173.5} outerRadius={127} innerRadius={79.5} startAngle={-30} />
                                    </g>
                                    <g data-figma-name="Small Donut">
                                        <DonutRing cx={173.5} cy={173.5} outerRadius={77.5} innerRadius={30.5} />
                                    </g>
                                </svg>
                            </Chart>
                            <LeaderLabels
                                width={369}
                                height={348}
                                cx={186}
                                cy={174}
                                radius={127}
                                topY={31}
                                middleY={174}
                                bottomY={315}
                                layout="multiple"
                            />
                        </DonutSlot>
                    </DonutVariant>
                </Example>
            </ComponentSet>
        </Page>
    );
}
