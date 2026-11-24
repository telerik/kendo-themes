import type { ReactNode } from 'react';
import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Tooltip } from '../../../src/tooltip';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type RadarType = 'Default' | 'Area' | 'Column';

const categoryLabels = [
    { text: '315', x: 35, y: 36, width: 21 },
    { text: '270', x: 0, y: 121, width: 21 },
    { text: '225', x: 35, y: 207, width: 21 },
    { text: '180', x: 125, y: 242, width: 21 },
    { text: '135', x: 213, y: 209, width: 21 },
    { text: '90', x: 248, y: 121, width: 14 },
    { text: '45', x: 213.5, y: 36, width: 14 },
    { text: '0', x: 131.5, y: 0, width: 7 },
];

const valueLabels = [
    { text: '50', x: -4, y: 0, width: 18 },
    { text: '40', x: -4, y: 21, width: 18 },
    { text: '30', x: -4, y: 42, width: 18 },
    { text: '20', x: -4, y: 63, width: 18 },
    { text: '10', x: -2, y: 84, width: 16 },
    { text: '0', x: 5, y: 105, width: 9 },
];

const angleValues = [ 0, 45, 90, 135, 180, 225, 270, 315 ];
const defaultPointCenters = [
    [ 135, 106 ],
    [ 167, 97 ],
    [ 200, 128 ],
    [ 151, 144 ],
    [ 134, 216 ],
    [ 119, 144 ],
    [ 111, 128 ],
    [ 73, 66 ],
];

const textStyle = {
    fontFamily: 'var(--kendo-font-family)',
    fontSize: 'var(--kendo-font-size-sm)',
    fontWeight: 'var(--kendo-font-weight-normal)',
    letterSpacing: 'var(--kendo-letter-spacing)',
    fill: 'var(--kendo-color-on-app-surface)',
};

function polarPoint(centerX: number, centerY: number, radius: number, angle: number) {
    const radians = angle * Math.PI / 180;
    return [
        centerX + Math.sin(radians) * radius,
        centerY - Math.cos(radians) * radius,
    ];
}

