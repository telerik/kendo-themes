import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const description = 'The Stock chart displays the price movements of financial securities over time, often including information like opening, closing, high, and low prices.';

type Candle = {
    x: number;
    y: number;
    width: number;
    height: number;
    wick: number;
    rising: boolean;
};

type Point = readonly [number, number];
type Callout = { name: string; x: number; y: number; rotation: number };

const candles: Candle[] = [
    { x: 82.56, y: 131, width: 4, height: 20.564, wick: 47, rising: false },
    { x: 125.75, y: 130, width: 7, height: 22.62, wick: 24, rising: true },
    { x: 168.93, y: 121, width: 6, height: 22.62, wick: 39, rising: true },
    { x: 209.03, y: 110, width: 4, height: 20.564, wick: 50.5, rising: true },
    { x: 251.19, y: 116, width: 4, height: 20.564, wick: 23.58, rising: true },
    { x: 293.35, y: 121, width: 4, height: 20.564, wick: 33.5, rising: false },
    { x: 335.5, y: 108, width: 4, height: 20.564, wick: 23.58, rising: true },
    { x: 377.66, y: 121, width: 3, height: 20.564, wick: 18, rising: false },
    { x: 419.81, y: 121, width: 4, height: 20.564, wick: 23.5, rising: false },
    { x: 461.97, y: 108, width: 5, height: 20.564, wick: 23.5, rising: true },
    { x: 504.13, y: 88, width: 5, height: 20.564, wick: 34.5, rising: true },
    { x: 546.28, y: 81, width: 4, height: 20.564, wick: 44.5, rising: true },
    { x: 588.44, y: 110, width: 3, height: 20.564, wick: 18, rising: false },
    { x: 630.6, y: 101, width: 3, height: 20.564, wick: 50, rising: true },
    { x: 672.75, y: 110, width: 3, height: 20.564, wick: 34, rising: false },
    { x: 714.91, y: 98, width: 4, height: 20.564, wick: 24, rising: true },
    { x: 757.07, y: 110, width: 5, height: 20.564, wick: 50, rising: true },
    { x: 799.22, y: 121, width: 3, height: 20.564, wick: 18, rising: false },
    { x: 841.38, y: 141, width: 5, height: 20.564, wick: 24, rising: false },
    { x: 883.53, y: 130, width: 6, height: 22.62, wick: 48, rising: false },
    { x: 925.69, y: 108, width: 5, height: 20.564, wick: 34.5, rising: true },
    { x: 967.84, y: 91, width: 4, height: 20.564, wick: 44.5, rising: true },
    { x: 1010, y: 88, width: 7, height: 20.564, wick: 67, rising: true },
];

const volumeBars = [
    [ 62, 330, 20.07, 46 ],
    [ 104.18, 299, 20.07, 77 ],
    [ 146.36, 314, 20.07, 62 ],
    [ 188.54, 299, 20.07, 77 ],
    [ 230.72, 344, 20.07, 32 ],
    [ 272.89, 348, 20.07, 28 ],
    [ 315.07, 333, 20.07, 43 ],
    [ 357.25, 337, 20.07, 39 ],
    [ 399.43, 341, 20.07, 35 ],
    [ 441.61, 325, 20.07, 51 ],
    [ 483.79, 304, 20.07, 72 ],
    [ 525.96, 299, 20.07, 77 ],
    [ 568.14, 292, 20.07, 84 ],
    [ 610.32, 314, 20.07, 62 ],
    [ 652.5, 346, 20.07, 30 ],
    [ 694.68, 314, 20.07, 62 ],
    [ 736.86, 318, 20.07, 58 ],
    [ 779.04, 304, 20.07, 72 ],
    [ 821.22, 314, 20.07, 62 ],
    [ 863.39, 277, 20.07, 99 ],
    [ 905.57, 299, 20.07, 77 ],
    [ 947.75, 277, 20.07, 99 ],
    [ 989.93, 299, 20.07, 77 ],
] as const;

const priceLabels = [
    [ '$60.00', 42 ],
    [ '$50.00', 74 ],
    [ '$40.00', 106 ],
    [ '$30.00', 138 ],
    [ '$20.00', 170 ],
    [ '$10.00', 202 ],
    [ '$0.00', 234 ],
] as const;

