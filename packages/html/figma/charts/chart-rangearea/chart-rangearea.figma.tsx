import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Tooltip } from '../../../src/tooltip';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';
import './chart-rangearea.css';

const componentName = 'RangeArea / Single Series';
const description = 'The Range Area chart displays the range of values over time by shading the area between two lines representing upper and lower bounds.';

const majorGridY = [ 7.5, 48.5, 89.5, 130.5, 171.5, 212.5, 253.5, 294.5 ];
const minorGridY = [ 27.5, 68.833, 110.167, 151.5, 192.833, 234.167, 275.5 ];
const gridX = [ 30.5, 125.5, 220.5, 315.5, 410.5, 505.5 ];

const valueLabels = [
    { text: '35°', x: 22, y: 12 },
    { text: '30°', x: 22, y: 53 },
    { text: '25°', x: 22, y: 94 },
    { text: '20°', x: 22, y: 135 },
    { text: '15°', x: 22, y: 176 },
    { text: '10°', x: 22, y: 217 },
    { text: '5°', x: 22, y: 258 },
    { text: '0°', x: 22, y: 299 },
];

const categoryLabels = [
    { text: 'Mon', x: 79 },
    { text: 'Tue', x: 174 },
    { text: 'Wed', x: 268 },
    { text: 'Thu', x: 363 },
    { text: 'Fri', x: 458 },
];

const pointLabels = [
    { text: '10°', x: 79, y: 230 },
    { text: '20°', x: 79, y: 123 },
    { text: '23°', x: 174, y: 98 },
    { text: '16°', x: 174, y: 186 },
    { text: '15°', x: 268, y: 189 },
    { text: '25°', x: 363, y: 82 },
    { text: '20°', x: 268, y: 122 },
    { text: '20°', x: 458, y: 122 },
    { text: '15°', x: 458, y: 188 },
];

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
                data-figma-name="Icon"
                data-figma-instance="hyperlink-open"
                data-figma-instance-variant="Style=Outline"
                data-figma-swap="Instance"
                aria-hidden="true"
                style={{ width: 24, height: 24, flex: '0 0 24px' }}
            />
            <span
                data-figma-name="Label"
                data-figma-text="Documentation"
                style={{ textDecoration: 'underline' }}
            >
                Documentation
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
                gap={64}
                align="center"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Frame
                    name="Header Illustration Placeholder"
                    data-figma-fill="--kendo-color-app-surface"
                    aria-hidden="true"
                    data-figma-hidden=""
                    hidden
                    style={{
                        width: 326.5,
                        height: 266,
                        boxSizing: 'border-box',
                        borderRadius: 24,
                        background: 'var(--kendo-color-app-surface)',
                    }}
                />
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
                    <h1 data-figma-name="Title">RangeArea</h1>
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