function pointString(points: number[][]) {
    return points.map(([ x, y ]) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ');
}

function seriesPoints(values: number[], centerX: number, centerY: number, radius: number) {
    return values.map((value, index) =>
        polarPoint(centerX, centerY, radius * value / 50, angleValues[index]));
}

function AxisGrid({ x }: { x: number }) {
    const center = 109;
    const outerRadius = 109;

    return (
        <g transform={`translate(${x} 19)`} data-figma-name="Axis / Radar">
            <g data-figma-name="Y-Grid-Lines">
                {[ 10, 20, 30, 40, 50 ].map((value) => (
                    <polygon
                        key={value}
                        data-figma-name="Axis Value"
                        points={pointString(angleValues.map((angle) =>
                            polarPoint(center, center, outerRadius * value / 50, angle)))}
                        fill="none"
                        stroke="var(--kendo-color-border)"
                        strokeWidth={1}
                    />
                ))}
            </g>
            <g data-figma-name="Polar Axis">
                {angleValues.map((angle) => {
                    const [ x2, y2 ] = polarPoint(center, center, outerRadius, angle);
                    return (
                        <line
                            key={angle}
                            data-figma-name="Axis Category"
                            x1={center}
                            y1={center}
                            x2={x2}
                            y2={y2}
                            stroke="var(--kendo-color-border)"
                            strokeWidth={1}
                        />
                    );
                })}
            </g>
        </g>
    );
}

function AxisLabels({ valueOffset = 0, showValues = true }: { valueOffset?: number; showValues?: boolean }) {
    return (
        <g data-figma-name="Axis Labels" style={textStyle}>
            {categoryLabels.map(({ text, x, y, width }) => (
                <text
                    key={`category-${text}`}
                    data-figma-name="Axis Label"
                    x={valueOffset + x + width / 2}
                    y={y + 11}
                    textAnchor="middle"
                >
                    {text}
                </text>
            ))}
            {showValues && valueLabels.map(({ text, x, y, width }) => (
                <text
                    key={`value-${text}`}
                    data-figma-name="Axis Label"
                    x={117 + valueOffset + x + width / 2}
                    y={14.5 + y + 11}
                    textAnchor="middle"
                >
                    {text}
                </text>
            ))}
        </g>
    );
}

interface HiddenLayerProps {
    name: string;
    left: number;
    top: number;
    width: number;
    height: number;
    property?: string;
    children?: ReactNode;
}

function HiddenLayer({ name, left, top, width, height, property, children }: HiddenLayerProps) {
    return (
        <span
            data-figma-name={name}
            {...(property ? { 'data-figma-bool': property } : {})}
            data-figma-hidden=""
            aria-hidden="true"
            style={{
                boxSizing: 'border-box',
                display: 'block',
                position: 'absolute',
                left,
                top,
                width,
                height,
                visibility: 'hidden',
            }}
        >
            {children}
        </span>
    );
}

function TooltipHiddenAncestry() {
    return (
        <div
            data-figma-name="_Base Tooltip"
            aria-hidden="true"
            style={{
                position: 'absolute',
                left: 175,
                top: 61,
                width: 38,
                height: 32,
                pointerEvents: 'none',
            }}
        >
            <div
                data-figma-name="Tooltip"
                style={{ position: 'absolute', inset: 0, width: 38, height: 32 }}
            >
                <div
                    data-figma-name="Content"
                    style={{ position: 'absolute', left: 10, top: 6, width: 18, height: 20 }}
                >
                    <HiddenLayer
                        name="Tooltip Title"
                        property="Show Tooltip Title"
                        left={0}
                        top={0}
                        width={98}
                        height={18}
                    >
                        Tooltip Title
                    </HiddenLayer>
                </div>
                <HiddenLayer
                    name="Close Button"
                    property="Show Close Button"
                    left={68}
                    top={8}
                    width={16}
                    height={16}
                >
                    <Icon
                        icon="x"
                        data-figma-name="x"
                        style={{ display: 'block', width: '100%', height: '100%' }}
                    />
                </HiddenLayer>
            </div>
            <HiddenLayer name="Top Callout" property="Show Top Callout" left={13} top={-6} width={12} height={6} />
            <HiddenLayer name="Bottom Callout" property="Show Bottom Callout" left={25} top={38} width={12} height={6} />
            <HiddenLayer name="Left Callout" property="Show Left Callout" left={-6} top={22} width={12} height={6} />
            <HiddenLayer name="Right Callout" property="Show Right Callout" left={44} top={10} width={12} height={6} />
        </div>
    );
}

function AreaSeries() {
    const first = seriesPoints([ 45, 30, 35, 20, 30, 35, 28, 40 ], 136, 128, 109);
    const second = seriesPoints([ 36, 35, 42, 28, 21, 30, 36, 33 ], 136, 128, 109);

    return (
        <g data-figma-name="Series">
            <polygon
                data-figma-name="Series A"
                points={pointString(first)}
                fill="var(--kendo-color-series-a)"
                fillOpacity={0.3}
            />
            <polygon
                data-figma-name="Series D"
                points={pointString(second)}
                fill="var(--kendo-color-series-d)"
                fillOpacity={0.3}
            />
        </g>
    );
}

function RadarColumnSeries() {
    const bars = [
        '134,128 57,51 134,19',
        '134,128 180,82 201,128',
        '134,128 152,146 134,153',
        '134,128 46,128 72,190',
    ];

    return (
        <g data-figma-name="Series">
            {bars.map((points, index) => (
                <polygon
                    key={index}
                    data-figma-name="Path"
                    points={points}
                    fill="var(--kendo-color-primary)"
                />
            ))}
        </g>
    );
}

function ChartLegendLabel({ y, color, hiddenColor }: { y: number; color: string; hiddenColor: string }) {
    return (
        <g transform={`translate(274 ${y})`} data-figma-name="Chart Legend Label">
            <g transform="translate(0 5.5)" data-figma-name="Marker">
                <line x1={0} y1={1.5} x2={15} y2={1.5} stroke={color} strokeWidth={3} />
                <rect
                    data-figma-name="Square Color Marker"
                    data-figma-hidden=""
                    aria-hidden="true"
                    x={0}
                    y={0}
                    width={15}
                    height={15}
                    fill={hiddenColor}
                    style={{ visibility: 'hidden' }}
                />
            </g>
            <text data-figma-name="Legend Label" x={23} y={11} style={textStyle}>
                Legend Label
            </text>
        </g>
    );
}

function RadarFigure({
    type,
    width,
    gridX = 25,
    labelOffset = 0,
}: {
    type: RadarType;
    width: number;
    gridX?: number;
    labelOffset?: number;
}) {
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            data-figma-name="Radar Chart Data"
            viewBox={`0 0 ${width} 256`}
            style={{ display: 'block', width: '100%', height: '100%' }}
        >
            <AxisGrid x={gridX} />
            <AxisLabels valueOffset={labelOffset} showValues={type !== 'Column'} />
            {type === 'Default' && (
                <g data-figma-name="Chart">
                    <polyline
                        data-figma-name="Series A"
                        points={pointString([ ...defaultPointCenters, defaultPointCenters[0] ])}
                        fill="none"
                        stroke="var(--kendo-color-series-d)"
                        strokeWidth={2}
                    />
                    {defaultPointCenters.map(([ cx, cy ], index) => (
                        <g
                            key={index}
                            data-figma-name="Chart Circle"
                            data-radar-state={index === 1 ? 'Hover' : 'Normal'}
                        >
                            <circle
                                cx={cx}
                                cy={cy}
                                r={5}
                                fill={index === 1 ? 'var(--kendo-color-series-d)' : 'var(--kendo-color-surface-alt)'}
                                stroke={index === 1 ? 'var(--kendo-color-surface-alt)' : 'var(--kendo-color-series-d)'}
                                strokeWidth={2}
                            />
                        </g>
                    ))}
                    <g transform="translate(156 89)" data-figma-name="Cursor">
                        <path
                            transform="translate(13 10.814)"
                            d="M0 0V14L3.2 10.4L5.4 15.1L7.8 14L5.7 9.4L9.2 9.4Z"
                            fill="var(--kendo-color-on-app-surface)"
                            stroke="var(--kendo-color-surface-alt)"
                            strokeWidth={1}
                            strokeLinejoin="round"
                        />
                    </g>
                </g>
            )}
            {type === 'Area' && (
                <>
                    <AreaSeries />
                    <ChartLegendLabel
                        y={110}
                        color="var(--kendo-color-series-a)"
                        hiddenColor="var(--kendo-color-series-f)"
                    />
                    <ChartLegendLabel
                        y={131}
                        color="var(--kendo-color-series-d)"
                        hiddenColor="var(--kendo-color-series-f)"
                    />
                </>
            )}
            {type === 'Column' && <RadarColumnSeries />}
        </svg>
    );
}

