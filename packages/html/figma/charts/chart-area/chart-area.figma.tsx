import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type Point = { x: number; y: number };

const description = 'The Area chart displays quantitative data over time, emphasizing the magnitude of change by filling the area below the line.';
const exampleLabel = 'Area Chart With Multiple Series Smooth Edges';
const categories = [ 'Mon', 'Tue', 'Wed', 'Thu', 'Fri' ] as const;
const valueTicks = [ 35, 30, 25, 20, 15, 10, 5, 0 ] as const;
const areaFrame = { width: 506, height: 318 };
const plot = { x: 30, y: 8, width: 476, height: 287 };
const series = [
    { name: 'A', token: '--kendo-chart-series-1', values: [ 18, 29, 25, 9, 25 ] },
    { name: 'B', token: '--kendo-chart-series-2', values: [ 18, 10, 15, 17, 0 ] },
    { name: 'C', token: '--kendo-chart-series-3', values: [ 5, 15, 11, 8, 15 ] },
] as const;

const xForCategory = (index: number) => plot.x + ((index + 0.5) * plot.width) / categories.length;
const yForValue = (value: number) => plot.y + plot.height * (1 - value / 35);

function smoothPath(points: Point[]) {
    const segments: string[] = [];

    for (let index = 0; index < points.length - 1; index += 1) {
        const current = points[index];
        const next = points[index + 1];
        if (!current || !next) {
            continue;
        }

        const previous = points[Math.max(0, index - 1)] || current;
        const after = points[Math.min(points.length - 1, index + 2)] || next;
        const control1 = {
            x: current.x + (next.x - previous.x) / 6,
            y: current.y + (next.y - previous.y) / 6,
        };
        const control2 = {
            x: next.x - (after.x - current.x) / 6,
            y: next.y - (after.y - current.y) / 6,
        };

        segments.push(`C ${control1.x} ${control1.y} ${control2.x} ${control2.y} ${next.x} ${next.y}`);
    }

    return segments.join(' ');
}

function areaPath(values: readonly number[]) {
    const firstValue = values[0] || 0;
    const lastValue = values[values.length - 1] || 0;
    const points: Point[] = [
        { x: plot.x, y: yForValue(firstValue) },
        ...categories.map((_, index) => ({ x: xForCategory(index), y: yForValue(values[index] || 0) })),
        { x: plot.x + plot.width, y: yForValue(lastValue) },
    ];
    const first = points[0];
    const last = points[points.length - 1];

    if (!first || !last) {
        return '';
    }

    return `M ${first.x} ${first.y} ${smoothPath(points)} L ${last.x} ${plot.y + plot.height} L ${first.x} ${plot.y + plot.height} Z`;
}

function AreaChart() {
    return (
        <Chart
            ariaRoleDescription="Area chart"
            data-figma-name="Area"
            data-figma-component="Area"
            style={{ position: 'relative', width: `${areaFrame.width}px`, height: `${areaFrame.height}px` }}
        >
            <svg
                viewBox={`0 0 ${areaFrame.width} ${areaFrame.height}`}
                width="100%"
                height="100%"
                role="img"
                aria-label="Three smooth area series from Monday through Friday, shown against a zero to thirty-five degree scale."
            >
                <defs>
                    <clipPath id="area-chart-plot">
                        <rect x={plot.x} y={plot.y} width={plot.width} height={plot.height} />
                    </clipPath>
                </defs>
                <g aria-hidden="true" fill="none" stroke="var(--kendo-color-border)" strokeWidth={1}>
                    {valueTicks.map((value) => (
                        <line
                            key={`value-${value}`}
                            data-value-gridline={value}
                            x1={plot.x}
                            y1={yForValue(value)}
                            x2={plot.x + plot.width}
                            y2={yForValue(value)}
                        />
                    ))}
                    {Array.from({ length: categories.length + 1 }, (_, index) => {
                        const x = plot.x + (index * plot.width) / categories.length;
                        return (
                            <line
                                key={`category-${index}`}
                                data-category-gridline={index}
                                x1={x}
                                y1={plot.y}
                                x2={x}
                                y2={plot.y + plot.height}
                            />
                        );
                    })}
                </g>
                <g clipPath="url(#area-chart-plot)">
                    {series.map((item) => (
                        <path
                            key={item.name}
                            data-area-series={item.name}
                            data-area-series-values={item.values.join(',')}
                            data-figma-fill={item.token}
                            d={areaPath(item.values)}
                            fill={`var(${item.token})`}
                            opacity={0.3}
                        />
                    ))}
                </g>
                <g
                    aria-hidden="true"
                    fill="var(--kendo-color-on-app-surface)"
                    fontFamily="Inter, sans-serif"
                    fontSize={14}
                    fontWeight={400}
                >
                    {valueTicks.map((value) => (
                        <text
                            key={`label-${value}`}
                            data-value-label={value}
                            x={22}
                            y={yForValue(value) + 5}
                            textAnchor="end"
                        >
                            {value}°
                        </text>
                    ))}
                    {categories.map((category, index) => (
                        <text
                            key={category}
                            data-category-label={category}
                            x={xForCategory(index)}
                            y={314}
                            textAnchor="middle"
                        >
                            {category}
                        </text>
                    ))}
                </g>
            </svg>
        </Chart>
    );
}

export default function AreaFigmaPage() {
    return (
        <Page
            name="Area page"
            padding={128}
            gap={160}
            style={{ width: 1306, minHeight: 1090 }}
        >
            <Column name="Header and separator" gap={32} style={{ width: '100%' }}>
                <PageHeader
                    name="Figma Header"
                    data-figma-instance="Figma Header"
                    gap={0}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: '100%', fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Area</h1>
                        <Row
                            name="Link"
                            data-figma-instance="Link"
                            gap={8}
                            align="center"
                            style={{
                                width: 'fit-content',
                                color: 'var(--kendo-color-secondary)',
                                fontSize: 20,
                                lineHeight: '28px',
                                textDecoration: 'underline',
                                textTransform: 'uppercase',
                            }}
                        >
                            <Frame
                                name="Documentation icon frame"
                                layout="row"
                                gap={0}
                                align="center"
                                style={{ width: 24, height: 24, justifyContent: 'center' }}
                            >
                                <Icon
                                    icon="hyperlink-open"
                                    variant="outline"
                                    size="xlarge"
                                    data-figma-name="Icon"
                                    data-figma-instance="hyperlink-open"
                                    data-figma-instance-variant="Style=Outline"
                                    data-figma-swap="Instance"
                                    aria-hidden="true"
                                    style={{ width: 24, height: 24, flex: 'none' }}
                                />
                            </Frame>
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </Row>
                        <p data-figma-name="Description">{description}</p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-instance="Figma Separator"
                    data-figma-stroke="--kendo-color-border-alt 50%"
                    data-figma-stroke-weight="2"
                    data-figma-stretch=""
                    aria-hidden="true"
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>
            <Example label={exampleLabel} gap={40}>
                <AreaChart />
            </Example>
        </Page>
    );
}
