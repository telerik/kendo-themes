import type { ReactNode } from 'react';
import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type SeriesColor = '--kendo-color-series-a' | '--kendo-color-series-d';
type SparklineType = 'Multiple Series' | 'Single Series' | 'Stroked';

const multipleSeriesA = [ 20, 19, 17, 16, 13, 12, 9, 8, 9, 11, 12, 16, 18, 19, 18, 20, 22 ];
const multipleSeriesD = [ 17, 16, 15, 13, 13, 15, 17, 16, 14, 12, 11, 9, 8, 10, 13, 15, 14 ];
const singleSeries = [ 17, 15, 14, 12, 11, 10, 8, 6, 7, 10, 13, 15, 14, 12, 11, 8, 6 ];
const strokedValues = [
    16.316, 17.823, 18.845, 19.463, 20.661, 21.371, 20.661, 19.463, 18.845, 17.823, 18.845,
    20.661, 24.527, 22.754, 22.753, 23.867, 24.527, 24.527, 25.191, 20.661, 25.191, 21.371,
    23.462, 24.527, 24.527, 23.866, 25.191, 23.462, 19.463, 19.463, 15.306, 12.6, 8.158,
];

function linePath(values: number[], width: number) {
    const lastIndex = values.length - 1;
    return values.map((value, index) => {
        const x = Number((index * width / lastIndex).toFixed(2));
        return `${index === 0 ? 'M' : 'L'} ${x} ${value}`;
    }).join(' ');
}

function areaPath(values: number[], width: number, height: number) {
    return `${linePath(values, width)} L ${width} ${height} L 0 ${height} Z`;
}

function AreaSeries({
    name,
    color,
    values,
    width,
    height,
    left = 0,
    top = 0,
    fillOpacity,
}: {
    name: string;
    color: SeriesColor;
    values: number[];
    width: number;
    height: number;
    left?: number;
    top?: number;
    fillOpacity: number;
}) {
    const line = linePath(values, width);
    const svgStyle = { position: 'absolute' as const, left: 0, top: 0, display: 'block', width: '100%', height: '100%' };

    return (
        <div
            data-figma-name={name}
            style={{ position: 'absolute', left, top, width, height }}
        >
            <svg
                data-figma-name={`${name} - Background`}
                data-figma-color={color}
                aria-hidden="true"
                viewBox={`0 0 ${width} ${height}`}
                style={svgStyle}
            >
                <path d={areaPath(values, width, height)} fill={`var(${color})`} fillOpacity={fillOpacity} stroke="none" />
            </svg>
            <svg
                data-figma-name={`${name} - Stroke`}
                data-figma-color={color}
                aria-hidden="true"
                viewBox={`0 0 ${width} ${height}`}
                style={svgStyle}
            >
                <path d={line} fill="none" stroke={`var(${color})`} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        </div>
    );
}

function Cursor({ left, top }: { left: number; top: number }) {
    return (
        <div
            data-figma-name="Cursor"
            data-figma-sizing="fixed,fixed"
            aria-hidden="true"
            style={{ position: 'absolute', left, top, width: 35, height: 35, pointerEvents: 'none' }}
        >
            <svg
                data-figma-name="Pointer"
                data-figma-color="--kendo-color-on-app-surface"
                aria-hidden="true"
                viewBox="0 0 8.165 14.376"
                style={{ position: 'absolute', left: 13, top: 10.814, display: 'block', width: 8.165, height: 14.376 }}
            >
                <path
                    d="M.5 .5V12.8l2.7-2.7 2.5 4 1.6-.9-2.5-4.5H8Z"
                    fill="var(--kendo-color-on-app-surface)"
                    stroke="var(--kendo-color-app-surface)"
                    strokeWidth="1"
                    strokeLinejoin="round"
                />
            </svg>
        </div>
    );
}

