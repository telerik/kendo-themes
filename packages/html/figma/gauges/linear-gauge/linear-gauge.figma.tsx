import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const componentName = 'Linear Gauge';
const description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';
const variants = [
    { type: 'Basic', width: 33, height: 162 },
    { type: 'Markers', width: 63, height: 179 },
    { type: 'Flat Edges', width: 33, height: 162 },
] as const;

const metrics = [
    { text: '0', x: 5, y: 159, width: 9, height: 20 },
    { text: '20', x: -4, y: 121, width: 18, height: 18 },
    { text: '40', x: -4, y: 82, width: 18, height: 18 },
    { text: '60', x: -4, y: 43, width: 18, height: 18 },
    { text: '80', x: -4, y: 1, width: 18, height: 18 },
];

function GaugeText({ text, x, y, height }: {
    text: string;
    x: number;
    y: number;
    height: number;
}) {
    return (
        <text
            data-figma-name="0"
            data-figma-fill="--kendo-color-on-app-surface"
            x={x}
            y={y + height / 2}
            dominantBaseline="central"
            fill="var(--kendo-color-on-app-surface)"
            fontFamily="Inter"
            fontSize={14}
            fontWeight={400}
        >
            {text}
        </text>
    );
}

function LinearDrawing({ markers, flat }: { markers: boolean; flat: boolean }) {
    const x = markers ? 37 : 21;
    const y = markers ? 10 : 0;
    const axisX = markers ? 31 : 15;
    const tickY = markers ? 11 : 1;
    const viewportOffset = markers ? 0 : .5;
    const railRadius = flat ? 0 : 6;

    return (
        <div style={{ position: 'absolute', left: 0, top: -viewportOffset }}>
            <svg
                width={markers ? 63 : 33}
                height={markers ? 179 : 162}
                viewBox={`0 0 ${markers ? 63 : 33} ${markers ? 179 : 162}`}
                aria-hidden="true"
                style={{ display: 'block', overflow: 'visible' }}
            >
                <g transform={`translate(0 ${viewportOffset})`}>
                    <g data-figma-name="Progress Indicator">
                        <rect
                            data-figma-name="Capacity Indicator"
                            x={x}
                            y={y}
                            width="12"
                            height="162"
                            rx={railRadius}
                            fill="var(--kendo-color-base-emphasis)"
                            data-figma-fill="--kendo-color-base-emphasis"
                        />
                        <rect
                            data-figma-name="Selection"
                            x={x}
                            y={y + 50}
                            width="12"
                            height={flat ? 112.002 : 112}
                            rx={railRadius}
                            fill="var(--kendo-color-series-a)"
                            data-figma-fill="--kendo-color-series-a"
                        />
                    </g>
                    <g data-figma-name="Ticks" stroke="var(--kendo-color-on-app-surface)" strokeWidth=".5">
                        <line
                            data-figma-name={flat ? 'Path 225' : 'Path'}
                            x1={axisX + .001}
                            x2={axisX + .001}
                            y1={tickY}
                            y2={tickY + 160}
                        />
                        {Array.from({ length: 81 }, (_, index) => (
                            <line
                                key={index}
                                data-figma-name="Tick"
                                data-figma-instance="Tick"
                                x1={axisX - (index % 5 === 0 ? 15 : 10)}
                                x2={axisX}
                                y1={tickY + index * 2}
                                y2={tickY + index * 2}
                            />
                        ))}
                        {flat && [[0, 10], [0, 0], [5, 12], [5, 14]].map(([left, top], index) => (
                            <line
                                key={index}
                                data-figma-name={index === 1 ? 'Path 254' : 'Path 226'}
                                x1={left}
                                x2="15"
                                y1={top + 1}
                                y2={top + 1}
                            />
                        ))}
                    </g>
                    {markers && (
                        <>
                            {metrics.map((metric) => (
                                <g key={metric.text} data-figma-instance="Metrics Label">
                                    <GaugeText
                                        text={metric.text}
                                        x={metric.x}
                                        y={metric.y - (metric.height === 20 ? 1 : 0)}
                                        height={metric.height}
                                    />
                                </g>
                            ))}
                            {[85.5, 22].map((top) => (
                                <g
                                    key={top}
                                    data-figma-name="Pointer"
                                    data-figma-instance="Pointer"
                                    transform={`translate(62.997 ${top}) rotate(90)`}
                                >
                                    <polygon
                                        data-figma-name="Polygon"
                                        points="0,0 10.997,0 5.4985,9.997"
                                        fill="var(--kendo-color-series-d)"
                                        data-figma-fill="--kendo-color-series-d"
                                    />
                                </g>
                            ))}
                        </>
                    )}
                </g>
            </svg>
        </div>
    );
}

function LinearGaugeExample({ type, width, height }: typeof variants[number]) {
    return (
        <div
            className="k-gauge"
            data-figma-component={componentName}
            data-figma-variant={`Type=${type}`}
            data-figma-name={`Type=${type}`}
            style={{ width, height }}
            role="img"
            aria-label={`${componentName}, ${type}`}
        >
            <LinearDrawing markers={type === 'Markers'} flat={type === 'Flat Edges'} />
        </div>
    );
}

export default function LinearGaugeFigmaPage() {
    return (
        <Page name="Linear Gauge page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Frame
                        name="components-chip-schematic"
                        data-figma-fill="--kendo-color-base"
                        data-figma-sizing="fixed,fixed"
                        data-figma-hidden=""
                        aria-hidden="true"
                        style={{
                            width: 496.923,
                            height: 266,
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                        }}
                    />
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        data-figma-color="--kendo-color-on-app-surface"
                        style={{ fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">{componentName}</h1>
                        <div
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            data-figma-color="--kendo-color-secondary"
                            data-figma-hidden=""
                            aria-hidden="true"
                        >
                            <Icon
                                icon="hyperlink-open"
                                size="small"
                                data-figma-name="hyperlink-open"
                                data-figma-instance="hyperlink-open"
                                data-figma-instance-variant="Style=Outline"
                                data-figma-swap="Instance"
                            />
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </div>
                        <p
                            data-figma-name={description}
                            data-figma-text={description}
                            data-figma-hidden=""
                            aria-hidden="true"
                        >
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
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <ComponentSet name={componentName} layout="column" gap={24} padding={24}>
                <Row name="Linear Gauge variants" gap={48} align="start">
                    {variants.map((variant) => (
                        <Example
                            key={variant.type}
                            label={variant.type === 'Basic'
                                ? 'Basic Linear Gauge'
                                : `${componentName} / ${variant.type}`}
                        >
                            <LinearGaugeExample {...variant} />
                        </Example>
                    ))}
                </Row>
            </ComponentSet>
        </Page>
    );
}
