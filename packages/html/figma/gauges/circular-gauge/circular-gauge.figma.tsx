import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';

type GaugeToken = '--kendo-color-base-emphasis' | '--kendo-color-series-a' | '--kendo-color-on-app-surface';

const headerDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';

type GaugeVariant = {
    name: 'Center Template' | 'Ticks' | 'Flat Edges';
    label: string;
    width: number;
};

const variants: GaugeVariant[] = [
    { name: 'Center Template', label: 'Circle Gauge Without Ticks', width: 252 },
    { name: 'Ticks', label: 'Circle Gauge With Ticks', width: 252 },
    { name: 'Flat Edges', label: 'Circle Gauge With Flat Edges', width: 260 },
];

const metricLabels = [
    { text: '100', x: 33.732, y: 116, width: 25 },
    { text: '40', x: 200.085, y: 116, width: 18 },
    { text: '120', x: 73.034, y: 48.637, width: 24 },
    { text: '20', x: 160.034, y: 48.637, width: 18 },
    { text: '80', x: 74.034, y: 184.637, width: 18 },
    { text: '60', x: 160.034, y: 184.637, width: 18 },
];

function point(cx: number, cy: number, radius: number, angle: number): [number, number] {
    const radians = angle * Math.PI / 180;
    return [ cx + radius * Math.cos(radians), cy + radius * Math.sin(radians) ];
}

function Ring({ start, end, color, cap = 'round', name = 'Progress Indicator' }: {
    start: number;
    end: number;
    color: GaugeToken;
    cap?: 'round' | 'butt' | 'square';
    name?: string;
}) {
    const from = point(126, 126, 120, start);
    const middle = point(126, 126, 120, (start + end) / 2);
    const to = point(126, 126, 120, end);

    return (
        <path
            data-figma-name={name}
            data-figma-stroke={color}
            d={`M ${from.join(' ')} A 120 120 0 0 1 ${middle.join(' ')} A 120 120 0 0 1 ${to.join(' ')}`}
            fill="none"
            stroke={`var(${color})`}
            strokeWidth="12"
            strokeLinecap={cap}
        />
    );
}

function Ticks() {
    return (
        <g data-figma-name="Ticks">
            {Array.from({ length: 72 }, (_, index) => {
                const angle = index * 5;
                const from = point(126, 126.25, 108, angle);
                const to = point(126, 126.25, index % 12 === 0 ? 93 : 98, angle);

                return (
                    <line
                        key={angle}
                        data-figma-name="Tick"
                        data-figma-instance="Tick"
                        x1={from[0]}
                        y1={from[1]}
                        x2={to[0]}
                        y2={to[1]}
                        stroke="var(--kendo-color-on-app-surface)"
                        strokeWidth=".5"
                    />
                );
            })}
        </g>
    );
}

function GaugeText({ text, x, y, width, height = 20, size = 14, weight = 400, color = '--kendo-color-on-app-surface', name = 'Metrics Label', center = false }: {
    text: string;
    x: number;
    y: number;
    width: number;
    height?: number;
    size?: number;
    weight?: number;
    color?: GaugeToken;
    name?: string;
    center?: boolean;
}) {
    return (
        <text
            data-figma-name={name}
            data-figma-fill={color}
            x={center ? x + width / 2 : x}
            y={y + height / 2}
            dominantBaseline="central"
            textAnchor={center ? 'middle' : 'start'}
            fill={`var(${color})`}
            fontFamily="Roboto, sans-serif"
            fontSize={size}
            fontWeight={weight}
        >
            {text}
        </text>
    );
}

function GaugeSpecimen({ variant }: { variant: GaugeVariant }) {
    const flat = variant.name === 'Flat Edges';
    const showTicks = variant.name !== 'Center Template';

    return (
        <div
            className="k-gauge k-circulargauge"
            data-figma-component="Circle Gauge"
            data-figma-variant={`Type=${variant.name}`}
            data-figma-name={`Type=${variant.name}`}
            style={{ width: variant.width, height: 252 }}
            role="img"
            aria-label={`Circle Gauge, ${variant.name}`}
        >
            <svg
                width={variant.width}
                height={252}
                viewBox={`0 0 ${variant.width} 252`}
                style={{ display: 'block', overflow: 'visible' }}
                aria-hidden="true"
            >
                <Ring start={90} end={450} color="--kendo-color-base-emphasis" name="Capacity Indicator" />
                <Ring
                    start={90}
                    end={234}
                    color="--kendo-color-series-a"
                    cap={flat ? 'square' : 'round'}
                />
                {showTicks && <Ticks />}
                {flat ? (
                    <>
                        <GaugeText text="40/100" x={100} y={117} width={52} height={19} size={16} weight={500} name="40/100" />
                        <g data-figma-name="Progress Indicator">
                            {metricLabels.map((metric) => (
                                <g key={metric.text} data-figma-instance="Metrics Label">
                                    <GaugeText {...metric} y={metric.y - 1} />
                                </g>
                            ))}
                        </g>
                    </>
                ) : (
                    <g data-figma-name="Arc Gauge Label" data-figma-instance="Arc Gauge Label">
                        <GaugeText
                            text="40%"
                            x={100}
                            y={110}
                            width={53}
                            height={33}
                            size={28}
                            weight={700}
                            color="--kendo-color-series-a"
                            name="40%"
                            center
                        />
                    </g>
                )}
            </svg>
        </div>
    );
}

export default function CircularGaugePage() {
    return (
        <Page name="Circular Gauge page" gap={96}>
            <PageHeader name="_Base Figma Header" data-figma-instance="_Base Figma Header" gap={64}>
                <Frame
                    name="components-chat-schematic"
                    data-figma-hidden=""
                    data-figma-fill="--kendo-color-base"
                    style={{ width: 496.923, height: 266, background: 'var(--kendo-color-base)' }}
                />
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1 data-figma-name="Title">Circular Gauge</h1>
                    <a
                        data-figma-name="Link"
                        data-figma-instance="Link"
                        data-figma-hidden=""
                        href="https://www.telerik.com/kendo-react-ui/components/charts/"
                        style={{ display: 'flex', alignItems: 'center', gap: 8, width: 'fit-content', textDecoration: 'underline' }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            size="small"
                            data-figma-name="hyperlink-open"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                        />
                        <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">DOCUMENTATION</span>
                    </a>
                    <p data-figma-name={headerDescription} data-figma-hidden="">{`${headerDescription} `}</p>
                </Column>
            </PageHeader>
            <ComponentSet name="Circle Gauge" layout="grid" columns={3} gap={32}>
                {variants.map((variant) => (
                    <Example key={variant.name} label={variant.label}>
                        <GaugeSpecimen variant={variant} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
