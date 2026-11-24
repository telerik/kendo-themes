import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './chart-treemap.css';

type Paint = string | { r: number; g: number; b: number };

type TreemapTile = {
    label: string;
    barSeries: string;
    fill: Paint;
    x: number;
    y: number;
    width: number;
    height: number;
    labelColor: string;
    labelX: number;
    labelY: number;
    textX: number;
    textY: number;
};

type TreemapAxis = {
    type: 'Category' | 'Value';
    name: string;
    x1: number;
    y1: number;
    x2: number;
    y2: number;
};

type TreemapPanel = {
    name: string;
    x: number;
    y: number;
    headerWidth: number;
    headerHeight: number;
    heading: string;
    headingX: number;
    headingY: number;
    seriesName: string;
    seriesX: number;
    seriesY: number;
    tiles: TreemapTile[];
};

type TreemapVariant = {
    type: string;
    height: number;
    axes: TreemapAxis[];
    panels: TreemapPanel[];
};

const tile = (
    label: string,
    barSeries: string,
    fill: Paint,
    x: number,
    y: number,
    width: number,
    height: number,
    labelColor: string,
    labelX: number,
    labelY: number,
    textX: number,
    textY: number,
): TreemapTile => ({
    label,
    barSeries,
    fill,
    x,
    y,
    width,
    height,
    labelColor,
    labelX,
    labelY,
    textX,
    textY,
});

const channelValue = (value: number) => Number((value * 255).toFixed(3));
const paintValue = (fill: Paint) => typeof fill === 'string'
    ? `var(${fill})`
    : `rgb(${channelValue(fill.r)} ${channelValue(fill.g)} ${channelValue(fill.b)})`;

