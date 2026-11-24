import { AnimationContainer } from '../../../src/animation-container';
import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Tooltip } from '../../../src/tooltip';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const description = 'The Heatmap chart uses color to represent data values in a matrix, highlighting variations in data intensity.';

const SERIES = [ 'A', 'B', 'C', 'D', 'E', 'F' ] as const;
const TILE_VALUES = [ 10, 13, 28, 34, 43, 52, 66, 78, 81, 97 ];
const SINGLE_VALUES = [
    [ 66, 28, 13, 13, 10, 65, 81, 52, 87, 34 ],
    [ 72, 41, 47, 12, 3, 50, 22, 90, 31, 47 ],
    [ 16, 86, 1, 6, 78, 44, 29, 57, 38, 27 ],
    [ 40, 10, 18, 35, 58, 12, 72, 85, 34, 66 ],
    [ 34, 28, 15, 73, 58, 16, 28, 64, 37, 19 ],
    [ 63, 21, 52, 44, 97, 83, 22, 36, 48, 17 ],
    [ 81, 25, 53, 78, 42, 65, 70, 16, 23, 42 ],
    [ 88, 56, 78, 69, 29, 36, 33, 19, 67, 84 ],
    [ 54, 87, 32, 16, 18, 54, 93, 50, 33, 4 ],
    [ 68, 38, 17, 43, 29, 63, 72, 83, 27, 83 ],
];
const SINGLE_STEPS = [
    [ 7, 3, 2, 2, 1, 7, 9, 6, 9, 4 ],
    [ 8, 5, 5, 2, 1, 5, 3, 9, 4, 5 ],
    [ 2, 9, 1, 1, 8, 5, 3, 6, 4, 3 ],
    [ 4, 1, 2, 4, 6, 2, 8, 9, 4, 7 ],
    [ 4, 3, 2, 8, 6, 2, 3, 7, 4, 2 ],
    [ 7, 3, 6, 5, 10, 9, 3, 4, 5, 2 ],
    [ 9, 3, 6, 8, 5, 7, 8, 2, 3, 5 ],
    [ 9, 6, 8, 7, 3, 4, 4, 2, 7, 9 ],
    [ 6, 9, 4, 2, 2, 6, 10, 5, 4, 1 ],
    [ 7, 4, 2, 5, 3, 7, 8, 9, 3, 9 ],
];
const MULTI_VALUES = [
    [ 31, 27, 16, 74, 50, 6, 22, 65, 37, 13 ],
    [ 66, 21, 52, 43, 97, 81, 28, 34, 45, 18 ],
    [ 84, 25, 59, 74, 41, 69, 71, 11, 23, 43 ],
    [ 80, 56, 78, 63, 24, 33, 38, 17, 62, 82 ],
    [ 51, 84, 32, 16, 11, 55, 99, 42, 30, 10 ],
    [ 66, 34, 13, 49, 22, 66, 78, 89, 27, 83 ],
];
const MULTI_STEPS = [
    [ 4, 3, 2, 8, 6, 2, 3, 7, 4, 2 ],
    [ 7, 3, 6, 5, 10, 9, 3, 4, 5, 2 ],
    [ 9, 3, 6, 8, 5, 7, 8, 2, 3, 5 ],
    [ 9, 6, 8, 7, 3, 4, 4, 2, 7, 9 ],
    [ 6, 9, 4, 2, 2, 6, 10, 5, 4, 1 ],
    [ 7, 4, 2, 5, 3, 7, 8, 9, 3, 9 ],
];
const MULTI_LEGEND_SERIES = [ 'A', 'E', 'D', 'A', 'B', 'C' ] as const;

const tileStepLabel = (step: number) => `Step ${step}`;
const seriesVariable = (series: string) => `--kendo-color-series-${series.toLowerCase()}`;
const valueColor = (step: number) => (
    step < 6 ? '--kendo-color-on-app-surface' : '--kendo-color-surface-alt'
);

type TileState = 'Normal' | 'Hover';
type TileShape = 'Square' | 'Rounded Square' | 'Circle';

