import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader } from '../../shared/layout';

const description = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.';

type RadialGaugeVariant = {
    type: 'Basic' | 'Color Sections' | 'Color Sections - Flat Edges';
    caption: string;
    basic: boolean;
    flat: boolean;
};

const variants: RadialGaugeVariant[] = [
    { type: 'Basic', caption: 'Radial Gauge - Basic', basic: true, flat: false },
    { type: 'Color Sections', caption: 'Radial Gauge With Color Sections', basic: false, flat: false },
    { type: 'Color Sections - Flat Edges', caption: 'Radial Gauge With Color Sections - Flat Edges', basic: false, flat: true },
];

const metrics = [
    { text: '20', x: 17.232, y: 98, width: 18 },
    { text: '80', x: 181.085, y: 98, width: 18 },
    { text: '40', x: 56.5, y: 28, width: 18 },
    { text: '60', x: 139.5, y: 27.801, width: 18 },
    { text: '0', x: 59.534, y: 168.637, width: 9 },
    { text: '100', x: 135.534, y: 167.637, width: 25 },
];

function point(cx: number, cy: number, radius: number, angle: number) {
    const radians = angle * Math.PI / 180;
    return [ cx + radius * Math.cos(radians), cy + radius * Math.sin(radians) ];
}

function Ring({ start, end, color, cap = 'round', name = 'Progress Indicator' }: {
    start: number;
    end: number;
    color: string;
    cap?: 'round' | 'square';
    name?: string;
}) {
    const cx = 126;
    const cy = 126;
    const radius = 120;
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

function Ticks() {
    return (
        <g data-figma-name="Ticks">
            {Array.from({ length: 72 }, (_, index) => {
                const angle = index * 5;
                const from = point(108, 108, 108, angle);
                const to = point(108, 108, index % 12 === 0 ? 93 : 98, angle);
                const hidden = angle > 60 && angle <= 110;

                return (
                    <line
                        key={angle}
                        data-figma-name="Tick"
                        data-figma-instance="Tick"
                        data-figma-hidden={hidden ? '' : undefined}
                        visibility={hidden ? 'hidden' : undefined}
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

function RadialDrawing({ basic, flat }: Pick<RadialGaugeVariant, 'basic' | 'flat'>) {
    const inset = basic ? 0 : 18;
    const size = basic ? 216 : 252;

    return (
        <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            aria-hidden="true"
            style={{ display: 'block', overflow: 'visible' }}
        >
            {!basic && (
                <>
                    <Ring start={123} end={417.5} color="--kendo-color-base-emphasis" cap={flat ? 'square' : 'round'} name="Capacity Indicator" />
                    <Ring start={282} end={417.5} color="--kendo-color-series-a" cap={flat ? 'square' : 'round'} />
                    <Ring start={282} end={316} color="--kendo-color-series-c" cap={flat ? 'square' : 'round'} />
                    <Ring start={316} end={361} color="--kendo-color-series-b" cap="square" />
                </>
            )}
            <g transform={`translate(${inset} ${inset})`}>
                <Ticks />
                <g data-figma-name="Progress Indicator">
                    {metrics.map((metric) => (
                        <g key={metric.text} data-figma-instance="Metrics Label">
                            <GaugeText {...metric} y={metric.y - 1} name="0" />
                        </g>
                    ))}
                </g>
                <g data-figma-name="Pointer" transform="translate(2.712 33.25)">
                    <path
                        data-figma-name="Path"
                        transform="translate(1.473 47.876) rotate(-75)"
                        d="M2.083 0 L4.166 103.522 L0 103.522 Z"
                        fill="var(--kendo-color-primary)"
                        data-figma-fill="--kendo-color-primary"
                    />
                    <circle
                        data-figma-name="Ellipse"
                        transform="translate(97.999 78.642) rotate(-75)"
                        cx="7"
                        cy="7"
                        r="7"
                        fill="var(--kendo-color-primary)"
                        stroke="var(--kendo-color-surface-alt)"
                        strokeWidth="2"
                        data-figma-fill="--kendo-color-primary"
                        data-figma-stroke="--kendo-color-surface-alt"
                    />
                </g>
                <GaugeText text="Speed" x={86} y={202} width={45} height={19} family="Roboto" size={16} weight={500} name="Speed" />
            </g>
        </svg>
    );
}

function RadialGaugeExample({ variant }: { variant: RadialGaugeVariant }) {
    const size = variant.basic ? 216 : 252;

    return (
        <div
            className="k-gauge"
            data-figma-component="Radial Gauge"
            data-figma-variant={`Type=${variant.type}`}
            data-figma-name={`Type=${variant.type}`}
            role="img"
            aria-label={`Radial Gauge, ${variant.type}`}
            style={{ width: size, height: size }}
        >
            <RadialDrawing basic={variant.basic} flat={variant.flat} />
        </div>
    );
}

export default function RadialGaugeFigmaPage() {
    return (
        <Page name="Radial Gauge page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Frame
                        name="components-chip-schematic"
                        aria-hidden="true"
                        data-figma-hidden=""
                        data-figma-fill="--kendo-color-base"
                        hidden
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
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Radial Gauge</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            data-figma-hidden=""
                            aria-hidden="true"
                            hidden
                            href="https://www.telerik.com/kendo-react-ui/components/charts/"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                width: 'fit-content',
                                textDecoration: 'underline',
                            }}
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
                        </a>
                        <p data-figma-name="Description" data-figma-hidden="" aria-hidden="true" hidden>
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

            <ComponentSet name="Radial Gauge" layout="grid" columns={3} gap={32} padding={24} align="start">
                {variants.map((variant) => (
                    <Example key={variant.type} label={variant.caption}>
                        <RadialGaugeExample variant={variant} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
