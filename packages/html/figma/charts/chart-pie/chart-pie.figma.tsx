import { Chart } from '../../../src/chart';
import { Icon } from '../../../src/icon';
import { Tooltip } from '../../../src/tooltip';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const series = [
    { name: 'Series A', token: '--kendo-color-series-a', path: 'M127.034 127.034 L127.034 0 A127.034 127.034 0 0 1 237.049 63.517 Z' },
    { name: 'Series B', token: '--kendo-color-series-b', path: 'M127.034 127.034 L237.049 63.517 A127.034 127.034 0 0 1 237.049 190.551 Z' },
    { name: 'Series C', token: '--kendo-color-series-c', path: 'M127.034 127.034 L237.049 190.551 A127.034 127.034 0 0 1 127.034 254.068 Z' },
    { name: 'Series D', token: '--kendo-color-series-d', path: 'M127.034 127.034 L127.034 254.068 A127.034 127.034 0 0 1 17.019 190.551 Z' },
    { name: 'Series E', token: '--kendo-color-series-e', path: 'M127.034 127.034 L17.019 190.551 A127.034 127.034 0 0 1 17.019 63.517 Z' },
    { name: 'Series F', token: '--kendo-color-series-f', path: 'M127.034 127.034 L17.019 63.517 A127.034 127.034 0 0 1 127.034 0 Z' },
];

const valueLabels = [
    { x: 115.5, y: 0.5, color: '--kendo-color-surface-alt' },
    { x: 36.5, y: 0, color: '--kendo-color-surface-alt' },
    { x: 0, y: 67.5, color: '--kendo-color-on-app-surface' },
    { x: 155, y: 67.5, color: '--kendo-color-surface-alt' },
    { x: 116, y: 134.5, color: '--kendo-color-surface-alt' },
    { x: 37, y: 134.5, color: '--kendo-color-surface-alt' },
];

const tooltipContent = (
    <>
        <span
            data-figma-name="Tooltip Title"
            data-figma-hidden=""
            aria-hidden="true"
            style={{ position: 'absolute', left: 0, top: 0, width: 98, height: 18, visibility: 'hidden', pointerEvents: 'none' }}
        >
            Tooltip Title
        </span>
        <span
            data-figma-name="Content"
            style={{ display: 'block', width: 87, height: 20, font: '400 14px/20px Inter, sans-serif', whiteSpace: 'nowrap' }}
        >
            Series C - 60
        </span>
    </>
);