function TileVisual({
    value,
    step,
    series = 'A',
    state = 'Normal',
    shape = 'Square',
    overlay = true,
}: {
    value: number;
    step: number;
    series?: string;
    state?: TileState;
    shape?: TileShape;
    overlay?: boolean;
}) {
    const fill = seriesVariable(series);
    const overlayHidden = !overlay;
    const overlayName = !overlay || step === 7
        ? 'Color Overlay (10-90%)'
        : `Color Overlay (${(10 - step) * 10}%)`;
    const hoverFill = state === 'Hover' ? '--kendo-color-surface-alt' : '--kendo-color-app-surface';
    const radius = shape === 'Circle' ? '50%' : shape === 'Rounded Square' ? 5 : 0;

    return (
        <div
            data-figma-name="_Base Heatmap Tile Square"
            data-figma-sizing="fixed,fixed"
            style={{
                position: 'relative',
                width: 30,
                height: 30,
                overflow: 'hidden',
                boxSizing: 'border-box',
                borderRadius: radius,
            }}
        >
            <div
                data-figma-name="Background"
                data-figma-fill={fill}
                data-figma-sizing="fixed,fixed"
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 0,
                    backgroundColor: `var(${fill})`,
                    borderRadius: radius,
                }}
            />
            <div
                data-figma-name={overlayName}
                data-figma-fill="--kendo-color-surface-alt"
                data-figma-hidden={overlayHidden ? '' : undefined}
                aria-hidden={overlayHidden ? 'true' : undefined}
                data-figma-sizing="fixed,fixed"
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 1,
                    backgroundColor: 'var(--kendo-color-surface-alt)',
                    borderRadius: radius,
                    opacity: overlay ? (10 - step) / 10 : 0.9,
                    visibility: overlayHidden ? 'hidden' : 'visible',
                }}
            />
            <div
                data-figma-name="Hover Overlay"
                data-figma-fill={hoverFill}
                data-figma-hidden={state === 'Normal' ? '' : undefined}
                aria-hidden={state === 'Normal' ? 'true' : undefined}
                data-figma-sizing="fixed,fixed"
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 2,
                    backgroundColor: `var(${hoverFill})`,
                    borderRadius: radius,
                    opacity: 0.35,
                    visibility: state === 'Hover' ? 'visible' : 'hidden',
                }}
            />
            <div
                data-figma-name="Label"
                data-figma-sizing="fixed,fixed"
                style={{
                    position: 'absolute',
                    inset: 0,
                    zIndex: 3,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    font: '400 14px/20px Inter, sans-serif',
                    whiteSpace: 'pre',
                }}
            >
                <span
                    data-figma-name={String(value)}
                    data-figma-text="Tile Text"
                    data-figma-color={valueColor(step)}
                    style={{ color: `var(${valueColor(step)})` }}
                >
                    {value}
                </span>
            </div>
        </div>
    );
}

function BaseTileInstance({
    value,
    step,
    series = 'A',
    state = 'Normal',
    shape = 'Square',
    overlay = true,
}: {
    value: number;
    step: number;
    series?: string;
    state?: TileState;
    shape?: TileShape;
    overlay?: boolean;
}) {
    return (
        <div
            data-figma-instance="_Base Heatmap Tile Square"
            data-figma-name="_Base Heatmap Tile Square"
            data-figma-sizing="hug,hug"
            style={{ position: 'relative', display: 'block', width: 30, height: 30 }}
        >
            <TileVisual
                value={value}
                step={step}
                series={series}
                state={state}
                shape={shape}
                overlay={overlay}
            />
        </div>
    );
}

function TileInstance({
    value,
    step,
    series = 'A',
    state = 'Normal',
    shape = 'Square',
    overlay = true,
}: {
    value: number;
    step: number;
    series?: string;
    state?: TileState;
    shape?: TileShape;
    overlay?: boolean;
}) {
    return (
        <div
            data-figma-instance="Tile"
            data-figma-instance-variant={`State=${state}`}
            data-figma-name="Tile"
            data-figma-sizing="hug,hug"
            style={{ position: 'relative', display: 'block', width: 30, height: 30 }}
        >
            <BaseTileInstance
                value={value}
                step={step}
                series={series}
                state={state}
                shape={shape}
                overlay={overlay}
            />
        </div>
    );
}