function TooltipValue({ left }: { left: number }) {
    return (
        <div
            data-figma-name="Tooltip"
            className="k-chart-tooltip"
            style={{
                position: 'absolute',
                zIndex: 1,
                left,
                top: 3,
                backgroundColor: 'var(--kendo-color-series-a)',
                borderColor: 'var(--kendo-color-series-a)',
                borderWidth: '1px',
                opacity: 1,
            }}
        >
            <span>20</span>
        </div>
    );
}

function SparklineSlot({ children }: { children: ReactNode }) {
    return (
        <div
            data-figma-name="Sparkline Slot"
            data-figma-slot="Sparkline Slot"
            style={{ position: 'relative', width: '100%', height: '100%' }}
        >
            {children}
        </div>
    );
}

function SparklineVariant({
    type,
    width,
    height,
    children,
}: {
    type: SparklineType;
    width: number;
    height: number;
    children: ReactNode;
}) {
    return (
        <Chart
            ariaRoleDescription="Sparkline"
            data-figma-component="Sparkline"
            data-figma-variant={`Type=${type}`}
            style={{ position: 'relative', width, height }}
        >
            <SparklineSlot>{children}</SparklineSlot>
        </Chart>
    );
}

function LegendLabel({ color }: { color: SeriesColor }) {
    return (
        <div
            data-figma-name="Chart Legend Label"
            style={{ display: 'flex', alignItems: 'center', gap: 8, width: 113, height: 14 }}
        >
            <div data-figma-name="Marker" style={{ display: 'flex', alignItems: 'center', width: 15, height: 14 }}>
                <span
                    className="k-chart-shared-tooltip-marker"
                    data-figma-name="Color Marker"
                    data-figma-fill={color}
                    style={{ display: 'block', width: 15, height: 3, flex: 'none', backgroundColor: `var(${color})` }}
                />
            </div>
            <div data-figma-name="Text" style={{ width: 90, height: 14 }}>
                <span
                    data-figma-name="Legend Label"
                    data-figma-color="--kendo-color-on-app-surface"
                    style={{ display: 'block', fontFamily: 'Inter', fontSize: 12, fontWeight: 400, lineHeight: '14px', whiteSpace: 'nowrap' }}
                >
                    Legend Label
                </span>
            </div>
        </div>
    );
}

function MultipleSeries() {
    return (
        <SparklineVariant type="Multiple Series" width={129} height={98}>
            <div
                className="k-chart-shared-tooltip"
                data-figma-name="Shared Tooltip"
                data-figma-fill="--kendo-color-surface"
                data-figma-stroke="--kendo-color-border 35%"
                data-figma-stroke-weight="1"
                style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    boxSizing: 'border-box',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    width: 129,
                    height: 48,
                    padding: '7px 8px',
                    border: 0,
                    borderRadius: 6,
                    outline: '1px solid color-mix(in srgb, var(--kendo-color-border) 35%, transparent)',
                    outlineOffset: '-1px',
                    backgroundColor: 'var(--kendo-color-surface)',
                }}
            >
                <LegendLabel color="--kendo-color-series-a" />
                <LegendLabel color="--kendo-color-series-d" />
            </div>
            <div data-figma-name="Chart" style={{ position: 'absolute', left: 1, top: 57, width: 127, height: 24 }}>
                <AreaSeries
                    name="Series A"
                    color="--kendo-color-series-a"
                    values={multipleSeriesA}
                    width={127}
                    height={23}
                    top={1}
                    fillOpacity={0.302}
                />
                <AreaSeries
                    name="Series D"
                    color="--kendo-color-series-d"
                    values={multipleSeriesD}
                    width={127}
                    height={17.2}
                    top={6.9}
                    fillOpacity={0.302}
                />
            </div>
            <Cursor left={54} top={63} />
        </SparklineVariant>
    );
}

