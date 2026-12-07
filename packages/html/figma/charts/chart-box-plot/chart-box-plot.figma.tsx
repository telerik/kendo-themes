import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type BoxPlotSample = {
    category: string;
    x: number;
    y: number;
    whisker: { x: number; y: number; height: number };
    box: { y: number; height: number; median: number; mean: number };
    extremums: number[];
    outliers: number[];
};

const chartFrame = { x: 58.5, y: 38.257 };
const chartBounds = { left: 25, right: 500, top: 11, bottom: 298 };
const valueTicks = [ 35, 30, 25, 20, 15, 10, 5, 0 ];
const valueGridY = [ 11, 52, 93, 134, 175, 216, 257, 298 ];
const minorGridY = [ 31.5, 72.5, 113.5, 154.5, 195.5, 236.5, 277.5 ];
const valueAxisX = [ 25, 120, 215, 310, 405, 500 ];

const chartSamples: BoxPlotSample[] = [
    {
        category: 'Mon',
        x: 0,
        y: 9,
        whisker: { x: 11, y: 41.243, height: 134 },
        box: { y: 62.24, height: 84, median: 103.243, mean: 113.243 },
        extremums: [ 193, 198, 9, 3, 0 ],
        outliers: [],
    },
    {
        category: 'Tue',
        x: 95,
        y: 0,
        whisker: { x: 11, y: 27.243, height: 134 },
        box: { y: 71.24, height: 56, median: 89.243, mean: 91.243 },
        extremums: [ 188, 179, 0 ],
        outliers: [ 212.243 ],
    },
    {
        category: 'Wed',
        x: 190,
        y: 6.243,
        whisker: { x: 11, y: 61, height: 81 },
        box: { y: 105.997, height: 25, median: 121, mean: 116 },
        extremums: [ 179.757, 25.757 ],
        outliers: [ 0 ],
    },
    {
        category: 'Thu',
        x: 285,
        y: 2,
        whisker: { x: 11, y: 44.3, height: 81 },
        box: { y: 56.24, height: 34, median: 71.243, mean: 79.243 },
        extremums: [ 0, 224 ],
        outliers: [],
    },
    {
        category: 'Fri',
        x: 380,
        y: 3,
        whisker: { x: 10.5, y: 17.743, height: 180 },
        box: { y: 68.24, height: 116, median: 124.243, mean: 100.243 },
        extremums: [ 219, 211, 216, 0 ],
        outliers: [],
    },
];

function extremumMark(key: string, x: number, y: number) {
    return (
        <g
            key={key}
            data-figma-name="Extremum"
            data-figma-instance="Extremum"
            transform={`translate(${x} ${y})`}
        >
            <path
                data-figma-name="Vector"
                d="M0.8 0.8L7.685 7.685M7.685 0.8L0.8 7.685"
                fill="none"
                stroke="var(--kendo-color-primary)"
                strokeWidth="2"
            />
        </g>
    );
}

function outlierMark(key: string, x: number, y: number) {
    return (
        <g
            key={key}
            data-figma-name="Outlier"
            data-figma-instance="Outlier"
            transform={`translate(${x} ${y})`}
        >
            <circle
                data-figma-name="Vector"
                cx="5"
                cy="5"
                r="5"
                fill="var(--kendo-color-surface-alt)"
            />
            <circle
                data-figma-name="Vector"
                cx="5"
                cy="5"
                r="4"
                fill="none"
                stroke="var(--kendo-color-primary)"
                strokeWidth="2"
            />
        </g>
    );
}

function chartErrorBar(x: number, y: number, height: number, key: string) {
    return (
        <g
            key={key}
            data-figma-name="Error Bar"
            data-figma-instance="Error Bar"
            data-figma-instance-variant="State=Normal"
            transform={`translate(${x} ${y})`}
        >
            <rect data-figma-name="Horizontal" x="0" y="0" width="8" height="2" fill="var(--kendo-color-on-app-surface)" />
            <rect data-figma-name="Vertical" x="3" y="2" width="2" height={height - 4} fill="var(--kendo-color-on-app-surface)" />
            <rect data-figma-name="Horizontal" x="0" y={height - 2} width="8" height="2" fill="var(--kendo-color-on-app-surface)" />
        </g>
    );
}

