import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Tooltip } from '../../../src/tooltip';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type Series = 'A' | 'B' | 'C' | 'D' | 'E' | 'F';
type BubbleState = 'Normal' | 'Hover';
type BubblePoint = {
    series: Series;
    x: number;
    y: number;
    diameter: number;
    state?: BubbleState;
};

const seriesColors: Series[] = [ 'A', 'B', 'C', 'D', 'E', 'F' ];
const states: BubbleState[] = [ 'Normal', 'Hover' ];

const bubblePoints: BubblePoint[] = [
    { series: 'F', x: 132, y: 160.5, diameter: 32 },
    { series: 'F', x: 140, y: 200.5, diameter: 14 },
    { series: 'F', x: 96, y: 196.5, diameter: 35 },
    { series: 'F', x: 90, y: 204.5, diameter: 32 },
    { series: 'F', x: 85, y: 230, diameter: 2 },
    { series: 'F', x: 77, y: 216.5, diameter: 7 },
    { series: 'F', x: 170, y: 172.5, diameter: 7 },
    { series: 'F', x: 167, y: 185.5, diameter: 2 },
    { series: 'C', x: 438, y: 116.5, diameter: 18 },
    { series: 'C', x: 393, y: 137.5, diameter: 19 },
    { series: 'C', x: 308, y: 196.5, diameter: 41 },
    { series: 'C', x: 328, y: 169.5, diameter: 23 },
    { series: 'D', x: 71, y: 120.5, diameter: 30 },
    { series: 'D', x: 169, y: 196.5, diameter: 33, state: 'Hover' },
    { series: 'D', x: 162, y: 238.5, diameter: 10 },
    { series: 'D', x: 119, y: 242.5, diameter: 13 },
    { series: 'D', x: 147, y: 255.5, diameter: 31 },
    { series: 'D', x: 211, y: 105, diameter: 136 },
    { series: 'A', x: 399, y: 65.5, diameter: 46 },
    { series: 'A', x: 262, y: 140.5, diameter: 20 },
    { series: 'A', x: 209, y: 114.5, diameter: 11 },
    { series: 'A', x: 202, y: 100.5, diameter: 8 },
    { series: 'A', x: 218, y: 79.5, diameter: 19 },
    { series: 'E', x: 101, y: 154.5, diameter: 13 },
    { series: 'E', x: 148, y: 167.5, diameter: 37 },
    { series: 'E', x: 277, y: 162, diameter: 26 },
    { series: 'E', x: 206, y: 129, diameter: 34 },
    { series: 'E', x: 319, y: 134, diameter: 44 },
    { series: 'E', x: 109, y: 73, diameter: 60 },
    { series: 'B', x: 48, y: 133.5, diameter: 42 },
    { series: 'B', x: 140, y: 100.5, diameter: 47 },
    { series: 'B', x: 185, y: 46.5, diameter: 23 },
    { series: 'B', x: 170, y: 72.5, diameter: 9 },
    { series: 'B', x: 92, y: 52, diameter: 57 },
];

const horizontalGrid = [ 9.5, 50.643, 91.786, 132.929, 174.071, 215.214, 256.357, 297.5 ];
const verticalGrid = [ 21.5, 140.5, 260, 379.5, 499 ];
const horizontalLabels = [
    { text: '0', x: 19, width: 9 },
    { text: '5', x: 132, width: 9 },
    { text: '10', x: 245, width: 16 },
    { text: '15', x: 365, width: 16 },
    { text: '20', x: 485, width: 18 },
];
const verticalLabels = [
    { text: '35', y: 4, width: 14 },
    { text: '30', y: 44.857, width: 14 },
    { text: '25', y: 85.714, width: 14 },
    { text: '20', y: 126.571, width: 14 },
    { text: '15', y: 167.429, width: 14 },
    { text: '10', y: 208.286, width: 14 },
    { text: '5', y: 249.143, width: 14 },
    { text: '0', y: 290, width: 14 },
];

const tokenForSeries = (series: Series) => `var(--kendo-color-series-${series.toLowerCase()})`;