function TileSquareStepInstance({
    value,
    step,
    series = 'A',
    state = 'Normal',
    shape = 'Square',
}: {
    value: number;
    step: number;
    series?: string;
    state?: TileState;
    shape?: TileShape;
}) {
    return (
        <div
            data-figma-instance="Tile Square - Steps"
            data-figma-instance-variant={`Step=${tileStepLabel(step)}, State=${state}`}
            data-figma-name="Tile Square - Steps"
            data-figma-sizing="hug,hug"
            style={{ position: 'relative', display: 'block', width: 30, height: 30 }}
        >
            <TileInstance
                value={value}
                step={step}
                series={series}
                state={state}
                shape={shape}
            />
        </div>
    );
}

function PublicTile({ state }: { state: TileState }) {
    return (
        <div
            data-figma-component="Tile"
            data-figma-variant={`State=${state}`}
            data-figma-sizing="fixed,fixed"
            style={{ position: 'relative', display: 'block', width: 30, height: 30 }}
        >
            <TileInstance value={20} step={10} state={state} overlay={false} />
        </div>
    );
}

function PublicStepTile({ step, state }: { step: number; state: TileState }) {
    return (
        <div
            data-figma-component="Tile Square - Steps"
            data-figma-variant={`Step=${tileStepLabel(step)}, State=${state}`}
            data-figma-sizing="fixed,fixed"
            style={{ position: 'relative', display: 'block', width: 30, height: 30 }}
        >
            <TileInstance value={TILE_VALUES[step - 1]} step={step} state={state} />
        </div>
    );
}

function PublicVariantTile({
    series,
    step,
    state,
}: {
    series: string;
    step: number;
    state: TileState;
}) {
    return (
        <div
            data-figma-component="Tile Square - Variants"
            data-figma-variant={`Series Color=Series ${series}, Opacity Step=${tileStepLabel(step)}, State=${state}`}
            data-figma-sizing="fixed,fixed"
            style={{ position: 'relative', display: 'block', width: 30, height: 30 }}
        >
            <TileSquareStepInstance
                value={TILE_VALUES[step - 1]}
                step={step}
                series={series}
                state={state}
            />
        </div>
    );
}

function TileShapeSpecimen({ shape }: { shape: TileShape }) {
    return (
        <div
            data-figma-name="Tile Square - Steps"
            data-figma-instance="Tile Square - Steps"
            data-figma-instance-variant="Step=Step 10, State=Normal"
            data-figma-sizing="fixed,fixed"
            style={{ position: 'relative', display: 'block', width: 30, height: 30 }}
        >
            <div
                data-figma-name="Tile"
                data-figma-instance="Tile"
                data-figma-instance-variant="State=Normal"
                data-figma-sizing="hug,hug"
                style={{ position: 'relative', display: 'block', width: 30, height: 30 }}
            >
                <BaseTileInstance value={97} step={10} shape={shape} />
            </div>
        </div>
    );
}

const HeatmapExamples = [
    {
        label: 'Heatmap - Circle Tiles - Multiple Series',
        variant: 'Tiles=Circle, Series=All, Tooltip=true, Crosshair=true, Gap between=false',
        width: 450,
        height: 287,
        tileShape: 'Circle',
        series: 'All',
        tooltip: true,
        crosshair: true,
        gap: false,
        title: false,
        values: MULTI_VALUES,
        steps: MULTI_STEPS,
    },
    {
        label: 'Heatmap - Rounded Square Tiles - Multiple Series',
        variant: 'Tiles=Rounded Square, Series=All, Tooltip=true, Crosshair=false, Gap between=false',
        width: 484,
        height: 276,
        tileShape: 'Rounded Square',
        series: 'All',
        tooltip: true,
        crosshair: false,
        gap: false,
        title: true,
        values: MULTI_VALUES,
        steps: MULTI_STEPS,
    },
    {
        label: 'Heatmap - Rounded Square Tiles - One Series - Padding',
        variant: 'Tiles=Rounded Square, Series=Single, Tooltip=false, Crosshair=false, Gap between=true',
        width: 388,
        height: 415,
        tileShape: 'Rounded Square',
        series: 'Single',
        tooltip: false,
        crosshair: false,
        gap: true,
        title: true,
        values: SINGLE_VALUES,
        steps: SINGLE_STEPS,
    },
    {
        label: 'Heatmap - Rounded Square Tiles - One Series',
        variant: 'Tiles=Rounded Square, Series=Single, Tooltip=false, Crosshair=false, Gap between=false',
        width: 370,
        height: 396,
        tileShape: 'Rounded Square',
        series: 'Single',
        tooltip: false,
        crosshair: false,
        gap: false,
        title: true,
        values: SINGLE_VALUES,
        steps: SINGLE_STEPS,
    },
] as const;