function boxPlotMark(sample: BoxPlotSample, index: number) {
    return (
        <g
            key={sample.category}
            data-figma-name={String(index + 1)}
            transform={`translate(${chartFrame.x + sample.x} ${chartFrame.y + sample.y})`}
        >
            {chartErrorBar(sample.whisker.x, sample.whisker.y, sample.whisker.height, `${sample.category}-whisker`)}
            <g
                data-figma-name="Bar"
                data-figma-instance="Bar"
                data-figma-instance-variant="Series Color=Series A, State=Normal"
                transform={`translate(0 ${sample.box.y})`}
            >
                <g data-figma-name="_Base Bar Chart" data-figma-instance="_Base Bar Chart">
                    <rect
                        data-figma-name="Bar"
                        width="30"
                        height={sample.box.height}
                        fill="var(--kendo-color-series-a)"
                    />
                    <rect
                        data-figma-name="Hover Overlay"
                        data-figma-hidden=""
                        aria-hidden="true"
                        x="0"
                        y="0"
                        width="30"
                        height={sample.box.height}
                        fill="var(--kendo-color-series-a)"
                        visibility="hidden"
                    />
                </g>
            </g>
            <rect
                data-figma-name="Median"
                x="0"
                y={sample.box.median}
                width="30"
                height="2"
                fill="var(--kendo-color-surface-alt)"
            />
            <rect
                data-figma-name="Mean"
                x="0"
                y={sample.box.mean}
                width="30"
                height="2"
                fill="var(--kendo-color-surface-alt)"
            />
            {sample.extremums.map((y, markIndex) =>
                extremumMark(`${sample.category}-extremum-${markIndex}`, 10.76, y))}
            {sample.outliers.map((y, markIndex) =>
                outlierMark(`${sample.category}-outlier-${markIndex}`, 10, y))}
        </g>
    );
}

const errorBarStates = [ 'Normal', 'Hover' ] as const;

function ErrorBarExample({ state }: { state: (typeof errorBarStates)[number] }) {
    const hover = state === 'Hover';
    const weight = hover ? 3 : 2;
    const x = hover ? 2.5 : 3;
    const height = 180;

    return (
        <div
            data-figma-component="Error Bar"
            data-figma-variant={`State=${state}`}
            data-figma-name={`State=${state}`}
            style={{ position: 'relative', width: 8, height }}
        >
            <svg
                data-figma-name="Error Bar"
                width="8"
                height={height}
                viewBox={`0 0 8 ${height}`}
                style={{ display: 'block', overflow: 'visible' }}
            >
                <rect x="0" y="0" width="8" height={weight} fill="var(--kendo-color-on-app-surface)" />
                <rect x={x} y={weight} width={weight} height={height - weight * 2} fill="var(--kendo-color-on-app-surface)" />
                <rect x="0" y={height - weight} width="8" height={weight} fill="var(--kendo-color-on-app-surface)" />
            </svg>
        </div>
    );
}

function ExtremumExample() {
    return (
        <div
            data-figma-component="Extremum"
            data-figma-name="Extremum"
            style={{ position: 'relative', width: 8.485, height: 8.485 }}
        >
            <svg width="8.485" height="8.485" viewBox="0 0 8.485 8.485" style={{ display: 'block', overflow: 'visible' }}>
                <path
                    data-figma-name="Vector"
                    d="M0.8 0.8L7.685 7.685M7.685 0.8L0.8 7.685"
                    fill="none"
                    stroke="var(--kendo-color-primary)"
                    strokeWidth="2"
                />
            </svg>
        </div>
    );
}

function OutlierExample() {
    return (
        <div
            data-figma-component="Outlier"
            data-figma-name="Outlier"
            style={{ position: 'relative', width: 10, height: 10 }}
        >
            <svg width="10" height="10" viewBox="0 0 10 10" style={{ display: 'block', overflow: 'visible' }}>
                <circle data-figma-name="Vector" cx="5" cy="5" r="5" fill="var(--kendo-color-surface-alt)" />
                <circle
                    data-figma-name="Vector"
                    cx="5"
                    cy="5"
                    r="4"
                    fill="none"
                    stroke="var(--kendo-color-primary)"
                    strokeWidth="2"
                />
            </svg>
        </div>
    );
}

