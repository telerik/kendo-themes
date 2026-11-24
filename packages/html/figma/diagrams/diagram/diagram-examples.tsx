import { Diagram } from '../../../src/diagram';

export type DiagramVariantData = {
    type: 'Tree Down' | 'Tree Up' | 'Tipover Tree';
    nodes: { x: number; y: number; width?: number }[];
    connectors: { group?: string; segments: string[] }[];
};

export const diagramVariants: DiagramVariantData[] = [
    {
        type: 'Tree Down',
        nodes: [
            { x: 147, y: 0 },
            { x: 51, y: 84 },
            { x: 246, y: 84 },
            { x: 0, y: 168 },
            { x: 98, y: 168 },
            { x: 196, y: 168 },
            { x: 294, y: 168 },
        ],
        connectors: [
            { segments: [ 'M175 56 V112' ] },
            { segments: [ 'M107 112 H246' ] },
            { segments: [ 'M79 140 V154' ] },
            { segments: [ 'M28 154 H126' ] },
            { segments: [ 'M28 154 V168' ] },
            { segments: [ 'M126 154 V168' ] },
            { segments: [ 'M274 140 V154' ] },
            { segments: [ 'M224 154 H322' ] },
            { segments: [ 'M224 154 V168' ] },
            { segments: [ 'M322 154 V168' ] },
        ],
    },
    {
        type: 'Tree Up',
        nodes: [
            { x: 0, y: 0 },
            { x: 98, y: 0 },
            { x: 196, y: 0 },
            { x: 294, y: 0 },
            { x: 47, y: 83 },
            { x: 244, y: 84 },
            { x: 147, y: 168 },
        ],
        connectors: [
            { segments: [ 'M28 56 V69' ] },
            { segments: [ 'M28 69 H126' ] },
            { segments: [ 'M126 56 V69' ] },
            { segments: [ 'M75 69 V83' ] },
            { segments: [ 'M224 56 V69' ] },
            { segments: [ 'M224 69 H322' ] },
            { segments: [ 'M322 56 V69' ] },
            { segments: [ 'M272 70 V84' ] },
            { segments: [ 'M103 112 H244' ] },
            { segments: [ 'M175 112 V168' ] },
        ],
    },
    {
        type: 'Tipover Tree',
        nodes: [
            { x: 144.231, y: 0, width: 53.846 },
            { x: 0, y: 84, width: 53.846 },
            { x: 134.615, y: 84, width: 53.846 },
            { x: 269.231, y: 84, width: 53.846 },
            { x: 26.923, y: 168, width: 53.846 },
            { x: 161.538, y: 168, width: 53.846 },
            { x: 296.154, y: 168, width: 53.846 },
        ],
        connectors: [
            { segments: [ 'M144.231 28 H83.654' ] },
            { segments: [ 'M83.654 28 V112' ] },
            { segments: [ 'M83.654 112 H26.923' ] },
            { segments: [ 'M198.077 28 H258.654' ] },
            { segments: [ 'M258.654 28 V112' ] },
            { segments: [ 'M258.654 112 H296.154' ] },
            {
                group: 'Union',
                segments: [ 'M171.154 56 V70.5', 'M171.154 70.5 H161.538', 'M161.538 70.5 V84' ],
            },
            {
                group: 'Union',
                segments: [ 'M26.923 140 V154', 'M26.923 154 H53.846', 'M53.846 154 V168' ],
            },
            {
                group: 'Union',
                segments: [ 'M161.538 140 V154', 'M161.538 154 H188.461', 'M188.461 154 V168' ],
            },
            {
                group: 'Union',
                segments: [ 'M296.154 140 V154', 'M296.154 154 H323.077', 'M323.077 154 V168' ],
            },
        ],
    },
];

const connector = (path: string, key: string) => (
    <path
        key={key}
        data-figma-name="Path"
        data-figma-instance="Path"
        d={path}
        fill="none"
        stroke="var(--kendo-color-on-app-surface)"
        strokeWidth="1"
        strokeLinecap="butt"
        strokeLinejoin="miter"
    />
);

