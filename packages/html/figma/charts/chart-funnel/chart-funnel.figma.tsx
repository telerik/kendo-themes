import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Tooltip } from '../../../src/tooltip';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const description = 'The Funnel chart shows the progressive reduction of data as it passes through stages in a process, often used in sales and marketing.';

const stages = [
    { id: 'A', label: 'Label A', sideLabel: 'Label A', color: '--kendo-chart-series-1', labelWidth: 50, centerX: 192, centerWidth: 50, labelY: 20, path: 'M 0 0 H 255 L 235 42 H 20 Z' },
    { id: 'B', label: 'Label B', sideLabel: 'Label B', color: '--kendo-chart-series-2', labelWidth: 49, centerX: 192.5, centerWidth: 49, labelY: 62, path: 'M 20 42 H 235 L 225 84 H 30 Z' },
    { id: 'C', label: 'Label C', sideLabel: 'Label C', color: '--kendo-chart-series-3', labelWidth: 51, centerX: 191.5, centerWidth: 51, labelY: 104, path: 'M 30 84 H 225 L 195 126 H 60 Z' },
    { id: 'D', label: 'Label D', sideLabel: 'Longer Label D', color: '--kendo-chart-series-4', labelWidth: 101, centerX: 192, centerWidth: 50, labelY: 146, path: 'M 60 126 H 195 L 155 168 H 100 Z' },
    { id: 'E', label: 'Label E', sideLabel: 'Label E', color: '--kendo-chart-series-5', labelWidth: 49, centerX: 193, centerWidth: 49, labelY: 188, path: 'M 100 168 H 155 L 135 210 H 120 Z' },
    { id: 'F', label: 'Label F', sideLabel: 'Label F', color: '--kendo-chart-series-6', labelWidth: 49, centerX: 193, centerWidth: 49, labelY: 230, path: 'M 120 210 H 135 V 252 H 120 Z' },
] as const;

const chartLabelStyle = {
    fontFamily: 'var(--kendo-font-family)',
    fontSize: 'var(--kendo-font-size-sm)',
    fontWeight: 'var(--kendo-font-weight-normal)',
};

const hiddenCallouts = [
    { name: 'Top Callout', position: 'top', x: 48, y: -6 },
    { name: 'Bottom Callout', position: 'bottom', x: 60, y: 38 },
    { name: 'Left Callout', position: 'left', x: -6, y: 22 },
    { name: 'Right Callout', position: 'right', x: 113, y: 10 },
] as const;

function FunnelTooltipAlternatives() {
    return (
        <>
            <div
                data-figma-name="Tooltip Title"
                data-figma-hidden=""
                aria-hidden="true"
                style={{
                    position: 'absolute',
                    left: 10,
                    top: 6,
                    width: 98,
                    height: 18,
                    visibility: 'hidden',
                }}
            >
                <Tooltip
                    id="funnel-hidden-title-variant"
                    title="Tooltip Title"
                    content=""
                    aria-hidden="true"
                    style={{ left: -10, top: -6, visibility: 'hidden' }}
                />
            </div>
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
                }}
            >
                <Tooltip
                    id="funnel-hidden-close-variant"
                    content=""
                    closable
                    aria-hidden="true"
                    style={{ left: -18, top: -6, visibility: 'hidden' }}
                />
            </div>
            {hiddenCallouts.map((callout) => (
                <div
                    key={callout.position}
                    data-figma-name={callout.name}
                    data-figma-hidden=""
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        left: callout.x,
                        top: callout.y,
                        width: 12,
                        height: 6,
                        visibility: 'hidden',
                    }}
                >
                    <Tooltip
                        id={`funnel-hidden-callout-${callout.position}`}
                        content=""
                        callout={callout.position}
                        aria-hidden="true"
                        style={{ left: 0, top: 0, visibility: 'hidden' }}
                    />
                </div>
            ))}
        </>
    );
}