function TileCell({
    x,
    y,
    value,
    step,
    series,
    shape,
}: {
    x: number;
    y: number;
    value: number;
    step: number;
    series: string;
    shape: 'Rounded Square' | 'Circle';
}) {
    const seriesName = `Series ${series}`;
    const radius = shape === 'Circle' ? 15 : 4;
    const overlayOpacity = (10 - step) / 10;
    const labelFill = step < 6 ? 'var(--kendo-color-on-app-surface)' : 'var(--kendo-color-surface-alt)';
    const color = seriesVariable(series);
    const variant = `Series Color=${seriesName}, Opacity Step=${tileStepLabel(step)}, State=Normal`;

    return (
        <g
            key={`${series}-${x}-${y}`}
            transform={`translate(${x} ${y})`}
            data-figma-name="Tile Square - Variants"
            data-figma-instance="Tile Square - Variants"
            data-figma-instance-variant={variant}
        >
            <g
                data-figma-name="Tile Square - Steps"
                data-figma-instance="Tile Square - Steps"
                data-figma-instance-variant={`Step=${tileStepLabel(step)}, State=Normal`}
            >
                <g
                    data-figma-name="Tile"
                    data-figma-instance="Tile"
                    data-figma-instance-variant="State=Normal"
                >
                    <g data-figma-name="_Base Heatmap Tile Square" data-figma-instance="_Base Heatmap Tile Square">
                        <rect
                            data-figma-name="Background"
                            data-figma-fill={color}
                            x={0}
                            y={0}
                            width={30}
                            height={30}
                            rx={radius}
                            fill={`var(${color})`}
                        />
                        <rect
                            data-figma-name={step === 7 ? 'Color Overlay (10-90%)' : `Color Overlay (${(10 - step) * 10}%)`}
                            data-figma-fill="--kendo-color-surface-alt"
                            x={0}
                            y={0}
                            width={30}
                            height={30}
                            rx={radius}
                            fill="var(--kendo-color-surface-alt)"
                            fillOpacity={overlayOpacity}
                        />
                        <rect
                            data-figma-name="Hover Overlay"
                            data-figma-fill="--kendo-color-app-surface"
                            data-figma-hidden=""
                            aria-hidden="true"
                            x={0}
                            y={0}
                            width={30}
                            height={30}
                            rx={radius}
                            fill="var(--kendo-color-app-surface)"
                            visibility="hidden"
                        />
                        <text
                            data-figma-name={String(value)}
                            data-figma-text="Tile Text"
                            data-figma-color={step < 6 ? '--kendo-color-on-app-surface' : '--kendo-color-surface-alt'}
                            x={15}
                            y={19}
                            textAnchor="middle"
                            fill={labelFill}
                            fontFamily="Inter, sans-serif"
                            fontSize={14}
                            fontWeight={400}
                        >
                            {value}
                        </text>
                    </g>
                </g>
            </g>
        </g>
    );
}

const calloutPositions = [ 'top', 'bottom', 'left', 'right' ] as const;

function TooltipContent({ value, textColor }: { value: string; textColor?: string }) {
    return (
        <div data-figma-name="Content" style={{ position: 'relative' }}>
            <span
                data-figma-name="Tooltip Title"
                data-figma-text="Tooltip Title"
                data-figma-hidden=""
                aria-hidden="true"
                hidden
                style={{
                    position: 'absolute',
                    left: 0,
                    top: 0,
                    visibility: 'hidden',
                    pointerEvents: 'none',
                    whiteSpace: 'nowrap',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 17.5,
                    fontWeight: 400,
                    lineHeight: '18px',
                }}
            >
                Tooltip Title
            </span>
            <span
                data-figma-name="Content"
                data-figma-text="Content"
                data-figma-color={textColor}
            >
                {value}
            </span>
        </div>
    );
}

