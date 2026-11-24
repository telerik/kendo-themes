import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

type AxisType = 'Category' | 'Value';

type AxisLineProps = {
    name: 'Axis X' | 'Axis Y';
    sourceId: string;
    type: AxisType;
    x: number;
    y: number;
    length: number;
    vertical?: boolean;
};

type AxisLabel = {
    sourceId: string;
    text: string;
    x: number;
    y: number;
    color: string;
};

type RangeBarDatum = {
    sourceId: string;
    category: string;
    minimum: number;
    maximum: number;
    x: number;
    y: number;
    height: number;
    labels: [
        { sourceId: string; text: string; x: number; y: number },
        { sourceId: string; text: string; x: number; y: number },
    ];
};

const description = 'The Range Bar chart shows the variation in values between a minimum and maximum range for different categories.';
const axisStroke = '--kendo-color-border 35%';
const axisLabelColor = '--kendo-color-base-on-surface';
const dataLabelColor = '--kendo-color-on-app-surface';
const seriesColor = '--kendo-color-series-a';

const valueAxes = [
    { sourceId: '11330:381914', x: 0 },
    { sourceId: '11330:381915', x: 94.6 },
    { sourceId: '11330:381916', x: 189.2 },
    { sourceId: '11330:381917', x: 283.8 },
    { sourceId: '11330:381918', x: 378.4 },
    { sourceId: '11330:381919', x: 473 },
] as const;

const minorGridLines = [
    { sourceId: '11330:381922', y: 0 },
    { sourceId: '11330:381923', y: 41 },
    { sourceId: '11330:381924', y: 82 },
    { sourceId: '11330:381925', y: 123 },
    { sourceId: '11330:381926', y: 164 },
    { sourceId: '11330:381927', y: 205 },
    { sourceId: '11330:381928', y: 246 },
] as const;

const majorGridLines = [
    { sourceId: '11330:381930', y: 0 },
    { sourceId: '11330:381931', y: 41 },
    { sourceId: '11330:381932', y: 82 },
    { sourceId: '11330:381933', y: 123 },
    { sourceId: '11330:381934', y: 164 },
    { sourceId: '11330:381935', y: 205 },
    { sourceId: '11330:381936', y: 246 },
    { sourceId: '11330:381937', y: 287 },
] as const;

const majorTicks = [
    { sourceId: '11330:381939', y: 0 },
    { sourceId: '11330:381940', y: 41.286 },
    { sourceId: '11330:381941', y: 82.571 },
    { sourceId: '11330:381942', y: 123.857 },
    { sourceId: '11330:381943', y: 165.143 },
    { sourceId: '11330:381944', y: 206.429 },
    { sourceId: '11330:381945', y: 247.714 },
    { sourceId: '11330:381946', y: 289 },
] as const;

const valueLabels: AxisLabel[] = [
    { sourceId: '29685:11200', text: '35', x: -4, y: 0, color: axisLabelColor },
    { sourceId: '29685:11201', text: '30', x: -4, y: 40.714, color: axisLabelColor },
    { sourceId: '29685:11202', text: '25', x: -3, y: 81.429, color: axisLabelColor },
    { sourceId: '29685:11203', text: '20', x: -4, y: 122.143, color: axisLabelColor },
    { sourceId: '29685:11204', text: '15', x: -2, y: 162.857, color: axisLabelColor },
    { sourceId: '29685:11205', text: '10', x: -2, y: 203.571, color: axisLabelColor },
    { sourceId: '29685:11206', text: '5', x: 5, y: 244.286, color: axisLabelColor },
    { sourceId: '29685:11207', text: '0', x: 5, y: 285, color: axisLabelColor },
];

const categoryLabels: AxisLabel[] = [
    { sourceId: '29685:11246', text: 'Mon', x: 0, y: 0, color: axisLabelColor },
    { sourceId: '29685:11247', text: 'Tue', x: 97, y: 0, color: axisLabelColor },
    { sourceId: '29685:11248', text: 'Wed', x: 190, y: 0, color: axisLabelColor },
    { sourceId: '29685:11249', text: 'Thu', x: 288, y: 0, color: axisLabelColor },
    { sourceId: '29685:11250', text: 'Fri', x: 382, y: 0, color: axisLabelColor },
];