function SingleSeries() {
    return (
        <SparklineVariant type="Single Series" width={127} height={76}>
            <div data-figma-name="Chart" style={{ position: 'absolute', left: 0, top: 34, width: 127, height: 25 }}>
                <AreaSeries
                    name="Series A"
                    color="--kendo-color-series-d"
                    values={singleSeries}
                    width={127}
                    height={25}
                    fillOpacity={0.3}
                />
            </div>
            <TooltipValue left={66} />
            <Cursor left={54} top={41} />
        </SparklineVariant>
    );
}

function StrokedSeries() {
    return (
        <SparklineVariant type="Stroked" width={130} height={76}>
            <div data-figma-name="Chart" style={{ position: 'absolute', left: 1, top: 33.7, width: 128, height: 25.48 }}>
                <div data-figma-name="Stroked" style={{ position: 'absolute', left: 0, top: 0, width: 128, height: 25.191 }}>
                    <svg
                        data-figma-name="Stroke"
                        data-figma-color="--kendo-color-series-a"
                        aria-hidden="true"
                        viewBox="0 0 128 25.191"
                        style={{ display: 'block', width: 128, height: 25.191, overflow: 'visible' }}
                    >
                        {strokedValues.map((value, index) => {
                            const x = index * 4;
                            return (
                                <line
                                    key={index}
                                    x1={x}
                                    y1={25.191 - value}
                                    x2={x}
                                    y2={25.191}
                                    stroke="var(--kendo-color-series-a)"
                                    strokeWidth="2"
                                />
                            );
                        })}
                    </svg>
                </div>
            </div>
            <TooltipValue left={69} />
            <Cursor left={57} top={41} />
        </SparklineVariant>
    );
}

function Documentation() {
    return (
        <Row
            name="Documentation"
            gap={8}
            align="center"
            data-figma-color="--kendo-color-secondary"
            data-figma-sizing="hug,hug"
            style={{
                height: 28,
                fontSize: 20,
                lineHeight: 1.42,
                textTransform: 'uppercase',
                textDecoration: 'underline',
                color: 'var(--kendo-color-secondary)',
            }}
        >
            <Icon
                icon="hyperlink-open"
                size="small"
                data-figma-name="Icon"
                data-figma-instance="hyperlink-open"
                data-figma-instance-variant="Style=Outline"
                aria-hidden="true"
                style={{ width: 24, height: 24 }}
            />
            <span data-figma-name="Label" data-figma-text="DOCUMENTATION">
                DOCUMENTATION
            </span>
        </Row>
    );
}

function Header() {
    return (
        <Column name="Header and separator" gap={32} style={{ width: '100%' }}>
            <PageHeader
                name="Figma Header"
                gap={64}
                align="center"
                data-figma-instance="Figma Header"
                style={{ width: '100%', paddingBottom: 0, borderBottom: 0 }}
            >
                <Column
                    name="Header text"
                    gap={24}
                    style={{
                        width: 1050,
                        fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                        color: 'var(--kendo-color-on-app-surface)',
                    }}
                >
                    <h1 data-figma-name="Title">Sparkline</h1>
                    <Documentation />
                    <p data-figma-name="Description">
                        The Sparkline chart is a minimalist line chart that shows the trend of data in a very compact space, often without axes or labels.
                    </p>
                </Column>
            </PageHeader>
            <Frame
                name="Figma Separator"
                data-figma-stroke="--kendo-color-border-alt 50%"
                data-figma-stroke-weight="2"
                data-figma-stretch=""
                style={{
                    width: '100%',
                    height: 2,
                    flex: 'none',
                    background: 'var(--kendo-color-border-alt)',
                    opacity: 0.5,
                }}
            />
        </Column>
    );
}

export default function SparklineFigmaPage() {
    return (
        <Page name="Sparkline page" padding={128} gap={128} style={{ width: 1306 }}>
            <Header />
            <Example label="Sparkline">
                <ComponentSet name="Sparkline" layout="row" gap={100} padding={19} align="end">
                    <MultipleSeries />
                    <SingleSeries />
                    <StrokedSeries />
                </ComponentSet>
            </Example>
        </Page>
    );
}