const variants: TreemapVariant[] = [
    {
        type: 'Series Colors',
        height: 311,
        axes: [
            { type: 'Category', name: 'Axis X', x1: 1.002, y1: 310.5, x2: 542, y2: 310.5 },
            { type: 'Category', name: 'Axis X', x1: 1.002, y1: 40, x2: 542, y2: 40 },
            { type: 'Value', name: 'Axis Y', x1: 350.646, y1: 0, x2: 350.646, y2: 309.5 },
            { type: 'Value', name: 'Axis Y', x1: 1.001, y1: 0, x2: 1.001, y2: 309.5 },
        ],
        panels: [
            {
                name: 'Chart 2',
                x: 349.645,
                y: 0,
                headerWidth: 192.355,
                headerHeight: 40,
                heading: 'Heading 2',
                headingX: 9,
                headingY: 9,
                seriesName: 'Series 2',
                seriesX: 1.002,
                seriesY: 39,
                tiles: [
                    tile('Series A', 'A', '--kendo-color-series-a', 0, 1, 102.189, 269.5, '--kendo-color-app-surface', 358.662, 43, -5.459, 0),
                    tile('Series B', 'B', '--kendo-color-series-b', 102.189, 1, 89.165, 74, '--kendo-color-app-surface', 460.851, 43, -5.459, 0),
                    tile('Series C', 'C', '--kendo-color-series-c', 102.189, 75, 89.165, 71, '--kendo-color-app-surface', 460.851, 119, -5.959, 0),
                    tile('Series D', 'D', '--kendo-color-series-d', 102.189, 146, 89.165, 62, '--kendo-color-app-surface', 461.852, 190, -5.959, 0),
                    tile('Series E', 'E', '--kendo-color-series-e', 102.189, 208, 68.126, 62.5, '--kendo-color-on-app-surface', 461.852, 252, -5.46, 0),
                    tile('Series F', 'F', '--kendo-color-series-f', 170.314, 208, 21.039, 62.5, '--kendo-color-app-surface', 527.974, 252, 0, 0),
                ],
            },
            {
                name: 'Chart 1',
                x: 0,
                y: 0,
                headerWidth: 350.647,
                headerHeight: 40,
                heading: 'Heading 1',
                headingX: 10,
                headingY: 9,
                seriesName: 'Series 1',
                seriesX: 1.002,
                seriesY: 40,
                tiles: [
                    tile('Series A', 'A', '--kendo-color-series-a', 0, 0, 174.322, 269.5, '--kendo-color-app-surface', 9.017, 43.36, -5.459, 0),
                    tile('Series B', 'B', '--kendo-color-series-b', 174.322, 0, 174.322, 72, '--kendo-color-app-surface', 182.337, 43.36, -5.459, 0),
                    tile('Series C', 'C', '--kendo-color-series-c', 174.322, 72, 174.322, 76, '--kendo-color-app-surface', 182.337, 116.36, -5.959, 0),
                    tile('Series D', 'D', '--kendo-color-series-d', 174.322, 148, 174.322, 76, '--kendo-color-app-surface', 184.34, 192.36, -5.959, 0),
                    tile('Series E', 'E', '--kendo-color-series-e', 174.322, 224, 97.179, 45.5, '--kendo-color-on-app-surface', 183.339, 267.36, -5.46, 0),
                    tile('Series F', 'F', '--kendo-color-series-f', 271.501, 224, 77.142, 45.5, '--kendo-color-app-surface', 279.516, 267.36, -5.46, 0),
                ],
            },
        ],
    },
    {
        type: 'Custom Colors',
        height: 310,
        axes: [
            { type: 'Category', name: 'Axis X', x1: 1, y1: 309.374, x2: 541, y2: 309.374 },
            { type: 'Category', name: 'Axis X', x1: 1, y1: 37.88, x2: 541, y2: 37.88 },
            { type: 'Value', name: 'Axis Y', x1: 349.5, y1: 37.878, x2: 349.5, y2: 309 },
        ],
        panels: [
            {
                name: 'Chart 2',
                x: 349,
                y: 38,
                headerWidth: 193,
                headerHeight: 39.85,
                heading: 'Heading 2',
                headingX: 9,
                headingY: 9,
                seriesName: 'Series 2',
                seriesX: 1,
                seriesY: 41,
                tiles: [
                    tile('Series A1', 'A', { r: 0.933, g: 0.565, b: 0.251 }, 0, 0, 103, 229.502, '--kendo-color-on-app-surface', 358, 81.837, -5, -0.026),
                    tile('Series B1', 'B', { r: 0.98, g: 0.8, b: 0.345 }, 103, 0, 88, 75.671, '--kendo-color-on-app-surface', 460, 81.837, -5, -0.026),
                    tile('Series C1', 'B', { r: 1, g: 0.882, b: 0.384 }, 103, 75.671, 88, 70.693, '--kendo-color-on-app-surface', 461, 157.555, -5.5, -0.026),
                    tile('Series D1', 'B', { r: 0.973, g: 0.925, b: 0.447 }, 103, 146.364, 88, 59.74, '--kendo-color-on-app-surface', 462, 228.292, -5.5, -0.026),
                    tile('Series E1', 'B', { r: 0.949, g: 0.933, b: 0.737 }, 103, 206.104, 88, 23.896, '--kendo-color-on-app-surface', 461, 289.066, -5, -0.026),
                ],
            },
            {
                name: 'Chart 1',
                x: 0,
                y: 0,
                headerWidth: 542,
                headerHeight: 39.87,
                heading: 'Heading 1',
                headingX: 9.5,
                headingY: 8,
                seriesName: 'Series 1',
                seriesX: 1,
                seriesY: 39,
                tiles: [
                    tile('Series A', 'A', { r: 0.784, g: 0.2, b: 0.141 }, 0, 0, 174, 269.498, '--kendo-color-app-surface', 10, 42.861, -5.5, -0.023),
                    tile('Series B', 'B', { r: 0.969, g: 0.302, b: 0.239 }, 174, 0.996, 174, 73.726, '--kendo-color-app-surface', 183, 42.861, -5.5, -0.023),
                    tile('Series C', 'B', { r: 1, g: 0.388, b: 0.345 }, 174, 72.73, 174, 75.719, '--kendo-color-app-surface', 183, 115.623, -6, -0.023),
                    tile('Series D', 'B', { r: 0.98, g: 0.639, b: 0.627 }, 174, 148.448, 174, 74.722, '--kendo-color-app-surface', 183, 191.377, -6, -0.023),
                    tile('Series E', 'B', { r: 0.98, g: 0.639, b: 0.627 }, 174, 223.17, 97, 46.328, '--kendo-color-on-app-surface', 183, 266.133, -5.5, -0.023),
                    tile('Series F', 'B', { r: 1, g: 0.824, b: 0.835 }, 271, 223.17, 77, 46.328, '--kendo-color-on-app-surface', 280, 266.133, -5.5, -0.023),
                ],
            },
        ],
    },
];

