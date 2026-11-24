import type { ReactNode } from 'react';
import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Tooltip } from '../../../src/tooltip';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const series = [
    { name: 'Series A', token: '--kendo-color-series-a' },
    { name: 'Series B', token: '--kendo-color-series-b' },
    { name: 'Series C', token: '--kendo-color-series-c' },
    { name: 'Series D', token: '--kendo-color-series-d' },
    { name: 'Series E', token: '--kendo-color-series-e' },
    { name: 'Series F', token: '--kendo-color-series-f' },
] as const;

const groupedBars = [
    { category: 'Mon', values: [ 11.1, 3.8, 5.6, 2.4, 5, 4.3 ] },
    { category: 'Tue', values: [ 10.2, 7.8, 4, 6.5, 10.1, 2 ] },
    { category: 'Wed', values: [ 17.5, 10.1, 12, 8.8, 15.7, 4.3 ] },
    { category: 'Thu', values: [ 11.2, 12.6, 5.7, 10.1, 9.5, 2.4 ] },
    { category: 'Fri', values: [ 3, 10.4, 8.5, 11.7, 4.8, 8.5 ] },
] as const;

const singleBars = [
    { value: 32.5, x: 108, width: 73.785 },
    { value: 19.5, x: 196.542, width: 72.309 },
    { value: 28.5, x: 283.608, width: 73.785 },
    { value: 12.5, x: 372.149, width: 73.785 },
    { value: 25.5, x: 460.691, width: 72.309 },
] as const;

const majorGridStroke = '--kendo-color-border 35%';
const minorGridStroke = '--kendo-color-border 35%';
const axisValues = [ 35, 30, 25, 20, 15, 10, 5, 0 ] as const;

const defaultErrorBars = [
    { sourceId: '11330:383850', x: 1.299, y: -3 },
    { sourceId: '11330:383851', x: 16.884, y: -14 },
    { sourceId: '11330:383852', x: 32.47, y: 43 },
    { sourceId: '11330:383853', x: 48.056, y: 6 },
    { sourceId: '11330:383854', x: 63.641, y: 12 },
    { sourceId: '11330:383855', x: 79.227, y: 69 },
] as const;

const defaultThursdayBars = [
    { sourceId: '11330:383844', value: 11.2 },
    { sourceId: '11330:383845', value: 12.6 },
    { sourceId: '11330:383846', value: 5.7 },
    { sourceId: '11330:383847', value: 10.1 },
    { sourceId: '11330:383848', value: 9.5 },
    { sourceId: '11330:383849', value: 2.4 },
] as const;

const defaultLegend = [
    [ 'A', 'Normal', 1, 333 ],
    [ 'E', 'Normal', 127, 333 ],
    [ 'D', 'Disabled', 253, 333 ],
    [ 'A', 'Normal', 379, 333 ],
    [ 'B', 'Normal', 505, 333 ],
    [ 'C', 'Normal', 1, 362 ],
] as const;

function gridLine(
    key: string,
    axis: 'Category' | 'Value',
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    stroke: string,
    name: string,
) {
    return (
        <line
            key={key}
            data-figma-instance="Axis"
            data-figma-instance-variant={`Type=${axis}`}
            data-figma-swap="Instance"
            data-figma-name={name}
            data-figma-stroke={stroke}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--kendo-color-border)"
            strokeOpacity={0.35}
            strokeWidth={1}
        />
    );
}

function axisLabel(
    key: string,
    text: string,
    x: number,
    y: number,
    anchor: 'start' | 'middle' | 'end' = 'start',
) {
    return (
        <g
            key={key}
            data-figma-instance="Axis Label"
            data-figma-swap="Instance"
        >
            <text
                data-figma-name="Label"
                data-figma-color="--kendo-color-on-app-surface"
                x={x}
                y={y}
                textAnchor={anchor}
                fontFamily="Inter"
                fontSize={14}
                fontWeight={400}
                fill="var(--kendo-color-on-app-surface)"
            >
                {text}
            </text>
        </g>
    );
}