function BoxPlotChart() {
    return (
        <Chart
            data-figma-component="Box Plot"
            data-figma-name="Box Plot"
            ariaRoleDescription="box plot"
            style={{ position: 'relative', width: 502, height: 315 }}
        >
            <svg
                data-figma-name="Chart"
                role="img"
                aria-label="Box plot distribution from Monday through Friday"
                viewBox="0 0 502 315"
                style={{ display: 'block', width: '100%', height: '100%', overflow: 'visible' }}
            >
                <title>Box Plot</title>
                <desc>Five daily distributions with quartiles, median, mean, whiskers, and outliers.</desc>
                <g data-figma-name="Chart Area">
                    {valueAxisX.map((x, index) => (
                        <line
                            key={`value-axis-${index}`}
                            data-figma-name="Axis"
                            data-figma-instance="Axis"
                            data-figma-instance-variant="Type=Value"
                            x1={x}
                            y1={chartBounds.top}
                            x2={x}
                            y2={chartBounds.bottom}
                            stroke="var(--kendo-color-border-alt)"
                            strokeWidth="1"
                        />
                    ))}
                    {valueGridY.map((y, index) => (
                        <line
                            key={`category-axis-major-${index}`}
                            data-figma-name="Axis"
                            data-figma-instance="Axis"
                            data-figma-instance-variant="Type=Category"
                            x1={chartBounds.left}
                            y1={y}
                            x2={chartBounds.right}
                            y2={y}
                            stroke="var(--kendo-color-border-alt)"
                            strokeWidth="1"
                        />
                    ))}
                    {minorGridY.map((y, index) => (
                        <line
                            key={`category-axis-minor-${index}`}
                            data-figma-name="Axis"
                            data-figma-instance="Axis"
                            data-figma-instance-variant="Type=Category"
                            x1={chartBounds.left}
                            y1={y}
                            x2={chartBounds.right}
                            y2={y}
                            stroke="var(--kendo-color-border-alt)"
                            strokeWidth="0.75"
                            opacity="0.55"
                        />
                    ))}
                    {valueGridY.map((y, index) => (
                        <line
                            key={`category-axis-tick-${index}`}
                            data-figma-name="Axis"
                            data-figma-instance="Axis"
                            data-figma-instance-variant="Type=Category"
                            x1="20"
                            y1={y}
                            x2={chartBounds.left}
                            y2={y}
                            stroke="var(--kendo-color-border-alt)"
                            strokeWidth="1"
                        />
                    ))}
                    {chartSamples.map((sample, index) => boxPlotMark(sample, index))}
                    {valueTicks.map((value, index) => (
                        <text
                            key={`value-label-${value}`}
                            data-figma-name="Label"
                            data-figma-instance="Axis Label"
                            x="18"
                            y={valueGridY[index]}
                            dominantBaseline="middle"
                            textAnchor="end"
                            fill="var(--kendo-color-on-app-surface)"
                            style={{ font: '400 14px/1 Inter, sans-serif' }}
                        >
                            {value}
                        </text>
                    ))}
                    {chartSamples.map((sample) => (
                        <text
                            key={`category-label-${sample.category}`}
                            data-figma-name="Label"
                            data-figma-instance="Axis Label"
                            x={chartFrame.x + sample.x + 15}
                            y="304"
                            dominantBaseline="middle"
                            textAnchor="middle"
                            fill="var(--kendo-color-on-app-surface)"
                            style={{ font: '400 14px/1 Inter, sans-serif' }}
                        >
                            {sample.category}
                        </text>
                    ))}
                </g>
            </svg>
        </Chart>
    );
}

function BoxPlotHeader() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader
                name="Figma Header"
                data-figma-instance="Figma Header"
                gap={64}
                align="center"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Frame
                    name="Header Illustration Placeholder"
                    aria-hidden="true"
                    data-figma-hidden=""
                    data-figma-fill="--kendo-color-base"
                    style={{
                        width: 326.5,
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
                    <h1 data-figma-name="Title">Box Plot</h1>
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
                            variant="outline"
                            data-figma-name="Icon"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            data-figma-swap="Instance"
                            style={{ width: 24, height: 24, flex: '0 0 24px' }}
                        />
                        <span data-figma-name="Label" data-figma-text="DOCUMENTATION">
                            DOCUMENTATION
                        </span>
                    </Row>
                    <p data-figma-name="Description">
                        The Box Plot chart summarizes a data set&apos;s distribution, highlighting the median, quartiles, and potential outliers.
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

export default function BoxPlotPage() {
    return (
        <Page name="Box Plot page" gap={96}>
            <BoxPlotHeader />
            <Row name="Box Plot examples" gap={64} align="start">
                <ComponentSet name="Error Bar" label="Whiskers" layout="column" gap={40} padding={20}>
                    {errorBarStates.map((state) => (
                        <Example key={state} label={state}>
                            <ErrorBarExample state={state} />
                        </Example>
                    ))}
                </ComponentSet>
                <Example label="Extremum">
                    <ExtremumExample />
                </Example>
                <Example label="Outlier">
                    <OutlierExample />
                </Example>
                <Example label="Box Plot">
                    <BoxPlotChart />
                </Example>
            </Row>
        </Page>
    );
}