const volumeLabels = [
    [ 'Apr ‘02', 40 ],
    [ 'Jun ‘02', 141.5 ],
    [ 'Aug ‘02', 243 ],
    [ 'Oct ‘02', 343 ],
    [ 'Dec ‘02', 445 ],
    [ 'Feb ‘03', 545.5 ],
    [ 'Apr ‘03', 646 ],
    [ 'Jun ‘03', 747.5 ],
    [ 'Aug ‘03', 850 ],
    [ 'Oct ‘03', 949 ],
] as const;

const yearLabels = [
    [ '1998', 64 ],
    [ '1999', 146 ],
    [ '2000', 228 ],
    [ '2001', 310 ],
    [ '2002', 392 ],
    [ '2003', 474 ],
    [ '2004', 556 ],
    [ '2005', 638 ],
    [ '2006', 720 ],
    [ '2007', 802 ],
    [ '2008', 884 ],
    [ '2009', 966 ],
] as const;

const stockCallouts: Callout[] = [
    { name: 'Top', x: 65, y: -6, rotation: 0 },
    { name: 'Bottom', x: 77, y: 118, rotation: 180 },
    { name: 'Left', x: -2, y: 62, rotation: 90 },
    { name: 'Right', x: 144, y: 50, rotation: -90 },
];

const volumeCallouts: Callout[] = [
    { name: 'Top', x: 48, y: -6, rotation: 0 },
    { name: 'Bottom', x: 60, y: 38, rotation: 180 },
    { name: 'Left', x: -6, y: 22, rotation: 90 },
    { name: 'Right', x: 114, y: 10, rotation: -90 },
];

function HiddenTooltipCloseButton({ x, y }: { x: number; y: number }) {
    return (
        <foreignObject
            data-figma-name="Close Button"
            data-figma-hidden=""
            aria-hidden="true"
            x={x}
            y={y}
            width="16"
            height="16"
            style={{ visibility: 'hidden', overflow: 'visible' }}
        >
            <div
                style={{ width: '16px', height: '16px', visibility: 'hidden' }}
            >
                <Icon data-figma-name="Icon" icon="x" size="small" aria-hidden="true" />
            </div>
        </foreignObject>
    );
}

function HiddenCallouts({ callouts, fill }: { callouts: Callout[]; fill: string }) {
    return callouts.map(({ name, x, y, rotation }) => (
        <path
            key={name}
            data-figma-name={`${name} Callout`}
            data-figma-hidden=""
            data-figma-fill={fill}
            aria-hidden="true"
            d="M0 6 L6 0 L12 6 Z"
            fill={`var(${fill})`}
            transform={`translate(${x} ${y}) rotate(${rotation} 6 3)`}
            style={{ visibility: 'hidden' }}
        />
    ));
}

function Tooltip({ x, fill, textColor }: { x: number; fill: string; textColor: string }) {
    return (
        <g data-figma-name="Tooltip" transform={`translate(${x} 135)`}>
            <rect
                data-figma-name="Background"
                data-figma-fill={fill}
                x="0"
                y="0"
                width="134"
                height="112"
                rx="6"
                fill={`var(${fill})`}
            />
            <g data-figma-name="_Base Tooltip">
                <g data-figma-name="Tooltip">
                    <g data-figma-name="Content">
                        <g
                            data-figma-color={textColor}
                            fill={`var(${textColor})`}
                            fontFamily="Inter, sans-serif"
                            fontSize="14"
                        >
                            <text x="67" y="21" textAnchor="middle">10/1/2002</text>
                            <text x="12" y="42">Open:</text>
                            <text x="122" y="42" textAnchor="end">$35.50</text>
                            <text x="12" y="62">High:</text>
                            <text x="122" y="62" textAnchor="end">$36.02</text>
                            <text x="12" y="82">Low:</text>
                            <text x="122" y="82" textAnchor="end">$28.53</text>
                            <text x="12" y="102">Close:</text>
                            <text x="122" y="102" textAnchor="end">$36.00</text>
                        </g>
                        <text
                            data-figma-name="Tooltip Title"
                            data-figma-hidden=""
                            aria-hidden="true"
                            x="14"
                            y="20"
                            fontFamily="Inter, sans-serif"
                            fontSize="17.5"
                            style={{ visibility: 'hidden' }}
                        >
                            Tooltip Title
                        </text>
                    </g>
                    <HiddenTooltipCloseButton x={72} y={8} />
                </g>
                <HiddenCallouts callouts={stockCallouts} fill={fill} />
            </g>
        </g>
    );
}