function AxisMark({ axis }: { axis: TreemapAxis }) {
    return (
        <g
            data-figma-name="Axis"
            data-figma-instance="Axis"
            data-figma-instance-variant={`Type=${axis.type}`}
        >
            <line
                data-figma-name={axis.name}
                data-figma-stroke="--kendo-color-border"
                data-figma-stroke-weight="1"
                x1={axis.x1}
                y1={axis.y1}
                x2={axis.x2}
                y2={axis.y2}
                stroke="var(--kendo-color-border)"
                strokeOpacity="0.35"
                strokeWidth="1"
            />
        </g>
    );
}

function ChartAreaAxes({ axes }: { axes: TreemapAxis[] }) {
    const categories = axes.filter(({ type }) => type === 'Category');
    const values = axes.filter(({ type }) => type === 'Value');

    return (
        <g data-figma-name="Chart Area">
            <g data-figma-name="CategoryAxis">
                {categories.map((axis, index) => <AxisMark key={`category-${index}`} axis={axis} />)}
            </g>
            {values.map((axis, index) => <AxisMark key={`value-${index}`} axis={axis} />)}
        </g>
    );
}

function BarMark({ tile: mark }: { tile: TreemapTile }) {
    return (
        <g
            transform={`translate(${mark.x} ${mark.y})`}
            data-figma-name="Bar"
            data-figma-instance="Bar"
            data-figma-instance-variant={`Series Color=Series ${mark.barSeries}, State=Normal`}
        >
            <g data-figma-name="_Base Bar Chart" data-figma-instance="_Base Bar Chart">
                <rect
                    data-figma-name="Bar"
                    data-figma-fill={typeof mark.fill === 'string' ? mark.fill : undefined}
                    width={mark.width}
                    height={mark.height}
                    fill={paintValue(mark.fill)}
                />
                <rect
                    data-figma-name="Hover Overlay"
                    data-figma-hidden=""
                    aria-hidden="true"
                    width={mark.width}
                    height={mark.height}
                    fill="var(--kendo-color-app-surface)"
                    fillOpacity="0.35"
                    visibility="hidden"
                />
            </g>
        </g>
    );
}

function AxisLabel({ tile: mark, panel }: { tile: TreemapTile; panel: TreemapPanel }) {
    return (
        <g
            transform={`translate(${mark.labelX - panel.x} ${mark.labelY - panel.y})`}
            data-figma-name="Axis Label"
            data-figma-instance="Axis Label"
        >
            <text
                data-figma-name="Label"
                data-figma-color={mark.labelColor}
                x={mark.textX}
                y={mark.textY}
                fontFamily="Inter"
                fontSize="14"
                fontWeight="400"
                dominantBaseline="hanging"
                fill={`var(${mark.labelColor})`}
            >
                {mark.label}
            </text>
        </g>
    );
}

function ChartPanel({ panel }: { panel: TreemapPanel }) {
    return (
        <g transform={`translate(${panel.x} ${panel.y})`} data-figma-name={panel.name}>
            <rect
                data-figma-name="Background"
                data-figma-fill="--kendo-color-surface"
                data-figma-stroke="--kendo-color-border"
                data-figma-stroke-weight="1"
                width={panel.headerWidth}
                height={panel.headerHeight}
                fill="var(--kendo-color-surface)"
                stroke="var(--kendo-color-border)"
                strokeWidth="1"
            />
            <text
                data-figma-name={panel.heading}
                data-figma-color="--kendo-color-on-app-surface"
                x={panel.headingX}
                y={panel.headingY}
                fontFamily="Inter"
                fontSize="16"
                fontWeight="500"
                dominantBaseline="hanging"
                fill="var(--kendo-color-on-app-surface)"
            >
                {panel.heading}
            </text>
            <g
                transform={`translate(${panel.seriesX} ${panel.seriesY})`}
                data-figma-name={panel.seriesName}
            >
                {panel.tiles.map((mark) => <BarMark key={mark.label} tile={mark} />)}
            </g>
            <g data-figma-name={`${panel.name} Labels`}>
                {panel.tiles.map((mark) => <AxisLabel key={mark.label} tile={mark} panel={panel} />)}
            </g>
        </g>
    );
}