function TooltipCalloutAlternatives() {
    return (
        <>
            {calloutPositions.map(position => (
                <Tooltip
                    key={position}
                    data-figma-name="Tooltip"
                    data-figma-instance="Tooltip"
                    data-figma-instance-variant={`Closable=false, Callout=true, Callout Position=${position}`}
                    data-figma-hidden=""
                    aria-hidden="true"
                    hidden
                    callout={position}
                    content=""
                    style={{ visibility: 'hidden', pointerEvents: 'none' }}
                />
            ))}
        </>
    );
}

function ChartTooltip({
    left,
    top,
    value,
    crosshair,
    series,
}: {
    left: number;
    top: number;
    value: string;
    crosshair: boolean;
    series: string;
}) {
    const fill = seriesVariable(series);
    const tooltipStyle = crosshair ? undefined : {
        backgroundColor: `var(${fill})`,
        borderColor: `var(${fill})`,
        opacity: 1,
        borderWidth: '1px',
    };

    return (
        <div
            data-figma-name="Tooltip"
            data-figma-instance="Tooltip"
            data-figma-instance-variant="Closable=false, Callout=false, Callout Position=NA"
            data-figma-sizing="hug,hug"
            style={{
                position: 'absolute',
                left,
                top,
                pointerEvents: 'none',
            }}
        >
            <div
                data-figma-name="_Base Tooltip"
                data-figma-instance="_Base Tooltip"
                data-figma-sizing="hug,hug"
                style={{ position: 'relative', width: 'max-content' }}
            >
                <AnimationContainer
                    className="k-chart-tooltip-wrapper"
                    style={{ display: 'inline-block', position: 'relative', overflow: 'visible' }}
                >
                    <div className="k-popup">
                        <div
                            className={`k-chart-tooltip${crosshair ? ' k-chart-crosshair-tooltip' : ''}`}
                            data-figma-name="Tooltip"
                            data-figma-fill={crosshair ? undefined : fill}
                            data-figma-color={crosshair ? undefined : '--kendo-color-surface-alt'}
                            style={tooltipStyle}
                        >
                            <TooltipContent
                                value={value}
                                textColor={crosshair ? undefined : '--kendo-color-surface-alt'}
                            />
                        </div>
                    </div>
                </AnimationContainer>
                <div
                    data-figma-name="Close Button"
                    data-figma-hidden=""
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        left: 68,
                        top: 8,
                        width: 16,
                        height: 16,
                        visibility: 'hidden',
                        pointerEvents: 'none',
                    }}
                >
                    <Icon
                        icon="x"
                        variant="outline"
                        size="small"
                        data-figma-name="x"
                        data-figma-instance="x"
                        data-figma-instance-variant="Style=Outline"
                    />
                </div>
                <TooltipCalloutAlternatives />
            </div>
        </div>
    );
}

function AxisMark({
    type,
    x1,
    y1,
    x2,
    y2,
}: {
    type: 'Category' | 'Value';
    x1: number;
    y1: number;
    x2: number;
    y2: number;
}) {
    return (
        <line
            data-figma-name="Axis"
            data-figma-instance="Axis"
            data-figma-instance-variant={`Type=${type}`}
            data-figma-sizing="hug,hug"
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="var(--kendo-color-border)"
            strokeOpacity={0.35}
            strokeWidth={1}
        />
    );
}

function AxisMarks({
    rows,
    columns,
    categoryCopies,
    gridX,
    gridY,
    cellStep,
}: {
    rows: number;
    columns: number;
    categoryCopies: number;
    gridX: number;
    gridY: number;
    cellStep: number;
}) {
    const bottom = gridY + rows * cellStep;
    const right = gridX + columns * cellStep;

    return (
        <>
            <AxisMark type="Value" x1={gridX} y1={gridY} x2={gridX} y2={bottom} />
            {Array.from({ length: columns }, (_, column) => (
                <AxisMark
                    key={`value-tick-${column}`}
                    type="Value"
                    x1={gridX + column * cellStep + 15}
                    y1={bottom}
                    x2={gridX + column * cellStep + 15}
                    y2={bottom + 6}
                />
            ))}
            <AxisMark type="Category" x1={gridX} y1={bottom} x2={right} y2={bottom} />
            {Array.from({ length: categoryCopies }, (_, copy) => Array.from({ length: rows }, (_, row) => (
                <AxisMark
                    key={`category-tick-${copy}-${row}`}
                    type="Category"
                    x1={gridX - 6}
                    y1={gridY + row * cellStep + 15}
                    x2={gridX}
                    y2={gridY + row * cellStep + 15}
                />
            )))}
        </>
    );
}