function RangeAreaChart() {
    return (
        <Frame
            name={componentName}
            data-figma-component={componentName}
            style={{ position: 'relative', width: 506, height: 318 }}
        >
            <Chart
                ariaRoleDescription="range area chart"
                aria-label="RangeArea chart showing upper and lower values from Monday to Friday"
                style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
            >
                <svg
                    width="506"
                    height="318"
                    viewBox="0 0 506 318"
                    role="img"
                    aria-label="Range values: Monday 10 to 20, Tuesday 16 to 23, Wednesday 15 to 20, Thursday 20 to 25, Friday 15 to 20"
                    style={{ display: 'block' }}
                >
                    <defs>
                        <clipPath id="rangearea-plot-clip" clipPathUnits="userSpaceOnUse">
                            <rect x="0" y="-63" width="477" height="288" />
                        </clipPath>
                    </defs>
                    <g data-figma-name="CategoryAxis majorGridlines">
                        {majorGridY.map((y) => (
                            <line
                                key={`major-${y}`}
                                data-figma-name="Axis X"
                                data-figma-stroke="--kendo-color-border"
                                x1="24"
                                y1={y}
                                x2="506"
                                y2={y}
                                style={{ stroke: 'var(--kendo-color-border)', strokeWidth: 1 }}
                            />
                        ))}
                    </g>
                    <g data-figma-name="CategoryAxis minorGridlines">
                        {minorGridY.map((y) => (
                            <line
                                key={`minor-${y}`}
                                data-figma-name="Axis X"
                                data-figma-stroke="--kendo-color-border"
                                x1="30"
                                y1={y}
                                x2="505"
                                y2={y}
                                style={{ stroke: 'var(--kendo-color-border)', strokeWidth: 1 }}
                            />
                        ))}
                    </g>
                    <g data-figma-name="ValueAxis majorGridlines">
                        {gridX.map((x) => (
                            <line
                                key={`value-${x}`}
                                data-figma-name="Axis Y"
                                data-figma-stroke="--kendo-color-border"
                                x1={x}
                                y1="8"
                                x2={x}
                                y2="295"
                                style={{ stroke: 'var(--kendo-color-border)', strokeWidth: 1 }}
                            />
                        ))}
                    </g>
                    <g data-figma-name="CategoryAxis majorTicks">
                        {gridX.map((x) => (
                            <line
                                key={`tick-${x}`}
                                data-figma-name="Axis Y"
                                data-figma-stroke="--kendo-color-border"
                                x1={x}
                                y1="295"
                                x2={x}
                                y2="300"
                                style={{ stroke: 'var(--kendo-color-border)', strokeWidth: 1 }}
                            />
                        ))}
                    </g>
                    <g
                        clipPath="url(#rangearea-plot-clip)"
                        data-figma-name="Chart"
                        transform="translate(29 70)"
                    >
                        <path
                            data-figma-name="Series"
                            data-figma-fill="--kendo-color-series-a"
                            d="M 0.5 101 L 50 60 L 145 35.4 L 239 60 L 334 19 L 429 60 L 476.762 60 L 476.762 142 L 429 101 L 334 60 L 239 101 L 145 92.8 L 50 142 L 0.5 152.5 Z"
                            fill="var(--kendo-color-series-a)"
                            fillOpacity="0.3"
                            stroke="none"
                        />
                        <circle
                            data-figma-name="Chart Circle"
                            data-figma-fill="--kendo-color-series-a"
                            cx="237"
                            cy="59"
                            r="5"
                            fill="var(--kendo-color-series-a)"
                            stroke="var(--kendo-color-surface-alt)"
                            strokeWidth="2"
                        />
                        <circle
                            data-figma-name="Chart Circle"
                            data-figma-fill="--kendo-color-series-a"
                            cx="237"
                            cy="101"
                            r="5"
                            fill="var(--kendo-color-series-a)"
                            stroke="var(--kendo-color-surface-alt)"
                            strokeWidth="2"
                        />
                    </g>
                    <g data-figma-name="Axis Labels Value">
                        {valueLabels.map(({ text, x, y }) => (
                            <text
                                key={`value-label-${text}`}
                                data-figma-name="Axis Label"
                                data-figma-color="--kendo-color-on-app-surface"
                                textAnchor="end"
                                x={x}
                                y={y}
                                style={{
                                    fill: 'var(--kendo-color-on-app-surface)',
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: 12,
                                    fontWeight: 400,
                                }}
                            >
                                {text}
                            </text>
                        ))}
                    </g>
                    <g data-figma-name="Axis Labels Category">
                        {categoryLabels.map(({ text, x }) => (
                            <text
                                key={`category-label-${text}`}
                                data-figma-name="Axis Label"
                                data-figma-color="--kendo-color-on-app-surface"
                                textAnchor="middle"
                                x={x}
                                y="314"
                                style={{
                                    fill: 'var(--kendo-color-on-app-surface)',
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: 12,
                                    fontWeight: 400,
                                }}
                            >
                                {text}
                            </text>
                        ))}
                    </g>
                    <g data-figma-name="Chart Labels">
                        {pointLabels.map(({ text, x, y }, index) => (
                            <text
                                key={`point-label-${index}`}
                                data-figma-name="Axis Label"
                                data-figma-color="--kendo-color-on-app-surface"
                                textAnchor="middle"
                                x={x}
                                y={y}
                                style={{
                                    fill: 'var(--kendo-color-on-app-surface)',
                                    fontFamily: 'Inter, sans-serif',
                                    fontSize: 12,
                                    fontWeight: 400,
                                }}
                            >
                                {text}
                            </text>
                        ))}
                    </g>
                    <g data-figma-name="Cursor" transform="translate(253 133)">
                        <path
                            data-figma-name="Pointer"
                            d="M 13 10.8 L 13 25.2 L 16.3 21.9 L 19.5 25.2 L 21.2 23.8 L 18.3 20.6 L 22 20.2 Z"
                            fill="var(--kendo-color-on-app-surface)"
                            stroke="var(--kendo-color-surface-alt)"
                            strokeWidth="1.5"
                            strokeLinejoin="round"
                        />
                    </g>
                </svg>
            </Chart>
            <div
                data-figma-name="Tooltip Host"
                style={{ position: 'absolute', left: 297, top: 115 }}
            >
                <Tooltip
                    data-figma-name="Tooltip"
                    data-figma-fill="--kendo-color-series-a"
                    data-figma-color="--kendo-color-surface-alt"
                    style={{
                        backgroundColor: 'var(--kendo-color-series-a)',
                        borderColor: 'var(--kendo-color-series-a)',
                        color: 'var(--kendo-color-surface-alt)',
                        fontFamily: 'Inter, sans-serif',
                        fontSize: 14,
                        lineHeight: '17px',
                    }}
                    content={(
                        <div
                            style={{
                                color: 'var(--kendo-color-surface-alt)',
                                font: '400 14px/17px Inter, sans-serif',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            <div>High: 20°</div>
                            <div>Low: 15°</div>
                        </div>
                    )}
                    title={(
                        <span
                            data-figma-name="Tooltip Title"
                            data-figma-hidden=""
                            aria-hidden="true"
                            hidden
                        >
                            Tooltip Title
                        </span>
                    )}
                />
            </div>
            <div
                data-figma-name="_Base Tooltip close-button source"
                data-figma-hidden=""
                aria-hidden="true"
                hidden
            >
                <Tooltip
                    content="Content"
                    title={(
                        <span
                            data-figma-name="Tooltip Title"
                            data-figma-hidden=""
                            aria-hidden="true"
                            hidden
                        >
                            Tooltip Title
                        </span>
                    )}
                    closable
                />
            </div>
        </Frame>
    );
}

export default function ChartRangeAreaPage() {
    return (
        <Page name="RangeArea page" gap={96}>
            <PageChrome />
            <Example label="Area Chart">
                <RangeAreaChart />
            </Example>
        </Page>
    );
}