function TreemapChart({ variant }: { variant: TreemapVariant }) {
    return (
        <Chart
            ariaRoleDescription="Tree map"
            aria-label={`Tree Map - ${variant.type}`}
            data-figma-name="Tree Map"
            data-figma-component="Tree Map"
            data-figma-variant={`Type=${variant.type}`}
            data-figma-slot-inside="Treemap Slot"
            style={{
                position: 'relative',
                width: 542,
                height: variant.height,
                overflow: 'hidden',
            }}
        >
            <svg
                data-figma-name="Treemap Slot"
                width="542"
                height={variant.height}
                viewBox={`0 0 542 ${variant.height}`}
                xmlns="http://www.w3.org/2000/svg"
                style={{ display: 'block', width: '100%', height: '100%', overflow: 'hidden' }}
            >
                <ChartAreaAxes axes={variant.axes} />
                {variant.panels.map((panel) => <ChartPanel key={panel.name} panel={panel} />)}
            </svg>
        </Chart>
    );
}

function DocumentationLink() {
    return (
        <Row
            name="Link"
            data-figma-instance="Link"
            data-figma-color="--kendo-color-secondary"
            gap={8}
            align="center"
            style={{
                height: 28,
                width: 'fit-content',
                fontSize: 20,
                lineHeight: '28px',
                textTransform: 'uppercase',
                textDecoration: 'underline',
                color: 'var(--kendo-color-secondary)',
            }}
        >
            <Icon
                icon="hyperlink-open"
                size="medium"
                variant="outline"
                data-figma-name="hyperlink-open"
                data-figma-instance="hyperlink-open"
                data-figma-instance-variant="Style=Outline"
                aria-hidden="true"
                style={{ width: 24, height: 24 }}
            />
            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                DOCUMENTATION
            </span>
        </Row>
    );
}

function PageChrome() {
    return (
        <Column name="Header and separator" gap={32} style={{ width: '100%' }}>
            <PageHeader name="Figma Header" style={{ paddingBottom: 0, borderBottom: 0 }}>
                <Frame
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    layout="row"
                    gap={64}
                    align="start"
                    style={{ width: '100%' }}
                >
                    <Column
                        name="Header Text"
                        gap={24}
                        data-figma-color="--kendo-color-on-app-surface"
                        style={{
                            width: 1050,
                            fontFamily: 'Roboto, Inter, system-ui, sans-serif',
                            color: 'var(--kendo-color-on-app-surface)',
                        }}
                    >
                        <h1 data-figma-name="Title">Treemap</h1>
                        <DocumentationLink />
                        <p data-figma-name="Description">
                            The Treemap chart uses nested rectangles to represent hierarchical data, with the size of each rectangle proportional to its value.
                        </p>
                    </Column>
                    <Frame
                        name="components-treemap-schematic"
                        data-figma-fill="--kendo-color-base"
                        data-figma-sizing="fixed,fixed"
                        data-figma-hidden=""
                        aria-hidden="true"
                        style={{
                            width: 369.5,
                            height: 266,
                            borderRadius: 24,
                            backgroundColor: 'var(--kendo-color-base)',
                            visibility: 'hidden',
                            pointerEvents: 'none',
                        }}
                    />
                </Frame>
            </PageHeader>
            <Frame
                name="Figma Separator"
                data-figma-instance="Figma Separator"
                data-figma-stroke="--kendo-color-border-alt 50%"
                data-figma-stroke-weight="2"
                data-figma-stretch=""
                style={{
                    alignSelf: 'stretch',
                    width: '100%',
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                    opacity: 0.5,
                }}
            />
        </Column>
    );
}

export default function ChartTreemap() {
    return (
        <Page name="Tree Map page" gap={96}>
            <PageChrome />
            <ComponentSet name="Tree Map" layout="grid" columns={2} gap={98} padding={20}>
                {variants.map((variant) => (
                    <Example key={variant.type} label={`Tree Map - ${variant.type}`}>
                        <TreemapChart variant={variant} />
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