function barLayers(
    key: string,
    token: string,
    x: number,
    y: number,
    width: number,
    height: number,
    hover: boolean,
    value?: number,
    instanceName = '_Base Bar Chart',
    instanceVariant?: string,
    sourceId?: string,
) {
    const shapes = (
        <>
            <rect
                data-figma-name="Bar"
                data-figma-fill={token}
                data-chart-value={value}
                x={x}
                y={y}
                width={width}
                height={height}
                fill={`var(${token})`}
            />
            <rect
                data-figma-name="Hover Overlay"
                data-figma-fill="--kendo-color-app-surface 35%"
                data-figma-hidden={hover ? undefined : ''}
                aria-hidden="true"
                x={x}
                y={y}
                width={width}
                height={height}
                fill="var(--kendo-color-app-surface)"
                fillOpacity={0.35}
                style={hover ? undefined : { visibility: 'hidden' }}
            />
        </>
    );

    return (
        <g
            key={key}
            data-figma-name={instanceName === 'Bar' ? 'Bar' : undefined}
            data-figma-instance={instanceName}
            data-figma-instance-variant={instanceVariant}
            data-chart-source-node-id={sourceId}
            data-figma-swap="Instance"
        >
            {instanceName === 'Bar'
                ? (
                    <g
                        data-figma-name="_Base Bar Chart"
                        data-figma-instance="_Base Bar Chart"
                        data-figma-swap="Instance"
                    >
                        {shapes}
                    </g>
                )
                : shapes}
        </g>
    );
}

function errorBar(sourceId: string, x: number, y: number) {
    return (
        <g
            key={sourceId}
            data-figma-name="Error Bar"
            data-figma-instance="Error Bar"
            data-figma-instance-variant="State=Normal"
            data-figma-swap="Instance"
            data-chart-source-node-id={sourceId}
            opacity={0.5}
        >
            <rect
                data-figma-name="Horizontal"
                data-figma-fill="--kendo-color-on-app-surface"
                x={x}
                y={y}
                width={10.39}
                height={2}
                fill="var(--kendo-color-on-app-surface)"
            />
            <rect
                data-figma-name="Vertical"
                data-figma-fill="--kendo-color-on-app-surface"
                x={x + 4.195}
                y={y + 2}
                width={2}
                height={22}
                fill="var(--kendo-color-on-app-surface)"
            />
            <rect
                data-figma-name="Horizontal"
                data-figma-fill="--kendo-color-on-app-surface"
                x={x}
                y={y + 24}
                width={10.39}
                height={2}
                fill="var(--kendo-color-on-app-surface)"
            />
        </g>
    );
}

function legendItem(
    key: string,
    token: string,
    state: 'Normal' | 'Disabled',
    x: number,
    y: number,
) {
    return (
        <g
            key={key}
            data-figma-instance="Chart Legend Label"
            data-figma-instance-variant={`State=${state}`}
            data-figma-swap="Instance"
            opacity={state === 'Disabled' ? 0.5 : undefined}
        >
            <rect
                data-figma-name="Color Marker"
                data-figma-fill={token}
                x={x}
                y={y + 5.5}
                width={15}
                height={3}
                fill={`var(${token})`}
            />
            <rect
                data-figma-name="Square Color Marker"
                data-figma-fill="--kendo-color-series-f"
                data-figma-hidden=""
                aria-hidden="true"
                x={x}
                y={y}
                width={15}
                height={15}
                fill="var(--kendo-color-series-f)"
                style={{ visibility: 'hidden' }}
            />
            <text
                data-figma-name="Legend Label"
                data-figma-color="--kendo-color-on-app-surface"
                x={x + 23}
                y={y + 11}
                fontFamily="Inter"
                fontSize={14}
                fontWeight={400}
                fill="var(--kendo-color-on-app-surface)"
            >
                Legend Label
            </text>
        </g>
    );
}

function TooltipHiddenLayers() {
    const callouts = [
        [ 'Top Callout', 17, -6 ],
        [ 'Bottom Callout', 29, 38 ],
        [ 'Left Callout', -6, 22 ],
        [ 'Right Callout', 51, 10 ],
    ] as const;

    return (
        <>
            <span
                className="k-tooltip-button"
                data-figma-name="Close Button"
                data-figma-hidden=""
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    left: 21,
                    top: 0,
                    width: 24,
                    height: 24,
                    visibility: 'hidden',
                }}
            >
                <Icon icon="x" />
            </span>
            {callouts.map(([ name, left, top ]) => (
                <svg
                    key={name}
                    data-figma-name={name}
                    data-figma-hidden=""
                    aria-hidden="true"
                    viewBox="0 0 12 6"
                    style={{
                        position: 'absolute',
                        left,
                        top,
                        width: 12,
                        height: 6,
                        visibility: 'hidden',
                        pointerEvents: 'none',
                    }}
                >
                    <path
                        d="M0 6 6 0 12 6Z"
                        fill="var(--kendo-color-on-app-surface)"
                        data-figma-fill="--kendo-color-on-app-surface"
                    />
                </svg>
            ))}
        </>
    );
}