function RadarTooltip() {
    return (
        <Tooltip
            data-figma-name="Tooltip"
            className="radar-chart-tooltip"
            content={<span data-figma-name="Content" data-figma-text="Text">20</span>}
            style={{
                position: 'absolute',
                left: 175,
                top: 61,
                backgroundColor: 'var(--kendo-color-series-d)',
                color: 'var(--kendo-color-surface-alt)',
            }}
        />
    );
}

function RadarExample({
    type,
    width,
    gridX,
    labelOffset = 0,
}: {
    type: RadarType;
    width: number;
    gridX: number;
    labelOffset?: number;
}) {
    return (
        <div
            data-figma-component="Radar Chart"
            data-figma-variant={`Type=${type}`}
            data-figma-name="Radar Chart Slot"
            style={{
                position: 'relative',
                width: `${width}px`,
                height: '256px',
                overflow: 'visible',
            }}
        >
            <Chart
                data-figma-name="Chart"
                aria-label={`Radar Chart, ${type} example`}
                ariaRoleDescription="Radar chart"
                style={{ position: 'relative', width: '100%', height: '100%' }}
            >
                <RadarFigure type={type} width={width} gridX={gridX} labelOffset={labelOffset} />
                {type === 'Default' && <RadarTooltip />}
            </Chart>
            {type === 'Default' && <TooltipHiddenAncestry />}
        </div>
    );
}

function RadarHeader() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader
                name="Figma Header"
                data-figma-instance="Figma Header"
                gap={64}
                align="start"
                style={{ paddingBottom: 0, borderBottom: 0, position: 'relative' }}
            >
                <Frame
                    name="components-radar-schematic"
                    aria-hidden="true"
                    data-figma-hidden=""
                    data-figma-fill="--kendo-color-base"
                    style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        width: 348.5,
                        height: 266,
                        boxSizing: 'border-box',
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                        visibility: 'hidden',
                        pointerEvents: 'none',
                    }}
                />
                <Column
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1 data-figma-name="Title">Radar</h1>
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
                        The Radar chart displays multivariate data in a circular format, with each variable represented by a different axis starting from the same point.
                    </p>
                </Column>
            </PageHeader>
            <Frame
                name="Figma Separator"
                data-figma-instance="Figma Separator"
                data-figma-stroke="--kendo-color-border-alt"
                data-figma-stroke-weight="2"
                data-figma-stretch=""
                style={{
                    width: '100%',
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                }}
            />
        </Column>
    );
}

export default function RadarChartPage() {
    return (
        <Page name="Radar page" gap={96}>
            <RadarHeader />
            <ComponentSet name="Radar Chart" layout="grid" columns={3} gap={40}>
                <Example label="Radar">
                    <RadarExample type="Default" width={262} gridX={25} />
                </Example>
                <Example label="Radar Area Chart">
                    <RadarExample type="Area" width={387} gridX={27} labelOffset={2} />
                </Example>
                <Example label="Radar Column">
                    <RadarExample type="Column" width={262} gridX={25} />
                </Example>
            </ComponentSet>
        </Page>
    );
}