function PriceVolumeChart() {
    return (
        <svg
            data-figma-name="Price and Volume"
            viewBox="0 0 1024 400"
            width="1024"
            height="400"
            role="img"
            aria-labelledby="stockchart-title stockchart-description"
            style={{ display: 'block', overflow: 'visible' }}
        >
            <title id="stockchart-title">Stock price and trading volume</title>
            <desc id="stockchart-description">
                Monthly stock prices with open, high, low, and close values, trading volume, and dates from April 2002 through October 2003.
            </desc>
            <g data-figma-name="Price Chart">
                <text
                    data-figma-name="Value"
                    data-figma-color="--kendo-color-on-app-surface"
                    x="505"
                    y="19"
                    fill="var(--kendo-color-on-app-surface)"
                    fontFamily="Inter, sans-serif"
                    fontSize="18"
                    fontWeight="500"
                    textAnchor="middle"
                >
                    Value
                </text>
                { [ 37, 69, 101, 133, 165, 197, 229 ].map((y) => (
                    <line
                        key={y}
                        data-figma-name="Value Grid Line"
                        data-figma-stroke="--kendo-color-border-alt"
                        x1="49"
                        y1={y}
                        x2="1023"
                        y2={y}
                        stroke="var(--kendo-color-border-alt)"
                        strokeOpacity="0.7"
                        strokeWidth="1"
                    />
                )) }
                { priceLabels.map(([text, y]) => (
                    <text
                        key={text}
                        data-figma-name="Value Axis Label"
                        data-figma-color="--kendo-color-on-app-surface"
                        x="47"
                        y={y}
                        fill="var(--kendo-color-on-app-surface)"
                        fontFamily="Inter, sans-serif"
                        fontSize="14"
                        textAnchor="end"
                    >
                        {text}
                    </text>
                )) }
                { candles.map(({ x, y, width, height, wick, rising }) => {
                    const center = x + width / 2;
                    const middle = y + height / 2;
                    const color = rising ? '--kendo-color-series-a' : '--kendo-color-on-app-surface';
                    const stroke = rising ? '--kendo-color-series-a-bold' : '--kendo-color-on-app-surface';
                    return (
                        <g key={x} data-figma-name="Stock Bar">
                            <line
                                data-figma-name="Range Stroke"
                                data-figma-stroke={stroke}
                                x1={center}
                                y1={middle - wick / 2}
                                x2={center}
                                y2={middle + wick / 2}
                                stroke={`var(${stroke})`}
                                strokeWidth="1"
                            />
                            <rect
                                data-figma-name="Bar"
                                data-figma-fill={color}
                                data-figma-stroke={stroke}
                                x={x}
                                y={y}
                                width={width}
                                height={height}
                                fill={`var(${color})`}
                                stroke={`var(${stroke})`}
                                strokeWidth="1"
                            />
                        </g>
                    );
                }) }
                { candles.map(({ x, y, width, height }) => (
                    <rect
                        key={x}
                        data-figma-name="Hover Overlay"
                        data-figma-hidden=""
                        aria-hidden="true"
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        fill="var(--kendo-color-app-surface)"
                        fillOpacity="0.35"
                        style={{ visibility: 'hidden' }}
                    />
                )) }
                <Tooltip x={137} fill="--kendo-color-series-a" textColor="--kendo-color-on-primary" />
                <Tooltip x={860} fill="--kendo-color-inverse" textColor="--kendo-color-on-inverse" />
            </g>
            <g data-figma-name="Volume Chart">
                <text
                    data-figma-name="Volume"
                    data-figma-color="--kendo-color-on-app-surface"
                    x="512.5"
                    y="263"
                    fill="var(--kendo-color-on-app-surface)"
                    fontFamily="Inter, sans-serif"
                    fontSize="18"
                    fontWeight="500"
                    textAnchor="middle"
                >
                    Volume
                </text>
                { [ 274, 291, 309, 326, 343, 361, 378 ].map((y) => (
                    <line
                        key={y}
                        data-figma-name="Volume Grid Line"
                        data-figma-stroke="--kendo-color-border-alt"
                        x1="49"
                        y1={y}
                        x2="1023"
                        y2={y}
                        stroke="var(--kendo-color-border-alt)"
                        strokeOpacity="0.7"
                        strokeWidth="1"
                    />
                )) }
                { volumeBars.map(([x, y, width, height]) => (
                    <rect
                        key={x}
                        data-figma-name="Volume Bar"
                        data-figma-fill="--kendo-color-series-a"
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        fill="var(--kendo-color-series-a)"
                    />
                )) }
                { volumeBars.map(([x, y, width, height]) => (
                    <rect
                        key={x}
                        data-figma-name="Hover Overlay"
                        data-figma-hidden=""
                        aria-hidden="true"
                        x={x}
                        y={y}
                        width={width}
                        height={height}
                        fill="var(--kendo-color-app-surface)"
                        fillOpacity="0.35"
                        style={{ visibility: 'hidden' }}
                    />
                )) }
                { volumeLabels.map(([text, x]) => (
                    <text
                        key={text}
                        data-figma-name="Category Axis Label"
                        data-figma-color="--kendo-color-on-app-surface"
                        x={x}
                        y="399"
                        fill="var(--kendo-color-on-app-surface)"
                        fontFamily="Inter, sans-serif"
                        fontSize="14"
                    >
                        {text}
                    </text>
                )) }
                <g data-figma-name="Volume Tooltip" transform="translate(590.5 262.5)">
                    <rect
                        data-figma-fill="--kendo-color-series-a"
                        width="108"
                        height="32"
                        rx="6"
                        fill="var(--kendo-color-series-a)"
                    />
                    <text
                        data-figma-color="--kendo-color-on-primary"
                        x="10"
                        y="21"
                        fill="var(--kendo-color-on-primary)"
                        fontFamily="Inter, sans-serif"
                        fontSize="14"
                    >
                        $120,325956
                    </text>
                    <g data-figma-name="_Base Tooltip">
                        <g data-figma-name="Tooltip">
                            <g data-figma-name="Content">
                                <text
                                    data-figma-name="Tooltip Title"
                                    data-figma-hidden=""
                                    aria-hidden="true"
                                    x="10"
                                    y="20"
                                    fontFamily="Inter, sans-serif"
                                    fontSize="17.5"
                                    style={{ visibility: 'hidden' }}
                                >
                                    Tooltip Title
                                </text>
                            </g>
                            <HiddenTooltipCloseButton x={68} y={8} />
                        </g>
                        <HiddenCallouts callouts={volumeCallouts} fill="--kendo-color-series-a" />
                    </g>
                </g>
            </g>
        </svg>
    );
}

