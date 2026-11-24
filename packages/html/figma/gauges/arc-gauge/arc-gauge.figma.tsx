import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const headerDescription = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';

const variants = [
    { type: 'Center Template', value: 50, color: '--kendo-color-series-a', group: 'Arc Gauge Without Ticks' },
    { type: 'Ticks', value: 50, color: '--kendo-color-series-a', group: 'Arc Gauge With Ticks' },
    { type: 'Flat Edges', value: 40, color: '--kendo-color-series-a', group: 'Arc Gauge With Flat Edges' },
    { type: 'Series E', value: 21, color: '--kendo-color-series-b', group: 'Arc Gauge - Color Ranges' },
    { type: 'Series C', value: 50, color: '--kendo-color-series-c', group: 'Arc Gauge - Color Ranges' },
    { type: 'Series B', value: 62, color: '--kendo-color-series-d', group: 'Arc Gauge - Color Ranges' },
    { type: 'Series A', value: 98, color: '--kendo-color-series-e', group: 'Arc Gauge - Color Ranges' },
] as const;

const metrics = [
    { text: '0', x: 36.733, y: 116, width: 9 },
    { text: '60', x: 200.085, y: 116, width: 18 },
    { text: '20', x: 76.034, y: 47.637, width: 18 },
    { text: '40', x: 158.164, y: 47.637, width: 18 },
] as const;

function point(cx: number, cy: number, radius: number, angle: number) {
    const radians = angle * Math.PI / 180;
    return [ cx + radius * Math.cos(radians), cy + radius * Math.sin(radians) ];
}

function Ring({ start, end, color, cap = 'round', name = 'Progress Indicator', cx = 126, cy = 126, radius = 120 }: {
    start: number;
    end: number;
    color: string;
    cap?: 'round' | 'butt' | 'square';
    name?: string;
    cx?: number;
    cy?: number;
    radius?: number;
}) {
    const from = point(cx, cy, radius, start);
    const middle = point(cx, cy, radius, (start + end) / 2);
    const to = point(cx, cy, radius, end);

    return (
        <path
            data-figma-name={name}
            data-figma-stroke={color}
            d={`M ${from.join(' ')} A ${radius} ${radius} 0 0 1 ${middle.join(' ')} A ${radius} ${radius} 0 0 1 ${to.join(' ')}`}
            fill="none"
            stroke={`var(${color})`}
            strokeWidth="12"
            strokeLinecap={cap}
        />
    );
}

function GaugeText({ text, x, y, width, height = 20, size = 14, weight = 400, family = 'Inter', color = '--kendo-color-on-app-surface', name = 'Metrics Label', center = false }: {
    text: string;
    x: number;
    y: number;
    width: number;
    height?: number;
    size?: number;
    weight?: number;
    family?: string;
    color?: string;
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
            fontFamily={family}
            fontSize={size}
            fontWeight={weight}
        >
            {text}
        </text>
    );
}