function HeatmapLegend({ series }: { series: readonly string[] }) {
    return (
        <div
            data-figma-name="Legend"
            data-figma-sizing="fixed,fixed"
            style={{
                position: 'absolute',
                left: 371,
                top: 38,
                width: 113,
                height: 168,
                pointerEvents: 'none',
            }}
        >
            {series.map((seriesName, row) => (
                <div
                    key={`${seriesName}-${row}`}
                    data-figma-name="Chart Legend Label"
                    data-figma-instance="Chart Legend Label"
                    data-figma-instance-variant="State=Normal"
                    data-figma-sizing="fixed,fixed"
                    style={{
                        position: 'absolute',
                        left: 0,
                        top: row * 30.8,
                        width: 113,
                        height: 14,
                    }}
                >
                    <div
                        data-figma-name="Marker"
                        data-figma-sizing="fixed,fixed"
                        style={{
                            position: 'absolute',
                            left: 0,
                            top: 5.5,
                            width: 15,
                            height: 3,
                        }}
                    >
                        <div
                            data-figma-name="Color Marker"
                            data-figma-fill={seriesVariable(seriesName)}
                            data-figma-sizing="fixed,fixed"
                            style={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                width: 15,
                                height: 3,
                                backgroundColor: `var(${seriesVariable(seriesName)})`,
                            }}
                        />
                        <div
                            data-figma-name="Square Color Marker"
                            data-figma-fill="--kendo-color-series-f"
                            data-figma-hidden=""
                            aria-hidden="true"
                            data-figma-sizing="fixed,fixed"
                            style={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                width: 15,
                                height: 15,
                                backgroundColor: 'var(--kendo-color-series-f)',
                                visibility: 'hidden',
                            }}
                        />
                    </div>
                    <div
                        data-figma-name="Text"
                        data-figma-sizing="fixed,fixed"
                        style={{ position: 'absolute', left: 23, top: 0, width: 90, height: 14 }}
                    >
                        <span
                            data-figma-name="Legend Label"
                            data-figma-text="Legend Label"
                            data-figma-color="--kendo-color-on-app-surface"
                            style={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                width: 90,
                                height: 14,
                                overflow: 'hidden',
                                color: 'var(--kendo-color-on-app-surface)',
                                fontFamily: 'Inter, sans-serif',
                                fontSize: 14,
                                fontWeight: 400,
                                lineHeight: '14px',
                                whiteSpace: 'pre',
                            }}
                        >
                            Legend Label
                        </span>
                    </div>
                </div>
            ))}
        </div>
    );
}

type HeatmapExample = (typeof HeatmapExamples)[number];