function chartTooltip(token: string, left: number, top: number) {
    return (
        <Tooltip
            className="k-chart-tooltip"
            data-figma-instance="_Base Tooltip"
            data-figma-instance-variant="Closable=false, Callout=false, Callout Position=NA"
            data-figma-swap="Instance"
            data-figma-fill={token}
            closable={false}
            title={
                <span
                    data-figma-name="Tooltip Title"
                    data-figma-hidden=""
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        visibility: 'hidden',
                    }}
                >
                    Tooltip Title
                </span>
            }
            content={
                <>
                    <span data-figma-name="17.5">17.5</span>
                    <TooltipHiddenLayers />
                </>
            }
            style={{
                position: 'absolute',
                left,
                top,
                backgroundColor: `var(${token})`,
                color: 'var(--kendo-color-app-surface)',
                pointerEvents: 'none',
            }}
        />
    );
}

function chartFrame(
    variant: 'Default' | 'Patterns' | 'Trendline',
    width: number,
    height: number,
    svg: ReactNode,
    tooltip?: ReactNode,
) {
    return (
        <Chart
            data-figma-component="Bar Chart"
            data-figma-name={`Type=${variant}`}
            data-figma-variant={`Type=${variant}`}
            ariaRoleDescription={`Bar chart ${variant.toLowerCase()} example`}
            style={{ position: 'relative', width, height }}
        >
            {svg}
            {tooltip && (
                <div
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        pointerEvents: 'none',
                    }}
                >
                    {tooltip}
                </div>
            )}
        </Chart>
    );
}

function defaultChartSvg() {
    const majorY = [ 8.5, 49.643, 90.786, 131.929, 173.071, 214.214, 255.357, 296.5 ];
    const minorY = [ 29.5, 70.5, 111.5, 152.5, 193.5, 234.5, 275.5 ];
    const verticalX = [ 44.5, 106.8, 169.1, 231.4, 293.7, 356, 418.3, 480.6, 542.9, 605.2, 667.5 ];
    const groupStarts = [ 45.653, 169.039, 292.426, 415.812, 539.199 ];
    const categoryCenters = [ 79.5, 214, 349, 484.5, 613.5 ];
    const seriesGap = 15.5856;

    return (
        <svg
            data-figma-name="Chart Area"
            viewBox="0 0 647 379"
            width="647"
            height="379"
            role="img"
            aria-labelledby="bar-chart-default-title bar-chart-default-description"
            style={{ display: 'block', width: '100%', height: '100%' }}
        >
            <title id="bar-chart-default-title">Bar chart by weekday</title>
            <desc id="bar-chart-default-description">Six colored series of values for Monday through Friday, with a highlighted value of 17.5.</desc>
            <g>
                {majorY.map((y, index) => gridLine(`major-y-${index}`, 'Category', 44, y, 667, y, majorGridStroke, 'Axis X'))}
                {minorY.map((y, index) => gridLine(`minor-y-${index}`, 'Category', 44, y, 666, y, minorGridStroke, 'Axis X'))}
                {verticalX.map((x, index) => gridLine(`value-x-${index}`, 'Value', x, 27, x, 316, majorGridStroke, 'Axis Y'))}
            </g>
            <g>
                {groupedBars.flatMap(({ values }, categoryIndex) => categoryIndex === 3 ? [] : values.map((value, seriesIndex) => {
                    const height = value * 8.2;
                    const groupStart = groupStarts[categoryIndex];
                    const chartSeries = series[seriesIndex];
                    if (groupStart === undefined || !chartSeries) {
                        throw new Error(`Missing chart geometry for category ${categoryIndex}, series ${seriesIndex}`);
                    }
                    const x = groupStart + seriesGap * seriesIndex;
                    const y = 295.5 - height;
                    return barLayers(
                        `group-${categoryIndex}-${seriesIndex}`,
                        chartSeries.token,
                        x,
                        y,
                        12.988,
                        height,
                        categoryIndex === 2 && seriesIndex === 0,
                        value,
                    );
                }))}
            </g>
            <g
                data-figma-name="Category 4"
                transform="translate(415.812 192.5)"
            >
                {defaultThursdayBars.map(({ sourceId, value }, seriesIndex) => {
                    const height = value * 8.2;
                    const chartSeries = series[seriesIndex];
                    if (!chartSeries) {
                        throw new Error(`Missing chart series ${seriesIndex}`);
                    }
                    return barLayers(
                        `thursday-${seriesIndex}`,
                        chartSeries.token,
                        seriesGap * seriesIndex,
                        295.5 - height - 192.5,
                        12.988,
                        height,
                        false,
                        value,
                        'Bar',
                        `Series Color=${chartSeries.name}, State=Normal`,
                        sourceId,
                    );
                })}
                {defaultErrorBars.map(({ sourceId, x, y }) => errorBar(sourceId, x, y))}
            </g>
            <g>
                {axisValues.map((value, index) =>
                    axisLabel(`value-${value}`, String(value), 28, 11 + index * 41.143, 'middle'))}
                {groupedBars.map(({ category }, index) => {
                    const center = categoryCenters[index];
                    if (center === undefined) {
                        throw new Error(`Missing category label position for ${category}`);
                    }
                    return axisLabel(`category-${category}`, category, center, 314, 'middle');
                })}
            </g>
            <g>
                {defaultLegend.map(([ id, state, x, y ], index) => {
                    const marker = series.find(({ name }) => name === `Series ${id}`);
                    if (!marker) {
                        throw new Error(`Missing chart series ${id}`);
                    }
                    return legendItem(`legend-${index}`, marker.token, state, x, y);
                })}
            </g>
        </svg>
    );
}

