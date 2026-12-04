import type { CSSProperties } from 'react';

export type ShapeType = 'Terminator' | 'Process' | 'Document' | 'Decision';

export const shapeTypes: readonly ShapeType[] = [
    'Terminator',
    'Process',
    'Document',
    'Decision',
];

const shapeDefinitions: Record<ShapeType, {
    width: number;
    height: number;
    frameName: string;
    textName: string;
    text: string;
    fill: string;
    stroke: string;
}> = {
    Terminator: {
        width: 190,
        height: 70,
        frameName: 'Frame 1',
        textName: 'Placeholder text',
        text: 'Placeholder text',
        fill: '#cfe2ff',
        stroke: '#9ec5fe',
    },
    Process: {
        width: 105,
        height: 70,
        frameName: 'Frame 2',
        textName: 'Placeholder \u2028text',
        text: 'Placeholder \u2028text',
        fill: '#e2d9f3',
        stroke: '#c5b3e6',
    },
    Document: {
        width: 105,
        height: 70,
        frameName: 'Frame 3',
        textName: 'Placeholder text',
        text: 'Placeholder\ntext',
        fill: 'none',
        stroke: '#a3cfbb',
    },
    Decision: {
        width: 105,
        height: 70,
        frameName: 'Frame 4',
        textName: 'Placeholder text',
        text: 'Placeholder\ntext',
        fill: 'none',
        stroke: '#ffe69c',
    },
};

function ShapeArtwork({ type, label }: { type: ShapeType; label: string }) {
    const definition = shapeDefinitions[type];
    const textStyle: CSSProperties = {
        color: 'var(--kendo-color-on-app-surface)',
        fontFamily: 'Inter, sans-serif',
        fontSize: 16,
        fontWeight: 700,
        lineHeight: '16px',
        textAlign: 'center',
        whiteSpace: 'pre-line',
    };

    return (
        <div
            data-figma-name={definition.frameName}
            style={{
                position: 'relative',
                width: definition.width,
                height: definition.height,
                flex: 'none',
            }}
        >
            <svg
                aria-hidden="true"
                data-figma-name="Vector"
                viewBox={`0 0 ${definition.width} ${definition.height}`}
                width={definition.width}
                height={definition.height}
                style={{ position: 'absolute', inset: 0, display: 'block', overflow: 'visible' }}
            >
                {type === 'Terminator' && (
                    <rect
                        x="0.7"
                        y="0.7"
                        width="188.6"
                        height="68.6"
                        rx="34.3"
                        fill={definition.fill}
                        stroke={definition.stroke}
                        strokeWidth="1.4"
                    />
                )}
                {type === 'Process' && (
                    <rect
                        x="0.7"
                        y="0.7"
                        width="103.6"
                        height="68.6"
                        rx="5"
                        fill={definition.fill}
                        stroke={definition.stroke}
                        strokeWidth="1.4"
                    />
                )}
                {type === 'Document' && (
                    <path
                        d="M.7 .7H104.3V69.3C81.5 69.3 68.5 57.6 52.5 57.6S23.5 69.3 .7 69.3Z"
                        fill={definition.fill}
                        stroke={definition.stroke}
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                    />
                )}
                {type === 'Decision' && (
                    <path
                        d="M52.5 .7 101.8 31.7Q105 35 101.8 38.3L56.3 68.2Q52.5 70.7 48.7 68.2L3.2 38.3Q0 35 3.2 31.7L48.7 1.8Q52.5-.7 56.3 1.8Z"
                        fill={definition.fill}
                        stroke={definition.stroke}
                        strokeWidth="1.4"
                        strokeLinejoin="round"
                    />
                )}
            </svg>
            <div
                data-figma-name={definition.textName}
                style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'visible',
                }}
            >
                <span style={textStyle}>{label}</span>
            </div>
        </div>
    );
}

export function ShapeVariant({ type }: { type: ShapeType }) {
    const variant = `Type=${type}`;

    return (
        <div
            data-figma-component="Shapes"
            data-figma-variant={variant}
            data-figma-name={variant}
        >
            <ShapeArtwork type={type} label={shapeDefinitions[type].text} />
        </div>
    );
}

export function ShapeInstance({
    type,
    left,
    top,
    label,
}: {
    type: ShapeType;
    left: number;
    top: number;
    label: string;
}) {
    const definition = shapeDefinitions[type];

    return (
        <div
            data-figma-instance="Shapes"
            data-figma-instance-variant={`Type=${type}`}
            data-figma-name="Shapes"
            style={{
                position: 'absolute',
                left,
                top,
                width: definition.width,
                height: definition.height,
                overflow: 'visible',
            }}
        >
            <ShapeArtwork type={type} label={label} />
        </div>
    );
}

export type ConnectorType =
    | 'Arrow-Down'
    | 'Arrow-Left'
    | 'Arrow-Right'
    | 'Arrow-Up'
    | 'Arrow-Down-Left'
    | 'Arrow-Down-Right'
    | 'Arrow-Up-Left'
    | 'Arrow-Up-Right'
    | 'Arrow-Frame-Open-Bottom-Left'
    | 'Arrow-Frame-Open-Bottom-Right'
    | 'Arrow-Frame-Open-Top-Left'
    | 'Arrow-Frame-Open-Top-Right';