function HeatmapChart({ example }: { example: HeatmapExample }) {
    const rows = example.values.length;
    const columns = example.values[0].length;
    const cellGap = example.gap ? 2 : 0;
    const cellStep = 30 + cellGap;
    const gridX = example.series === 'Single' ? 69 : example.tileShape === 'Circle' ? 65 : 62;
    const gridY = example.series === 'Single' || example.tileShape !== 'Circle' ? 32 : 43;
    const categoryCopies = example.series === 'All' && example.tileShape === 'Rounded Square' ? 2 : 1;
    const seriesForRow = example.series === 'Single'
        ? Array.from({ length: rows }, () => 'A')
        : [ 'F', 'E', 'D', 'C', 'B', 'A' ];

    return (
        <Chart
            ariaRoleDescription="Heatmap chart"
            data-figma-component="Heatmap"
            data-figma-variant={example.variant}
            data-figma-name="Heatmap"
            data-figma-sizing="fixed,fixed"
            style={{
                position: 'relative',
                width: example.width,
                height: example.height,
                overflow: 'visible',
            }}
        >
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width={example.width}
                height={example.height}
                viewBox={`0 0 ${example.width} ${example.height}`}
                data-figma-name="HeatMap Slot"
                aria-label="Heatmap data visualization"
                style={{
                    display: 'block',
                    width: '100%',
                    height: '100%',
                    overflow: 'visible',
                    fontFamily: 'Inter, sans-serif',
                    fontWeight: 400,
                }}
            >
                <rect
                    data-figma-name="Chart Background"
                    x={0}
                    y={0}
                    width={example.width}
                    height={example.height}
                    fill="var(--kendo-chart-bg)"
                />
                {example.title && (
                    <text
                        data-figma-name="Heatmap Title"
                        x={gridX + 150}
                        y={17}
                        textAnchor="middle"
                        fill="var(--kendo-chart-text)"
                        fontSize={18}
                        fontWeight={500}
                    >
                        Heatmap Title
                    </text>
                )}
                <AxisMarks
                    rows={rows}
                    columns={columns}
                    categoryCopies={categoryCopies}
                    gridX={gridX}
                    gridY={gridY}
                    cellStep={cellStep}
                />
                <g data-figma-name="Value Axis Labels">
                    {Array.from({ length: rows }, (_, row) => (
                        <text
                            key={`row-${row}`}
                            data-figma-name="Axis Label"
                            data-figma-instance="Axis Label"
                            x={0}
                            y={gridY + row * cellStep + 18}
                            textAnchor="start"
                            fill="var(--kendo-chart-text)"
                            fontSize={14}
                        >
                            Metric {rows - row}
                        </text>
                    ))}
                </g>
                <g data-figma-name="Heatmap Tiles">
                    {example.values.flatMap((row, rowIndex) => row.map((value, columnIndex) => (
                        <TileCell
                            key={`${rowIndex}-${columnIndex}`}
                            x={gridX + columnIndex * cellStep}
                            y={gridY + rowIndex * cellStep}
                            value={value}
                            step={example.steps[rowIndex][columnIndex]}
                            series={seriesForRow[rowIndex]}
                            shape={example.tileShape}
                        />
                    )))}
                </g>
                <g data-figma-name="Category Axis Labels">
                    {example.values[0].map((_, column) => {
                        const labelX = gridX - 26 + column * cellStep;
                        const labelY = example.height - 14;
                        return (
                            <text
                                key={`column-${column}`}
                                data-figma-name="Axis Label"
                                data-figma-instance="Axis Label"
                                transform={`rotate(-45 ${labelX} ${labelY})`}
                                x={labelX}
                                y={labelY}
                                textAnchor="start"
                                fill="var(--kendo-chart-text)"
                                fontSize={14}
                            >
                                Metric {11 + column}
                            </text>
                        );
                    })}
                </g>
                {example.crosshair && (
                    <g data-figma-name="Crosshair">
                        <line
                            data-figma-name="Horizontal Crosshair"
                            x1={gridX}
                            y1={148}
                            x2={gridX + 300}
                            y2={148}
                            stroke="var(--kendo-color-primary)"
                            strokeWidth={1}
                        />
                        <line
                            data-figma-name="Vertical Crosshair"
                            x1={200}
                            y1={gridY}
                            x2={200}
                            y2={gridY + rows * 30}
                            stroke="var(--kendo-color-primary)"
                            strokeWidth={1}
                        />
                        <g
                            data-figma-name="Chart Circle"
                            data-figma-instance="Chart Circle"
                            data-figma-instance-variant="State=Hover"
                        >
                            <circle
                                data-figma-name="Circle"
                                data-figma-fill="--kendo-color-series-d"
                                data-figma-stroke="--kendo-color-surface-alt"
                                cx={200}
                                cy={148}
                                r={5}
                                fill="var(--kendo-color-series-d)"
                                stroke="var(--kendo-color-surface-alt)"
                                strokeWidth={2}
                            />
                        </g>
                    </g>
                )}
            </svg>
            {example.series === 'All' && example.tileShape === 'Rounded Square' && (
                <HeatmapLegend series={MULTI_LEGEND_SERIES} />
            )}
            {example.tooltip && example.tileShape === 'Circle' && (
                <>
                    <ChartTooltip left={173} top={3.437} value="7.295" crosshair series="D" />
                    <ChartTooltip left={375} top={132.437} value="7.295" crosshair series="D" />
                </>
            )}
            {example.tooltip && example.tileShape === 'Rounded Square' && (
                <ChartTooltip left={147.5} top={103.5} value="78" crosshair={false} series="D" />
            )}
        </Chart>
    );
}