export function DiagramExample({ type, nodes, connectors }: DiagramVariantData) {
    return (
        <Diagram
            data-figma-component="Diagram"
            data-figma-variant={`Type=${type}`}
            data-figma-name={`Type=${type}`}
            aria-label={`Diagram, ${type}`}
            style={{ position: 'relative', width: 350, height: 224, overflow: 'visible' }}
        >
            <div
                data-figma-name="Diagram Slot"
                style={{ position: 'absolute', inset: 0, overflow: 'visible' }}
            >
                <svg
                    viewBox="0 0 350 224"
                    aria-hidden="true"
                    style={{
                        position: 'absolute',
                        inset: 0,
                        display: 'block',
                        width: '100%',
                        height: '100%',
                        overflow: 'visible',
                    }}
                >
                    {connectors.map((item, index) => {
                        const paths = item.segments.map((path, pathIndex) =>
                            connector(path, `${index}-${pathIndex}`)
                        );
                        return item.group
                            ? <g key={`${item.group}-${index}`} data-figma-name={item.group}>{paths}</g>
                            : paths;
                    })}
                </svg>
                {nodes.map(({ x, y, width = 56 }, index) => (
                    <div
                        key={`node-${index}`}
                        data-figma-name="ViewBox"
                        data-figma-instance="ViewBox"
                        data-figma-instance-variant="State=Normal"
                        style={{
                            position: 'absolute',
                            display: 'block',
                            boxSizing: 'border-box',
                            overflow: 'visible',
                            left: x,
                            top: y,
                            width,
                            height: 56,
                        }}
                    >
                        <svg
                            width={width}
                            height="56"
                            viewBox={`0 0 ${width} 56`}
                            aria-hidden="true"
                            style={{ position: 'absolute', left: 0, top: 0, display: 'block', overflow: 'visible' }}
                        >
                            <rect
                                data-figma-name="ViewBox"
                                x="0.5"
                                y="0.5"
                                width={width - 1}
                                height="55"
                                fill="var(--kendo-color-secondary)"
                                stroke="var(--kendo-color-subtle)"
                                strokeWidth="1"
                            />
                        </svg>
                    </div>
                ))}
            </div>
        </Diagram>
    );
}

export function ViewBoxExample({ state }: { state: 'Normal' | 'Hover' }) {
    const hoverHandles = [
        [ 28, 55.5 ],
        [ 28, 28 ],
        [ 28, 0.5 ],
        [ 0.5, 28 ],
        [ 55.5, 28 ],
    ];

    return (
        <div
            data-figma-component="ViewBox"
            data-figma-variant={`State=${state}`}
            data-figma-name={`State=${state}`}
            aria-hidden="true"
            style={{ position: 'relative', width: 56, height: 56, overflow: 'visible' }}
        >
            <svg
                data-figma-name="ViewBox"
                width="56"
                height="56"
                viewBox="0 0 56 56"
                aria-hidden="true"
                style={{ display: 'block', overflow: 'visible' }}
            >
                <rect
                    data-figma-name="ViewBox"
                    x="0.5"
                    y="0.5"
                    width="55"
                    height="55"
                    fill="var(--kendo-color-secondary)"
                    stroke="var(--kendo-color-subtle)"
                    strokeWidth="1"
                />
            </svg>
            {state === 'Hover' && hoverHandles.map(([ centerX, centerY ], index) => (
                <div
                    key={`handle-${index}`}
                    data-figma-name="Circle"
                    style={{
                        position: 'absolute',
                        display: 'block',
                        width: 7,
                        height: 7,
                        left: centerX - 3.5,
                        top: centerY - 3.5,
                        overflow: 'visible',
                    }}
                >
                    <svg
                        data-figma-name="Ellipse"
                        width="7"
                        height="7"
                        viewBox="0 0 7 7"
                        aria-hidden="true"
                        style={{ position: 'absolute', left: 0, top: 0, display: 'block', overflow: 'visible' }}
                    >
                        <circle
                            cx="3.5"
                            cy="3.5"
                            r="3"
                            fill="var(--kendo-color-on-app-surface)"
                            stroke="var(--kendo-color-surface-alt)"
                            strokeWidth="1"
                        />
                    </svg>
                </div>
            ))}
        </div>
    );
}