function BubbleShape({
    seriesColor,
    state,
    identity,
    size = 60,
}: {
    seriesColor: Series;
    state: BubbleState;
    identity: 'define' | 'instance' | 'component' | 'none';
    size?: number;
}) {
    const identityAttributes = identity === 'define'
        ? { 'data-figma-define': '_Base Bubble' }
        : identity === 'instance'
            ? { 'data-figma-instance': '_Base Bubble' }
            : identity === 'component'
                ? { 'data-figma-component': '_Base Bubble' }
                : {};
    const hiddenOverlayAttributes = state === 'Normal' && (identity === 'define' || identity === 'instance')
        ? { 'data-figma-hidden': '', 'aria-hidden': 'true' as const }
        : {};

    return (
        <div
            {...identityAttributes}
            data-figma-name="_Base Bubble"
            style={{ position: 'relative', width: size, height: size }}
        >
            <div
                data-figma-name="Ellipse"
                style={{
                    width: '100%',
                    height: '100%',
                    borderRadius: '50%',
                    backgroundColor: tokenForSeries(seriesColor),
                    opacity: 0.3,
                }}
            />
            <div
                data-figma-name="Hover Overlay"
                {...hiddenOverlayAttributes}
                style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: '50%',
                    backgroundColor: state === 'Hover' ? tokenForSeries(seriesColor) : 'var(--kendo-color-surface-alt)',
                    visibility: state === 'Normal' ? 'hidden' : undefined,
                }}
            />
        </div>
    );
}

function BubbleVariant({
    seriesColor,
    state,
}: {
    seriesColor: Series;
    state: BubbleState;
}) {
    const variant = `Series Color=Series ${seriesColor}, State=${state}`;
    const definesBase = seriesColor === 'A' && state === 'Normal';

    return (
        <div
            data-figma-component="Bubble"
            data-figma-variant={variant}
            data-figma-name="Bubble"
            style={{ position: 'relative', width: 60, height: 60 }}
        >
            <BubbleShape
                seriesColor={seriesColor}
                state={state}
                identity={definesBase ? 'define' : 'instance'}
            />
        </div>
    );
}

function AxisLabel({
    text,
    x,
    y,
    width,
    align,
}: {
    text: string;
    x: number;
    y: number;
    width: number;
    align: 'center' | 'right';
}) {
    return (
        <div
            data-figma-instance="Axis Label"
            data-figma-name="Axis Label"
            style={{
                position: 'absolute',
                left: x,
                top: y,
                width,
                height: 14,
                color: 'var(--kendo-color-on-app-surface)',
                fontFamily: 'Inter',
                fontSize: 14,
                lineHeight: '14px',
                textAlign: align,
                whiteSpace: 'nowrap',
            }}
        >
            <span data-figma-name="Label" data-figma-text="Label">{text}</span>
        </div>
    );
}

function BubbleChartTooltip({
    seriesColor,
    value,
    x,
    y,
}: {
    seriesColor: Series;
    value: string;
    x: number;
    y: number;
}) {
    return (
        <div
            data-figma-instance="Tooltip"
            data-figma-instance-variant="Closable=false, Callout=false, Callout Position=NA"
            data-figma-name="Tooltip"
            style={{ position: 'absolute', left: x, top: y, display: 'inline-block' }}
        >
            <div
                data-figma-instance="_Base Tooltip"
                data-figma-name="_Base Tooltip"
                style={{ position: 'relative', display: 'inline-block' }}
            >
                <Tooltip
                    id={`chart-bubble-tooltip-${seriesColor}`}
                    className="k-chart-tooltip"
                    content={value}
                    style={{
                        position: 'relative',
                        ...(seriesColor === 'B' ? { backgroundColor: tokenForSeries(seriesColor) } : {}),
                    }}
                />
            </div>
        </div>
    );
}