function FunnelScene() {
    return (
        <div
            data-figma-name="Funnel"
            data-figma-component="Funnel"
            data-figma-sizing="fixed,fixed"
            style={{
                position: 'relative',
                overflow: 'visible',
                width: 430,
                height: 252,
            }}
        >
            <Chart
                ariaRoleDescription="Funnel chart"
                aria-label="Funnel"
                style={{ position: 'relative' }}
            >
                <svg
                    data-figma-name="Chart"
                    width="430"
                    height="252"
                    viewBox="0 0 430 252"
                    style={{
                        position: 'absolute',
                        left: 0,
                        top: 0,
                        display: 'block',
                        overflow: 'visible',
                    }}
                >
                    <g data-figma-name="Tunnel" transform="translate(89 0)">
                        {stages.map((stage) => (
                            <path
                                key={stage.id}
                                data-figma-name={`Series ${stage.id}`}
                                data-funnel-series={stage.id}
                                data-figma-fill={stage.color}
                                d={stage.path}
                                fill={`var(${stage.color})`}
                            />
                        ))}
                        <path
                            data-figma-name="Series C - Hover Overlay"
                            data-figma-fill="--kendo-color-surface-alt"
                            d="M 30 84 H 225 L 195 126 H 60 Z"
                            fill="var(--kendo-color-surface-alt)"
                            opacity={0.2}
                        />
                    </g>
                    <g data-figma-name="Axis Labels">
                        {stages.map((stage) => (
                            <g key={`inside-${stage.id}`}>
                                <rect
                                    data-figma-name={`Axis Label ${stage.id} Background`}
                                    data-figma-fill={stage.color}
                                    x={stage.centerX}
                                    y={stage.labelY - 7}
                                    width={stage.centerWidth}
                                    height="14"
                                    fill={`var(${stage.color})`}
                                />
                                <text
                                    data-figma-name={`Axis Label ${stage.id}`}
                                    data-figma-text="Axis Label"
                                    data-figma-color="--kendo-color-surface-alt"
                                    x={stage.centerX + stage.centerWidth / 2}
                                    y={stage.labelY}
                                    textAnchor="middle"
                                    dominantBaseline="middle"
                                    fill="var(--kendo-color-surface-alt)"
                                    style={chartLabelStyle}
                                >
                                    {stage.label}
                                </text>
                            </g>
                        ))}
                    </g>
                    <g data-figma-name="Labels - Left">
                        {stages.map((stage) => (
                            <g key={`left-${stage.id}`}>
                                <rect
                                    data-figma-name={`Axis Label ${stage.id} Background`}
                                    data-figma-fill={stage.color}
                                    x="0"
                                    y={stage.labelY - 7}
                                    width={stage.labelWidth}
                                    height="14"
                                    fill={`var(${stage.color})`}
                                />
                                <text
                                    data-figma-name={`Axis Label ${stage.id}`}
                                    data-figma-text="Axis Label"
                                    data-figma-color="--kendo-color-surface-alt"
                                    x="0"
                                    y={stage.labelY}
                                    dominantBaseline="middle"
                                    fill="var(--kendo-color-surface-alt)"
                                    style={chartLabelStyle}
                                >
                                    {stage.sideLabel}
                                </text>
                            </g>
                        ))}
                    </g>
                    <g data-figma-name="Labels - Right">
                        {stages.map((stage) => (
                            <text
                                key={`right-${stage.id}`}
                                data-figma-name={`Axis Label ${stage.id}`}
                                data-figma-text="Axis Label"
                                data-figma-color="--kendo-color-on-app-surface"
                                x="430"
                                y={stage.labelY}
                                textAnchor="end"
                                dominantBaseline="middle"
                                fill="var(--kendo-color-on-app-surface)"
                                style={chartLabelStyle}
                            >
                                {stage.sideLabel}
                            </text>
                        ))}
                    </g>
                    <g data-figma-name="Cursor" aria-hidden="true" transform="translate(266 108.814)">
                        <path
                            data-figma-name="Pointer"
                            data-figma-fill="--kendo-color-on-app-surface"
                            data-figma-stroke="--kendo-color-surface-alt"
                            data-figma-stroke-weight="1.25"
                            d="M 0 0 V 14.2 L 3.2 10.8 L 5.4 14.3 L 7.1 13.3 L 4.9 9.6 L 8.2 9.3 Z"
                            fill="var(--kendo-color-on-app-surface)"
                            stroke="var(--kendo-color-surface-alt)"
                            strokeWidth="1.25"
                        />
                    </g>
                </svg>
            </Chart>
            <div
                data-figma-name="Tooltip"
                style={{ position: 'absolute', left: 272.5, top: 76.5 }}
            >
                <Tooltip
                    id="funnel-chart-tooltip"
                    className="k-chart-tooltip"
                    data-figma-instance="Tooltip"
                    data-figma-instance-variant="Closable=false, Callout=false, Callout Position=NA"
                    data-figma-fill="--kendo-color-series-c"
                    content="Series C - 60"
                    style={{
                        position: 'relative',
                        backgroundColor: 'var(--kendo-color-series-c)',
                        fontSize: 'var(--kendo-font-size-sm)',
                        lineHeight: 'var(--kendo-line-height-sm)',
                    }}
                />
                <FunnelTooltipAlternatives />
            </div>
        </div>
    );
}

function FunnelHeader() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader
                name="Figma Header"
                data-figma-instance="Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column
                    name="_Base Figma Header"
                    data-figma-instance="_Base Figma Header"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1 data-figma-name="Title">Funnel</h1>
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
                        <span data-figma-name="Label" data-figma-text="DOCUMENTATION">
                            DOCUMENTATION
                        </span>
                    </Row>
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
                    width: 1050,
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                    opacity: 0.5,
                }}
            />
        </Column>
    );
}

export default function ChartFunnelPage() {
    return (
        <Page name="Funnel page" gap={96}>
            <FunnelHeader />
            <Example label="Funnel">
                <FunnelScene />
            </Example>
        </Page>
    );
}