function RangeNavigator() {
    const points: Point[] = [
        [ 49, 499 ], [ 64, 501 ], [ 78, 505 ], [ 93, 504 ], [ 108, 497 ], [ 122, 489 ],
        [ 137, 485 ], [ 152, 487 ], [ 166, 484 ], [ 181, 490 ], [ 196, 486 ], [ 211, 492 ],
        [ 226, 505 ], [ 242, 503 ], [ 257, 497 ], [ 273, 499 ], [ 289, 502 ], [ 305, 504 ],
        [ 321, 505 ], [ 337, 510 ], [ 353, 507 ], [ 369, 505 ], [ 385, 507 ], [ 401, 504 ],
        [ 417, 501 ], [ 433, 502 ], [ 449, 499 ], [ 465, 500 ], [ 481, 493 ], [ 497, 490 ],
        [ 513, 492 ], [ 529, 491 ], [ 545, 486 ], [ 561, 487 ], [ 577, 483 ], [ 593, 479 ],
        [ 609, 481 ], [ 625, 477 ], [ 641, 473 ], [ 657, 477 ], [ 673, 483 ], [ 689, 480 ],
        [ 705, 474 ], [ 721, 470 ], [ 737, 475 ], [ 753, 474 ], [ 769, 469 ], [ 785, 467 ],
        [ 801, 471 ], [ 817, 478 ], [ 833, 481 ], [ 849, 487 ], [ 865, 482 ], [ 881, 489 ],
        [ 897, 496 ], [ 913, 494 ], [ 929, 500 ], [ 945, 497 ], [ 961, 491 ], [ 977, 487 ],
        [ 993, 490 ], [ 1009, 493 ], [ 1023, 493 ],
    ];
    const line = points.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ');
    const area = `${line} L1023 523 L49 523 Z`;
    const selectedPoints = points.filter(([x]) => x >= 430 && x <= 562);
    const selectedLine = selectedPoints.map(([x, y], index) => `${index ? 'L' : 'M'}${x} ${y}`).join(' ');
    const selectedArea = `${selectedLine} L562 523 L430 523 Z`;

    return (
        <svg
            data-figma-name="Range Navigator"
            viewBox="0 414 1024 139"
            width="1024"
            height="139"
            aria-hidden="true"
            style={{ display: 'block', overflow: 'visible' }}
        >
            <path
                data-figma-name="Range Area"
                data-figma-fill="--kendo-color-series-a-subtler"
                d={area}
                fill="var(--kendo-color-series-a-subtler)"
                fillOpacity="0.12"
            />
            <path
                data-figma-name="Range Line"
                data-figma-stroke="--kendo-color-series-a-subtler"
                d={line}
                fill="none"
                stroke="var(--kendo-color-series-a-subtler)"
                strokeOpacity="0.65"
                strokeWidth="3"
            />
            <path
                data-figma-name="Selected Range"
                data-figma-fill="--kendo-color-series-a"
                d={selectedArea}
                fill="var(--kendo-color-series-a)"
                fillOpacity="0.2"
            />
            <path
                data-figma-name="Selected Range Line"
                data-figma-stroke="--kendo-color-series-a"
                d={selectedLine}
                fill="none"
                stroke="var(--kendo-color-series-a)"
                strokeWidth="3"
            />
            <line
                data-figma-name="Category Axis"
                data-figma-stroke="--kendo-color-border-alt"
                x1="49"
                y1="526"
                x2="1023"
                y2="526"
                stroke="var(--kendo-color-border-alt)"
                strokeOpacity="0.7"
                strokeWidth="1"
            />
            { [ 49, 131, 213, 295, 377, 459, 541, 623, 705, 787, 869, 951, 1023 ].map((x) => (
                <line
                    key={x}
                    data-figma-name="Category Tick"
                    data-figma-stroke="--kendo-color-border-alt"
                    x1={x}
                    y1="526"
                    x2={x}
                    y2="532"
                    stroke="var(--kendo-color-border-alt)"
                    strokeOpacity="0.7"
                    strokeWidth="1"
                />
            )) }
            { yearLabels.map(([year, x]) => (
                <text
                    key={year}
                    data-figma-name="Category Axis Label"
                    data-figma-color="--kendo-color-on-app-surface"
                    x={x}
                    y="549"
                    fill="var(--kendo-color-on-app-surface)"
                    fontFamily="Inter, sans-serif"
                    fontSize="14"
                    textAnchor="middle"
                >
                    {year}
                </text>
            )) }
            { [ 430, 562 ].map((x) => (
                <g key={x} data-figma-name="Range Controller">
                    <circle
                        data-figma-name="Range Handle"
                        data-figma-fill="--kendo-color-surface"
                        data-figma-stroke="--kendo-color-border-alt"
                        cx={x}
                        cy="498"
                        r="12"
                        fill="var(--kendo-color-surface)"
                        stroke="var(--kendo-color-border-alt)"
                        strokeOpacity="0.7"
                        strokeWidth="1"
                    />
                </g>
            )) }
        </svg>
    );
}