function PieChartContent() {
    return (
        <div
            data-figma-name="Pie Chart Slot"
            style={{ position: 'relative', width: '100%', height: '100%', overflow: 'visible' }}
        >
            <svg
                data-figma-name="Chart"
                role="img"
                aria-label="Pie chart with six equal series, each valued at 60"
                width="254"
                height="254"
                viewBox="0 0 254 254"
                style={{ position: 'absolute', left: 0, top: 0, overflow: 'visible' }}
            >
                {series.map(({ name, token, path }) => (
                    <path
                        key={name}
                        data-figma-name={name}
                        data-pie-series={name}
                        data-figma-fill={token}
                        d={path}
                        fill={`var(${token})`}
                    />
                ))}
                <path
                    data-figma-name="Series C - Hover Overlay"
                    data-figma-fill="--kendo-color-series-c"
                    d="M127.034 127.034 L244.786 195.017 A135.966 135.966 0 0 1 127.034 263 Z"
                    fill="var(--kendo-color-series-c)"
                />
                <path
                    data-figma-name="Series C - Hover Overlay"
                    data-figma-fill="--kendo-color-surface-alt"
                    d="M127.034 127.034 L244.786 195.017 A135.966 135.966 0 0 1 127.034 263 Z"
                    fill="var(--kendo-color-surface-alt)"
                    opacity="0.3"
                />
            </svg>

            <div
                data-figma-name="Axis Labels"
                style={{ position: 'absolute', left: 43, top: 51.5, width: 169, height: 148.5 }}
            >
                {valueLabels.map(({ x, y, color }) => (
                    <span
                        key={`${x}-${y}`}
                        data-figma-name="Axis Label"
                        aria-label="60"
                        data-figma-color={color}
                        style={{
                            position: 'absolute',
                            left: x,
                            top: y,
                            width: 14,
                            color: `var(${color})`,
                            font: '400 14px/14px Inter, sans-serif',
                            textAlign: 'center',
                        }}
                    >
                        6<br />0
                    </span>
                ))}
            </div>

            <div
                data-figma-name="Legend"
                style={{ position: 'absolute', left: 262, top: 44, display: 'flex', flexDirection: 'column', gap: 16.4, width: 113, height: 166 }}
            >
                {series.map(({ name, token }) => (
                    <div
                        key={name}
                        data-figma-name="Chart Legend Label"
                        style={{ display: 'flex', alignItems: 'center', gap: 8, width: 113, height: 14, color: 'var(--kendo-color-on-app-surface)', font: '400 14px/14px Inter, sans-serif' }}
                    >
                        <span
                            data-figma-name="Marker"
                            style={{ position: 'relative', flex: 'none', width: 15, height: 14 }}
                        >
                            <span
                                data-figma-name="Color Marker"
                                data-figma-fill={token}
                                style={{ position: 'absolute', left: 0, top: 5.5, width: 15, height: 3, backgroundColor: `var(${token})` }}
                            />
                            <span
                                data-figma-name="Square Color Marker"
                                data-figma-hidden=""
                                data-figma-fill="--kendo-color-series-f"
                                aria-hidden="true"
                                style={{ position: 'absolute', left: 0, top: 0, width: 15, height: 15, backgroundColor: 'var(--kendo-color-series-f)', visibility: 'hidden', pointerEvents: 'none' }}
                            />
                        </span>
                        <span data-figma-name="Text" style={{ width: 90, height: 14, whiteSpace: 'nowrap' }}>
                            <span data-figma-name="Legend Label">Legend Label</span>
                        </span>
                    </div>
                ))}
            </div>

            <div
                data-figma-name="Tooltip"
                style={{ position: 'absolute', left: 205, top: 246, width: 94, height: 25, overflow: 'visible' }}
            >
                <div
                    data-figma-name="_Base Tooltip"
                    style={{ position: 'relative', width: '100%', height: '100%', overflow: 'visible' }}
                >
                    <div
                        data-figma-name="Tooltip"
                        style={{ position: 'absolute', left: -6.5, top: -3.5, width: 107, height: 32, overflow: 'visible' }}
                    >
                        <Tooltip
                            data-figma-fill="--kendo-color-series-c"
                            content={tooltipContent}
                            style={{
                                position: 'absolute',
                                left: 0,
                                top: 0,
                                width: 107,
                                height: 32,
                                padding: '6px 10px',
                                borderRadius: 'var(--kendo-border-radius-md)',
                                backgroundColor: 'var(--kendo-color-series-c)',
                                color: 'var(--kendo-color-surface-alt)',
                                boxShadow: 'var(--kendo-elevation-4)',
                            }}
                        />
                        <div
                            data-figma-name="Close Button"
                            data-figma-hidden=""
                            aria-hidden="true"
                            tabIndex={-1}
                            className="k-tooltip-button"
                            style={{ position: 'absolute', left: 68, top: 8, width: 16, height: 16, visibility: 'hidden', pointerEvents: 'none' }}
                        >
                            <Icon icon="x" />
                        </div>
                    </div>
                    <span data-figma-name="Top Callout" data-figma-hidden="" aria-hidden="true" style={{ position: 'absolute', left: 41, top: -6, width: 12, height: 6, visibility: 'hidden', pointerEvents: 'none' }} />
                    <span data-figma-name="Bottom Callout" data-figma-hidden="" aria-hidden="true" style={{ position: 'absolute', left: 53, top: 31, width: 12, height: 6, visibility: 'hidden', pointerEvents: 'none' }} />
                    <span data-figma-name="Left Callout" data-figma-hidden="" aria-hidden="true" style={{ position: 'absolute', left: -6, top: 19, width: 12, height: 6, visibility: 'hidden', pointerEvents: 'none' }} />
                    <span data-figma-name="Right Callout" data-figma-hidden="" aria-hidden="true" style={{ position: 'absolute', left: 100, top: 7, width: 12, height: 6, visibility: 'hidden', pointerEvents: 'none' }} />
                </div>
            </div>

            <div
                data-figma-name="Cursor"
                aria-hidden="true"
                style={{ position: 'absolute', left: 188, top: 195, width: 35, height: 35, overflow: 'hidden', pointerEvents: 'none' }}
            >
                <svg data-figma-name="Pointer" width="35" height="35" viewBox="0 0 35 35">
                    <path
                        data-figma-name="Union"
                        d="M13 10.814v14.376l3.74-3.79 2.45 4.12 1.98-1.18-2.45-4.12 4.445-.42z"
                        fill="var(--kendo-color-on-app-surface)"
                        stroke="var(--kendo-color-surface-alt)"
                        strokeWidth="1"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>
        </div>
    );
}

function DocumentationLink() {
    return (
        <Row
            name="Documentation"
            data-figma-color="--kendo-color-secondary"
            gap={8}
            align="center"
            style={{
                height: 28,
                width: 'fit-content',
                fontSize: 20,
                lineHeight: 1.42,
                textTransform: 'uppercase',
                textDecoration: 'underline',
                color: 'var(--kendo-color-secondary)',
            }}
        >
            <Icon
                icon="hyperlink-open"
                size="medium"
                variant="outline"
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

function PageChrome() {
    return (
        <Column name="Header and separator" gap={32}>
            <PageHeader name="Figma Header" style={{ paddingBottom: 0, borderBottom: 0 }}>
                <Column
                    name="Header Text"
                    gap={24}
                    data-figma-color="--kendo-color-on-app-surface"
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, system-ui, sans-serif', color: 'var(--kendo-color-on-app-surface)' }}
                >
                    <h1 data-figma-name="Title">Pie</h1>
                    <DocumentationLink />
                    <p data-figma-name="Description">
                        The Pie chart divides a circle into slices to illustrate numerical proportions, with each slice representing a category&apos;s contribution to the whole.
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

export default function ChartPie() {
    return (
        <Page name="Pie Chart page" gap={96}>
            <PageChrome />
            <Example label="Pie Chart">
                <Chart
                    data-figma-name="Pie Chart"
                    data-figma-component="Pie Chart"
                    ariaRoleDescription="Pie chart"
                    style={{ position: 'relative', width: 375, height: 312, overflow: 'visible' }}
                >
                    <PieChartContent />
                </Chart>
            </Example>
        </Page>
    );
}