function singleSeriesSvg(kind: 'Patterns' | 'Trendline') {
    const pattern = kind === 'Patterns';
    const majorY = pattern
        ? [ 9.5, 49.5, 89.5, 129.5, 169.5, 209.5, 249.5, 289.5 ]
        : [ 9.5, 49.5, 89.5, 129.5, 169.5, 209.5, 249.5, 289.5 ];
    const minorY = pattern
        ? [ 29.5, 69.5, 109.5, 149.5, 189.5, 229.5, 269.5 ]
        : [ 29.5, 69.5, 109.5, 149.5, 189.5, 229.5, 269.5 ];
    const boundaryX = pattern ? [ 42, 666 ] : [ 46.3, 666.3 ];
    const plotLeft = pattern ? 42 : 46.3;
    const plotRight = pattern ? 665 : 665.3;
    const width = 647;
    const height = pattern ? 322 : 297;
    const baseY = 289;
    const legend = [
        [ 'A', 0 ],
        [ 'E', 132 ],
        [ 'D', 264 ],
        [ 'A', 396 ],
        [ 'B', 528 ],
    ] as const;

    return (
        <svg
            data-figma-name="Chart Area"
            viewBox={`0 0 ${width} ${height}`}
            width={width}
            height={height}
            role="img"
            aria-labelledby={`bar-chart-${kind.toLowerCase()}-title bar-chart-${kind.toLowerCase()}-description`}
            style={{ display: 'block', width: '100%', height: '100%' }}
        >
            <title id={`bar-chart-${kind.toLowerCase()}-title`}>
                {kind === 'Patterns' ? 'Bar chart with tooltip and legend' : 'Bar chart with a trendline'}
            </title>
            <desc id={`bar-chart-${kind.toLowerCase()}-description`}>
                Five data values are shown on a scale from zero to thirty-five.
            </desc>
            <g>
                {majorY.map((y, index) => gridLine(`major-y-${index}`, 'Category', plotLeft, y, plotRight, y, majorGridStroke, 'Axis X'))}
                {minorY.map((y, index) => gridLine(`minor-y-${index}`, 'Category', plotLeft, y, plotRight, y, minorGridStroke, 'Axis X'))}
                {boundaryX.map((x, index) => gridLine(`value-x-${index}`, 'Value', x, 9, x, 289, majorGridStroke, 'Axis Y'))}
            </g>
            <g>
                {singleBars.map(({ value, x, width: barWidth }, index) => {
                    const height = value * 8;
                    const chartSeries = series[index];
                    if (!chartSeries) {
                        throw new Error(`Missing chart series ${index}`);
                    }
                    return barLayers(
                        `single-${index}`,
                        chartSeries.token,
                        x,
                        baseY - height,
                        barWidth,
                        height,
                        pattern && index === 2,
                        value,
                    );
                })}
            </g>
            {!pattern && (
                <line
                    data-figma-name="Trendline"
                    data-figma-stroke="--kendo-color-series-a"
                    x1={148.417}
                    y1={59}
                    x2={511.442}
                    y2={59}
                    transform="rotate(13.704 329.93 59)"
                    stroke="var(--kendo-color-series-a)"
                    strokeWidth={1}
                    strokeDasharray="4 4"
                />
            )}
            <g>
                {axisValues.map((value, index) =>
                    axisLabel(
                        `value-${value}`,
                        String(value),
                        38,
                        14 + index * 40,
                        'end',
                    ))}
            </g>
            {pattern && (
                <g>
                    {legend.map(([ id, x ], index) => {
                        const marker = series.find(({ name }) => name === `Series ${id}`);
                        if (!marker) {
                            throw new Error(`Missing chart series ${id}`);
                        }
                        return legendItem(`legend-${index}`, marker.token, 'Normal', x, 306);
                    })}
                </g>
            )}
        </svg>
    );
}