const rangeBars: RangeBarDatum[] = [
    {
        sourceId: '11330:381964',
        category: 'Mon',
        minimum: 10,
        maximum: 20,
        x: 0,
        y: 41,
        height: 82,
        labels: [
            { sourceId: '11330:381971', text: '20°', x: -2, y: 41 },
            { sourceId: '11330:381970', text: '10°', x: -2, y: 142 },
        ],
    },
    {
        sourceId: '11330:381965',
        category: 'Tue',
        minimum: 16,
        maximum: 23,
        x: 95,
        y: 16,
        height: 58,
        labels: [
            { sourceId: '11330:381972', text: '23°', x: 93, y: 16 },
            { sourceId: '11330:381973', text: '16°', x: 93, y: 93 },
        ],
    },
    {
        sourceId: '11330:381966',
        category: 'Wed',
        minimum: 15,
        maximum: 20,
        x: 190,
        y: 41,
        height: 41,
        labels: [
            { sourceId: '11330:381975', text: '20°', x: 188, y: 41 },
            { sourceId: '11330:381974', text: '15°', x: 189, y: 101 },
        ],
    },
    {
        sourceId: '11330:381967',
        category: 'Thu',
        minimum: 21,
        maximum: 25,
        x: 284,
        y: 0,
        height: 33,
        labels: [
            { sourceId: '11330:381976', text: '25°', x: 282, y: 0 },
            { sourceId: '11330:381977', text: '21°', x: 283, y: 52 },
        ],
    },
    {
        sourceId: '11330:381968',
        category: 'Fri',
        minimum: 15,
        maximum: 20,
        x: 380,
        y: 41,
        height: 41,
        labels: [
            { sourceId: '11330:381978', text: '20°', x: 378, y: 41 },
            { sourceId: '11330:381979', text: '15°', x: 379, y: 101 },
        ],
    },
];

function AxisLine({ name, sourceId, type, x, y, length, vertical = false }: AxisLineProps) {
    return (
        <g
            data-figma-name="Axis"
            data-figma-instance="Axis"
            data-figma-instance-variant={`Type=${type}`}
            data-figma-swap="Instance"
            data-chart-source-node-id={sourceId}
            transform={`translate(${x} ${y})`}
        >
            <line
                data-figma-name={name}
                data-figma-stroke={axisStroke}
                x1={vertical ? 0.5 : 0}
                y1={vertical ? 0 : 0.5}
                x2={vertical ? 0.5 : length}
                y2={vertical ? length : 0.5}
                stroke="var(--kendo-color-border)"
                strokeOpacity={0.35}
                strokeWidth={1}
            />
        </g>
    );
}

function AxisLabelText({ label }: { label: AxisLabel }) {
    return (
        <g
            data-figma-name="Axis Label"
            data-figma-instance="Axis Label"
            data-figma-swap="Instance"
            data-chart-source-node-id={label.sourceId}
            transform={`translate(${label.x} ${label.y})`}
        >
            <text
                data-figma-name="Label"
                data-figma-fill={label.color}
                x={0}
                y={11}
                fontFamily="Inter"
                fontSize={14}
                fontWeight={400}
                fill={`var(${label.color})`}
            >
                {label.text}
            </text>
        </g>
    );
}

function BarInstance({ bar }: { bar: RangeBarDatum }) {
    return (
        <g
            data-figma-name="Bar"
            data-figma-instance="Bar"
            data-figma-instance-variant="Series Color=Series A, State=Normal"
            data-figma-swap="Instance"
            data-chart-source-node-id={bar.sourceId}
            data-chart-category={bar.category}
            data-chart-minimum={bar.minimum}
            data-chart-maximum={bar.maximum}
            transform={`translate(${bar.x} ${bar.y})`}
        >
            <g
                data-figma-name="_Base Bar Chart"
                data-figma-instance="_Base Bar Chart"
                data-figma-swap="Instance"
            >
                <rect
                    data-figma-name="Bar"
                    data-figma-fill={seriesColor}
                    width={30}
                    height={bar.height}
                    fill={`var(${seriesColor})`}
                />
                <rect
                    data-figma-name="Hover Overlay"
                    data-figma-hidden=""
                    aria-hidden="true"
                    width={30}
                    height={bar.height}
                    fill="#fff"
                    fillOpacity={0.35}
                    visibility="hidden"
                />
            </g>
        </g>
    );
}

function BarValueLabel({ label }: { label: RangeBarDatum['labels'][number] }) {
    return (
        <g
            data-figma-name="Axis Label"
            data-figma-instance="Axis Label"
            data-figma-swap="Instance"
            data-chart-source-node-id={label.sourceId}
            transform={`translate(${label.x} ${label.y})`}
        >
            <text
                data-figma-name="Label"
                data-figma-fill={dataLabelColor}
                x={0}
                y={11}
                fontFamily="Inter"
                fontSize={14}
                fontWeight={400}
                fill={`var(${dataLabelColor})`}
            >
                {label.text}
            </text>
        </g>
    );
}

function DocumentationLink() {
    return (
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
                data-figma-name="hyperlink-open"
                data-figma-instance="hyperlink-open"
                data-figma-instance-variant="Style=Outline"
                data-figma-swap="Instance"
                aria-hidden="true"
                style={{ width: 24, height: 24, flex: '0 0 24px' }}
            />
            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                DOCUMENTATION
            </span>
        </Row>
    );
}

function PageChrome() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader
                name="Figma Header"
                data-figma-instance="Figma Header"
                align="center"
                style={{ width: 1050, paddingBottom: 0, borderBottom: 0 }}
            >
                <Column
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    data-figma-color="--kendo-color-on-app-surface"
                    gap={24}
                    style={{
                        width: 1050,
                        color: 'var(--kendo-color-on-app-surface)',
                        fontFamily: 'Roboto, Inter, sans-serif',
                    }}
                >
                    <h1 data-figma-name="Title">RangeBar</h1>
                    <DocumentationLink />
                    <p data-figma-name="Description">{description}</p>
                </Column>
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