function BubbleChart() {
    return (
        <Chart
            data-figma-component="Bubble Chart"
            data-figma-name="Bubble Chart"
            style={{ position: 'relative', width: 503, height: 318 }}
        >
            <div
                data-figma-name="Bubble Chart Slot"
                style={{ position: 'absolute', inset: 0, width: 503, height: 318 }}
            >
                {horizontalGrid.map((y) => (
                    <div
                        key={`horizontal-${y}`}
                        data-figma-instance="Axis"
                        data-figma-instance-variant="Type=Category"
                        data-figma-name="Axis X"
                        style={{
                            position: 'absolute',
                            left: 21.5,
                            top: y,
                            width: 475,
                            height: 1,
                            backgroundColor: 'var(--kendo-color-border)',
                            opacity: 0.35,
                        }}
                    />
                ))}
                {verticalGrid.map((x) => (
                    <div
                        key={`vertical-${x}`}
                        data-figma-instance="Axis"
                        data-figma-instance-variant="Type=Value"
                        data-figma-name="Axis Y"
                        style={{
                            position: 'absolute',
                            left: x,
                            top: 9.5,
                            width: 1,
                            height: 287,
                            backgroundColor: 'var(--kendo-color-border)',
                            opacity: 0.35,
                        }}
                    />
                ))}
                {[ 22, 141, 260, 379, 498 ].map((x) => (
                    <div
                        key={`tick-${x}`}
                        data-figma-instance="Axis"
                        data-figma-instance-variant="Type=Value"
                        data-figma-name="Axis Y"
                        style={{
                            position: 'absolute',
                            left: x,
                            top: 303,
                            width: 1,
                            height: 5,
                            backgroundColor: 'var(--kendo-color-border)',
                            opacity: 0.35,
                        }}
                    />
                ))}
                {horizontalLabels.map(({ text, x, width }) => (
                    <AxisLabel key={`category-${text}`} text={text} x={x} y={304} width={width} align="center" />
                ))}
                {verticalLabels.map(({ text, y, width }, index) => (
                    <AxisLabel key={`value-${index}`} text={text} x={0} y={y} width={width} align="right" />
                ))}
                {bubblePoints.map((point, index) => {
                    const state = point.state || 'Normal';

                    return (
                        <div
                            key={`${point.series}-${index}`}
                            data-figma-instance="Bubble"
                            data-figma-instance-variant={`Series Color=Series ${point.series}, State=${state}`}
                            data-figma-name="Bubble"
                            style={{
                                position: 'absolute',
                                left: point.x,
                                top: point.y,
                                width: point.diameter,
                                height: point.diameter,
                            }}
                        >
                            <BubbleShape
                                seriesColor={point.series}
                                state={state}
                                identity="instance"
                                size={point.diameter}
                            />
                        </div>
                    );
                })}
                <svg
                    data-figma-name="Cursor"
                    aria-hidden="true"
                    width="35"
                    height="35"
                    viewBox="0 0 35 35"
                    style={{ position: 'absolute', left: 180, top: 207, overflow: 'visible' }}
                >
                    <path
                        data-figma-name="Pointer"
                        d="M13 10.814V25.19l3.23-3.78 3.8 8.15 2.26-1.05-3.78-8.14 7.07-.02z"
                        fill="var(--kendo-color-on-app-surface)"
                        stroke="var(--kendo-color-app-surface)"
                        strokeWidth="0.5"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
            <BubbleChartTooltip seriesColor="B" value="52.4" x={149} y={23.5} />
            <BubbleChartTooltip seriesColor="D" value="28.5" x={197.5} y={170.5} />
        </Chart>
    );
}

function BubbleHeader() {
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
                    <h1 data-figma-name="Title">Bubble</h1>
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
                            data-figma-name="Icon"
                            data-figma-instance="hyperlink-open"
                            data-figma-instance-variant="Style=Outline"
                            data-figma-swap="Instance"
                            style={{ width: 24, height: 24, flex: '0 0 24px' }}
                        />
                        <span data-figma-name="Label" data-figma-text="Documentation">Documentation</span>
                    </Row>
                    <p data-figma-name="Description">
                        The Bubble chart represents each point by a bubble, with the size of the bubble indicating an additional data dimension.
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

export default function ChartBubblePage() {
    return (
        <Page name="Bubble page" gap={96}>
            <BubbleHeader />
            <LayoutGrid name="Bubble examples" columns={1} gap={64} align="start">
                <ComponentSet name="Bubble" layout="grid" columns={6} gap={40}>
                    {states.flatMap((state) => seriesColors.map((seriesColor) => (
                        <Example key={`${seriesColor}-${state}`} label={`Series ${seriesColor} / ${state}`}>
                            <BubbleVariant seriesColor={seriesColor} state={state} />
                        </Example>
                    )))}
                </ComponentSet>
                <Row name="Bubble standalone components" gap={64} align="start">
                    <Example label="_Base Bubble">
                        <BubbleShape seriesColor="A" state="Normal" identity="component" />
                    </Example>
                    <Example label="Bubble Chart" gap={16}>
                        <BubbleChart />
                    </Example>
                </Row>
            </LayoutGrid>
        </Page>
    );
}