function Ticks({ cy }: { cy: number }) {
    return (
        <g data-figma-name="Ticks">
            {Array.from({ length: 37 }, (_, index) => {
                const angle = 180 + index * 5;
                const from = point(126, cy, 108, angle);
                const to = point(126, cy, index % 12 === 0 ? 93 : 98, angle);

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

function ArcGaugeVariant({ variant }: { variant: typeof variants[number] }) {
    const { type, value, color } = variant;
    const flat = type === 'Flat Edges';

    return (
        <div
            className="k-gauge k-arcgauge"
            data-figma-component="Arc Gauge"
            data-figma-variant={`Type=${type}`}
            data-figma-name={`Type=${type}`}
            style={{ width: 252, height: 132 }}
            role="img"
            aria-label={`Arc Gauge, ${type}`}
        >
            <svg width="252" height="132" viewBox="0 0 252 132" style={{ display: 'block', overflow: 'visible' }} aria-hidden="true">
                {type === 'Ticks' && <Ticks cy={127.25} />}
                {flat && (
                    <>
                        <Ticks cy={126.75} />
                        <g data-figma-name="Progress Indicator">
                            {metrics.map(metric => (
                                <g key={metric.text} data-figma-instance="Metrics Label">
                                    <GaugeText {...metric} y={metric.y - 1} />
                                </g>
                            ))}
                        </g>
                        <GaugeText text="40/100" x={102} y={113} width={52} height={19} family="Roboto" size={16} weight={500} name="40/100" />
                    </>
                )}
                <Ring start={180} end={360} color="--kendo-color-base-emphasis" cap={flat ? 'square' : 'round'} name="Capacity Indicator" />
                <Ring start={180} end={180 + value * 1.8} color={color} cap={flat ? 'square' : 'round'} />
                {!flat && (
                    <g data-figma-name="Arc Gauge Label" data-figma-instance="Arc Gauge Label">
                        <GaugeText
                            text={`${value}%`}
                            x={100}
                            y={94}
                            width={53}
                            height={33}
                            family="Roboto"
                            size={28}
                            weight={700}
                            color={color}
                            name="50%"
                            center
                        />
                    </g>
                )}
            </svg>
        </div>
    );
}

function CapacityIndicator() {
    return (
        <svg data-figma-name="Capacity Indicator" width="240" height="120" viewBox="0 0 240 120" aria-hidden="true">
            <Ring start={180} end={360} color="--kendo-color-base-emphasis" name="Capacity Indicator" cx={120} cy={120} />
        </svg>
    );
}

function ProgressIndicator() {
    return (
        <svg data-figma-name="Progress Indicator" width="240" height="240" viewBox="0 0 240 240" aria-hidden="true">
            <Ring start={180} end={360} color="--kendo-color-series-a" />
        </svg>
    );
}

function ArcGaugeLabel() {
    return (
        <svg data-figma-component="Arc Gauge Label" data-figma-name="Arc Gauge Label" width="53" height="33" viewBox="0 0 53 33" aria-hidden="true">
            <GaugeText text="50%" x={0} y={0} width={53} height={33} family="Roboto" size={28} weight={700} name="50%" center />
        </svg>
    );
}

function Tick() {
    return (
        <div data-figma-component="Tick" data-figma-name="Tick" style={{ width: 0, height: 5, position: 'relative' }}>
            <svg width="1" height="5" viewBox="0 0 1 5" aria-hidden="true" style={{ position: 'absolute', left: -0.5, overflow: 'visible' }}>
                <line data-figma-name="Tick" x1=".5" y1="0" x2=".5" y2="5" stroke="var(--kendo-color-on-app-surface)" strokeWidth=".5" />
            </svg>
        </div>
    );
}

function MetricsLabel() {
    return (
        <svg data-figma-component="Metrics Label" data-figma-name="Metrics Label" width="9" height="20" viewBox="0 0 9 20" aria-hidden="true">
            <GaugeText text="0" x={0} y={-1} width={9} name="0" />
        </svg>
    );
}

function Pointer() {
    return (
        <svg data-figma-component="Pointer" data-figma-name="Pointer" width="10.997" height="9.997" viewBox="0 0 10.997 9.997" aria-hidden="true">
            <polygon
                data-figma-name="Polygon"
                data-figma-fill="--kendo-color-series-d"
                points="0,0 10.997,0 5.4985,9.997"
                fill="var(--kendo-color-series-d)"
            />
        </svg>
    );
}

export default function ArcGaugePage() {
    const groups = [
        'Arc Gauge Without Ticks',
        'Arc Gauge With Ticks',
        'Arc Gauge With Flat Edges',
        'Arc Gauge - Color Ranges',
    ] as const;

    return (
        <Page name="Arc Gauge page" gap={96}>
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
                    <h1 data-figma-name="Title">Arc Gauge</h1>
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

            <ComponentSet name="Arc Gauge" layout="column" gap={32}>
                {groups.map(group => (
                    <Example key={group} label={group} gap={24}>
                        <Row name={`${group} variants`} gap={48}>
                            {variants.filter(variant => variant.group === group).map(variant => (
                                <ArcGaugeVariant key={variant.type} variant={variant} />
                            ))}
                        </Row>
                    </Example>
                ))}
            </ComponentSet>

            <Frame name="Arc Gauge base examples" layout="column" gap={32}>
                <LayoutGrid name="Arc Gauge base examples" columns={3} gap={48} align="start">
                    <Example label="Capacity Indicator">
                        <CapacityIndicator />
                    </Example>
                    <Example label="Progress Indicator">
                        <ProgressIndicator />
                    </Example>
                    <Example label="Arc Gauge Label">
                        <ArcGaugeLabel />
                    </Example>
                    <Example label="Tick">
                        <Tick />
                    </Example>
                    <Example label="Metrics Label">
                        <MetricsLabel />
                    </Example>
                    <Example label="Pointer">
                        <Pointer />
                    </Example>
                </LayoutGrid>
            </Frame>
        </Page>
    );
}