function RangeBarChart() {
    return (
        <Chart
            data-figma-component="RangeBar"
            data-figma-name="RangeBar"
            data-figma-sizing="fixed,fixed"
            data-chart-source-node-id="11330:381911"
            ariaRoleDescription="Range Bar chart"
            aria-label="Temperature ranges by weekday"
            style={{ position: 'relative', width: 501, height: 315 }}
        >
            <div
                data-figma-name="RangeBar Slot"
                data-figma-slot="RangeBar Slot"
                data-figma-sizing="fixed,fixed"
                data-chart-source-node-id="40664:38204"
                style={{ position: 'relative', width: 501, height: 315 }}
            >
                <svg
                    data-figma-name="Chart Area"
                    data-figma-sizing="fixed,fixed"
                    data-chart-source-node-id="11330:381912"
                    viewBox="0 0 501 307"
                    width="501"
                    height="307"
                    style={{ position: 'absolute', left: 0, top: 0, display: 'block', width: 501, height: 307 }}
                >
                    <g
                        data-figma-name="ValueAxis"
                        data-chart-source-node-id="11330:381913"
                        transform="translate(27 10)"
                    >
                        {valueAxes.map(({ sourceId, x }) => (
                            <AxisLine
                                key={sourceId}
                                name="Axis Y"
                                sourceId={sourceId}
                                type="Value"
                                x={x}
                                y={0}
                                length={288}
                                vertical
                            />
                        ))}
                    </g>
                    <g
                        data-figma-name="Category Axis"
                        data-chart-source-node-id="11330:381920"
                        transform="translate(24 10)"
                    >
                        <g
                            data-figma-name="minorGridLines"
                            data-chart-source-node-id="11330:381921"
                            transform="translate(3 21)"
                        >
                            {minorGridLines.map(({ sourceId, y }) => (
                                <AxisLine
                                    key={sourceId}
                                    name="Axis X"
                                    sourceId={sourceId}
                                    type="Category"
                                    x={0}
                                    y={y}
                                    length={474}
                                />
                            ))}
                        </g>
                        <g
                            data-figma-name="majorGridLines"
                            data-chart-source-node-id="11330:381929"
                            transform="translate(3 1)"
                        >
                            {majorGridLines.map(({ sourceId, y }) => (
                                <AxisLine
                                    key={sourceId}
                                    name="Axis X"
                                    sourceId={sourceId}
                                    type="Category"
                                    x={0}
                                    y={y}
                                    length={474}
                                />
                            ))}
                        </g>
                    </g>
                    <g
                        data-figma-name="majorTicks"
                        data-chart-source-node-id="11330:381938"
                        transform="translate(21.5 10)"
                    >
                        {majorTicks.map(({ sourceId, y }) => (
                            <AxisLine
                                key={sourceId}
                                name="Axis X"
                                sourceId={sourceId}
                                type="Category"
                                x={0}
                                y={y}
                                length={5}
                            />
                        ))}
                    </g>
                </svg>
                <svg
                    data-figma-name="Axis Labels"
                    data-figma-sizing="fixed,fixed"
                    data-chart-source-node-id="11330:381947"
                    viewBox="0 0 454 312"
                    width="454"
                    height="312"
                    style={{ position: 'absolute', left: 5, top: 3, display: 'block', width: 454, height: 312 }}
                >
                    <g data-figma-name="Value" data-chart-source-node-id="29685:11199">
                        {valueLabels.map((label) => <AxisLabelText key={label.sourceId} label={label} />)}
                    </g>
                    <g
                        data-figma-name="Category"
                        data-chart-source-node-id="29685:11245"
                        transform="translate(55 298)"
                    >
                        {categoryLabels.map((label) => <AxisLabelText key={label.sourceId} label={label} />)}
                    </g>
                </svg>
                <svg
                    data-figma-name="Chart"
                    data-figma-sizing="fixed,fixed"
                    data-chart-source-node-id="11330:381963"
                    viewBox="0 0 410 123"
                    width="410"
                    height="123"
                    role="img"
                    aria-label="Temperature ranges by weekday"
                    style={{
                        position: 'absolute',
                        left: 57.5,
                        top: 92.497,
                        display: 'block',
                        width: 410,
                        height: 123,
                        overflow: 'visible',
                    }}
                >
                    {rangeBars.map((bar) => <BarInstance key={bar.sourceId} bar={bar} />)}
                    <g
                        data-figma-name="Labels"
                        data-chart-source-node-id="11330:381969"
                        transform="translate(5.5 -17.497)"
                    >
                        {rangeBars.flatMap(({ labels }) => labels.map((label) => (
                            <BarValueLabel key={label.sourceId} label={label} />
                        )))}
                    </g>
                </svg>
            </div>
        </Chart>
    );
}

export default function ChartRangeBarPage() {
    return (
        <Page name="RangeBar page" padding={128} gap={96}>
            <PageChrome />
            <Example label="Rangebar">
                <RangeBarChart />
            </Example>
        </Page>
    );
}