function PublicBar({ name, token, state }: {
    name: string;
    token: string;
    state: 'Normal' | 'Hover';
}) {
    const variant = `Series Color=${name}, State=${state}`;

    return (
        <div
            data-figma-component="Bar"
            data-figma-name={variant}
            data-figma-variant={variant}
            style={{ width: 10, height: 60 }}
        >
            <div
                data-figma-instance="_Base Bar Chart"
                data-figma-swap="Instance"
                style={{ position: 'relative', width: 10, height: 60 }}
            >
                <div
                    data-figma-name="Bar"
                    data-figma-fill={token}
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: `var(${token})`,
                    }}
                />
                <div
                    data-figma-name="Hover Overlay"
                    data-figma-fill="--kendo-color-app-surface 35%"
                    data-figma-hidden={state === 'Hover' ? undefined : ''}
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        backgroundColor: 'var(--kendo-color-app-surface)',
                        opacity: 0.35,
                        visibility: state === 'Hover' ? 'visible' : 'hidden',
                    }}
                />
            </div>
        </div>
    );
}

const barVariants = series.flatMap(({ name, token }) =>
    ([ 'Normal', 'Hover' ] as const).map(state => ({ key: `${name}-${state}`, name, token, state })));

const chartVariants = [
    {
        type: 'Default',
        chart: chartFrame('Default', 647, 379, defaultChartSvg(), chartTooltip('--kendo-color-series-a', 276.5, 115)),
    },
    {
        type: 'Patterns',
        chart: chartFrame('Patterns', 647, 322, singleSeriesSvg('Patterns'), chartTooltip('--kendo-color-series-c', 337, 54)),
    },
    {
        type: 'Trendline',
        chart: chartFrame('Trendline', 647, 297, singleSeriesSvg('Trendline')),
    },
] as const;

function BaseBarChart() {
    return (
        <div
            data-figma-component="_Base Bar Chart"
            data-figma-name="_Base Bar Chart"
            aria-hidden="true"
            style={{ position: 'relative', width: 10, height: 77 }}
        >
            <div
                data-figma-name="Bar"
                data-figma-fill="--kendo-color-series-a"
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'var(--kendo-color-series-a)',
                }}
            />
            <div
                data-figma-name="Hover Overlay"
                data-figma-fill="--kendo-color-app-surface 35%"
                data-figma-hidden=""
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'var(--kendo-color-app-surface)',
                    opacity: 0.35,
                    visibility: 'hidden',
                }}
            />
        </div>
    );
}

export default function ChartBarFigmaPage() {
    return (
        <Page name="Bar page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Column name="Header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                        <h1 data-figma-name="Title">Bar</h1>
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
                            The Bar chart represents data with rectangular bars, where the length of each bar is proportional to the value it represents.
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

            <Column name="Chart components" gap={48}>
                <ComponentSet name="Bar" layout="column" gap={24} padding={24}>
                    <LayoutGrid name="Bar variants" columns={6} gap={32} align="start">
                        {barVariants.map(({ key, name, token, state }) => (
                            <Example key={key} label={`${name} / ${state}`}>
                                <PublicBar name={name} token={token} state={state} />
                            </Example>
                        ))}
                    </LayoutGrid>
                </ComponentSet>

                <ComponentSet name="Bar Chart" layout="column" gap={32} padding={24}>
                    {chartVariants.map(({ type, chart }) => (
                        <Example key={type} label={type}>
                            {chart}
                        </Example>
                    ))}
                </ComponentSet>

                <Column name="Base components" gap={24}>
                    <Example label="_Base Bar Chart">
                        <BaseBarChart />
                    </Example>
                </Column>
            </Column>
        </Page>
    );
}