export default function HeatmapFigmaPage() {
    return (
        <Page name="Heatmap page" padding={96} gap={96} style={{ borderRadius: 24 }}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Column
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={24}
                        style={{ width: 1114, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">Heatmap</h1>
                        <a
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                color: 'var(--kendo-color-secondary)',
                                fontSize: 20,
                                lineHeight: '28px',
                                textTransform: 'uppercase',
                                textDecoration: 'underline',
                            }}
                        >
                            <span
                                style={{
                                    display: 'inline-flex',
                                    width: 24,
                                    height: 24,
                                    flex: '0 0 24px',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}
                            >
                                <Icon
                                    icon="hyperlink-open"
                                    size="large"
                                    variant="outline"
                                    data-figma-name="hyperlink-open"
                                    data-figma-instance="hyperlink-open"
                                    data-figma-instance-variant="Style=Outline"
                                    data-figma-swap="Instance"
                                    style={{ width: 24, height: 24 }}
                                />
                            </span>
                            <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                DOCUMENTATION
                            </span>
                        </a>
                        <p data-figma-name="Description">{description}</p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    data-figma-instance="Figma Separator"
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                        opacity: 0.5,
                    }}
                />
            </Column>

            <Row name="Tile base, states and shapes" gap={48} align="start">
                <Example label="_Base Heatmap Tile Square">
                    <BaseTileInstance value={20} step={10} overlay={false} />
                </Example>
                <ComponentSet name="Chart Tile" layout="row" gap={24} padding={24}>
                    {([ 'Normal', 'Hover' ] as const).map(state => (
                        <Example key={state} label={state}>
                            <PublicTile state={state} />
                        </Example>
                    ))}
                </ComponentSet>
                <Example label="Tile - Shapes">
                    <Row name="Tile shape examples" gap={24} align="start">
                        {([ 'Square', 'Rounded Square', 'Circle' ] as const).map(shape => (
                            <Example key={shape} label={shape}>
                                <TileShapeSpecimen shape={shape} />
                            </Example>
                        ))}
                    </Row>
                </Example>
            </Row>

            <ComponentSet name="Tile Square - Steps" layout="column" gap={24} padding={24}>
                {([ 'Normal', 'Hover' ] as const).map(state => (
                    <Example key={state} label={state}>
                        <Row name={`Tile Square - Steps ${state}`} gap={12}>
                            {Array.from({ length: 10 }, (_, index) => {
                                const step = 10 - index;
                                return <PublicStepTile key={step} step={step} state={state} />;
                            })}
                        </Row>
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet name="Tile Square - Variants" layout="column" gap={24} padding={24}>
                <LayoutGrid name="Tile series variants" columns={3} gap={32} align="start">
                    {SERIES.map(series => (
                        <Example key={series} label={`Series ${series}`}>
                            <Column name={`Series ${series} states`} gap={16}>
                                {([ 'Normal', 'Hover' ] as const).map(state => (
                                    <Example key={state} label={state}>
                                        <Row name={`Series ${series} ${state}`} gap={8}>
                                            {Array.from({ length: 10 }, (_, index) => {
                                                const step = 10 - index;
                                                return (
                                                    <PublicVariantTile
                                                        key={step}
                                                        series={series}
                                                        step={step}
                                                        state={state}
                                                    />
                                                );
                                            })}
                                        </Row>
                                    </Example>
                                ))}
                            </Column>
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <ComponentSet name="Heatmap" layout="column" gap={32} padding={24}>
                <LayoutGrid name="Heatmap examples" columns={2} gap={32} align="start">
                    {HeatmapExamples.map(example => (
                        <Example key={example.variant} label={example.label}>
                            <HeatmapChart example={example} />
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>
        </Page>
    );
}