function StockChartHeader() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader
                name="Figma Header"
                gap={64}
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header Text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1 data-figma-name="Title">StockChart</h1>
                    <Row
                        name="Documentation"
                        data-figma-color="--kendo-color-secondary"
                        gap={8}
                        align="center"
                        style={{
                            height: 28,
                            width: 'fit-content',
                            color: 'var(--kendo-color-secondary)',
                            fontSize: 20,
                            lineHeight: '28px',
                            textDecoration: 'underline',
                            textTransform: 'uppercase',
                        }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            size="xlarge"
                            data-figma-name="Icon"
                            style={{ width: 24, height: 24, flex: 'none' }}
                        />
                        <span data-figma-name="Label">
                            Documentation
                        </span>
                    </Row>
                    <p data-figma-name="Description">{description}</p>
                </Column>
            </PageHeader>
            <Frame
                name="Figma Separator"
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

export default function ChartStockChartPage() {
    return (
        <Page name="StockChart page" gap={96}>
            <StockChartHeader />
            <Example label="StockChart" gap={16}>
                <Frame
                    name="StockChart"
                    data-figma-component="StockChart"
                    layout="column"
                    gap={14}
                    style={{ position: 'relative', width: 1024 }}
                >
                    <Chart
                        ariaRoleDescription="Stock chart"
                        style={{ position: 'relative', width: 1024 }}
                    >
                        <PriceVolumeChart />
                    </Chart>
                    <RangeNavigator />
                </Frame>
            </Example>
        </Page>
    );
}