export const connectorTypes: readonly ConnectorType[] = [
    'Arrow-Down',
    'Arrow-Up',
    'Arrow-Right',
    'Arrow-Left',
    'Arrow-Up-Right',
    'Arrow-Down-Right',
    'Arrow-Up-Left',
    'Arrow-Down-Left',
    'Arrow-Frame-Open-Top-Right',
    'Arrow-Frame-Open-Top-Left',
    'Arrow-Frame-Open-Bottom-Right',
    'Arrow-Frame-Open-Bottom-Left',
];

const connectorDefinitions: Record<ConnectorType, {
    width: number;
    height: number;
    vectorName: string;
    path: string;
    graphOffset?: { left?: number; top?: number };
}> = {
    'Arrow-Down': {
        width: 42,
        height: 42,
        vectorName: 'arrow-down',
        path: 'M.7 .7V41.3M-4.1 36.1.7 41.3l4.8-5.2',
    },
    'Arrow-Up': {
        width: 42,
        height: 42,
        vectorName: 'arrow-up',
        path: 'M.7 41.3V.7M-4.1 5.9.7.7l4.8 5.2',
        graphOffset: { top: -42 },
    },
    'Arrow-Right': {
        width: 42,
        height: 42,
        vectorName: 'arrow-right',
        path: 'M.7 .7H41.3M36.1-4.1l5.2 4.8-5.2 4.8',
    },
    'Arrow-Left': {
        width: 42,
        height: 42,
        vectorName: 'arrow-left',
        path: 'M41.3 .7H.7M5.9-4.1.7.7l5.2 4.8',
        graphOffset: { left: -42 },
    },
    'Arrow-Up-Right': {
        width: 98,
        height: 80,
        vectorName: 'vector',
        path: 'M.7 79.3V4.7Q.7.7 4.7.7H97.3M89.5-4.5l7.8 5.2-7.8 5.2',
    },
    'Arrow-Down-Right': {
        width: 98,
        height: 80,
        vectorName: 'vector',
        path: 'M.7 .7V75.3Q.7 79.3 4.7 79.3H97.3M89.5 74.1l7.8 5.2-7.8 5.2',
    },
    'Arrow-Up-Left': {
        width: 98,
        height: 80,
        vectorName: 'vector',
        path: 'M97.3 79.3V4.7Q97.3.7 93.3.7H.7M8.5-4.5.7.7l7.8 5.2',
    },
    'Arrow-Down-Left': {
        width: 98,
        height: 80,
        vectorName: 'vector',
        path: 'M97.3 .7V75.3Q97.3 79.3 93.3 79.3H.7M8.5 74.1.7 79.3l7.8 5.2',
    },
    'Arrow-Frame-Open-Top-Right': {
        width: 45,
        height: 236,
        vectorName: 'arrow-curved-right',
        path: 'M44.3 235.3H4Q.7 235.3.7 232V4Q.7.7 4 .7H44.3M36.5-4.5l7.8 5.2-7.8 5.2',
    },
    'Arrow-Frame-Open-Top-Left': {
        width: 45,
        height: 236,
        vectorName: 'vector',
        path: 'M.7 235.3H41Q44.3 235.3 44.3 232V4Q44.3.7 41 .7H.7M8.5-4.5.7.7l7.8 5.2',
    },
    'Arrow-Frame-Open-Bottom-Right': {
        width: 45,
        height: 236,
        vectorName: 'vector',
        path: 'M44.3 .7H4Q.7 .7.7 4V232Q.7 235.3 4 235.3H44.3M36.5 230.1l7.8 5.2-7.8 5.2',
    },
    'Arrow-Frame-Open-Bottom-Left': {
        width: 45,
        height: 236,
        vectorName: 'vector',
        path: 'M.7 .7H41Q44.3 .7 44.3 4V232Q44.3 235.3 41 235.3H.7M8.5 230.1.7 235.3l7.8 5.2',
    },
};

function ConnectorArtwork({ type, graph = false }: { type: ConnectorType; graph?: boolean }) {
    const definition = connectorDefinitions[type];
    const offset = graph ? definition.graphOffset : undefined;

    return (
        <svg
            aria-hidden="true"
            data-figma-name={definition.vectorName}
            viewBox={`0 0 ${definition.width} ${definition.height}`}
            width={definition.width}
            height={definition.height}
            style={{
                position: 'absolute',
                left: offset?.left ?? 0,
                top: offset?.top ?? 0,
                display: 'block',
                overflow: 'visible',
                pointerEvents: 'none',
            }}
        >
            <path
                d={definition.path}
                fill="none"
                stroke="var(--kendo-color-on-app-surface)"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
}

export function ConnectorVariant({ type }: { type: ConnectorType }) {
    const variant = `Type=${type}`;
    const { width, height } = connectorDefinitions[type];

    return (
        <div
            data-figma-component="Connectors"
            data-figma-variant={variant}
            data-figma-name={variant}
            style={{ position: 'relative', width, height, flex: 'none', overflow: 'visible' }}
        >
            <ConnectorArtwork type={type} />
        </div>
    );
}

export function ConnectorInstance({
    type,
    left,
    top,
}: {
    type: ConnectorType;
    left: number;
    top: number;
}) {
    const { width, height } = connectorDefinitions[type];

    return (
        <div
            data-figma-instance="Connectors"
            data-figma-instance-variant={`Type=${type}`}
            data-figma-name="Connectors"
            style={{
                position: 'absolute',
                left,
                top,
                width,
                height,
                overflow: 'visible',
            }}
        >
            <ConnectorArtwork type={type} graph />
        </div>
    );
}
