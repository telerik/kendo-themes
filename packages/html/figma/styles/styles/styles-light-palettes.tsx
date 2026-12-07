import { Column, Frame, PageHeader, Row } from '../../shared/layout';
import { lightPalettesData } from './light-palettes-data';

type InkCode = 'o' | 'a' | 'q' | 'd' | 'w' | 'g';
type FontFamily = 'Inter' | 'Roboto';
type UsageStyleCode = 'b' | 'l' | 'h' | 'o' | 'i' | 'f';

interface UsageItem {
    kind: 'pill' | 'instance';
    width: number;
    text: string;
    style: UsageStyleCode;
    sourceTextName?: string;
    sourceFrameName?: string;
    sourceParent?: string;
}

interface HiddenValue {
    text: string;
    left: number;
    width: number;
    height: number;
    ink: InkCode;
}

interface TextRun {
    text: string;
    font: FontFamily;
}

interface PaletteRow {
    step: string;
    fill: string;
    opacity: number;
    value: string;
    stepInk: InkCode;
    valueInk: InkCode;
    fontFamily: FontFamily;
    fontSize: 14 | 16;
    usages: readonly UsageItem[];
    hiddenValues: readonly HiddenValue[];
    valueSegments?: readonly TextRun[];
}

interface Palette {
    title: string;
    sourceName: string;
    titleHeight: number;
    titleFont: FontFamily;
    titleInk: InkCode;
    titleLineHeight: number;
    rows: readonly PaletteRow[];
}

interface InkStyle {
    color: string;
    sourceToken?: string;
    reference: string;
}

const inkStyles: Record<InkCode, InkStyle> = {
    o: { color: 'var(--kendo-color-on-app-surface)', sourceToken: 'Swatch::kendo-color/on-app-surface', reference: '#232a36' },
    a: { color: 'var(--kendo-color-app-surface)', sourceToken: 'Swatch::kendo-color/app-surface', reference: '#ffffff' },
    q: { color: 'var(--kendo-color-on-app-surface)', sourceToken: 'Swatch::kendo-color/on-app-surface', reference: '#3d3d3d' },
    d: { color: '#232a36', reference: '#232a36' },
    w: { color: '#ffffff', reference: '#ffffff' },
    g: { color: '#3d3d3d', reference: '#3d3d3d' },
};

interface UsageStyle {
    fill: string;
    border: string;
    color: string;
    sourceFillToken?: string;
    sourceBorderToken?: string;
    sourceTextToken?: string;
    referenceFill?: string;
    referenceBorder: string;
    referenceText: string;
    referenceStrokeOpacity?: number;
    borderWidth: number;
}

const usageStyles: Record<UsageStyleCode, UsageStyle> = {
    b: {
        fill: 'var(--kendo-color-base-subtle)',
        border: 'var(--kendo-color-base-emphasis)',
        color: 'var(--kendo-color-base-on-subtle)',
        sourceFillToken: 'Swatch::kendo-color-base/subtle',
        sourceBorderToken: 'Swatch::kendo-color-base/emphasis',
        sourceTextToken: 'Swatch::kendo-color-base/on-subtle',
        referenceFill: '#eceff3',
        referenceBorder: '#cfd5dd',
        referenceText: '#232a36',
        borderWidth: 0.5,
    },
    l: {
        fill: '#eceff3',
        border: '#cfd5dd',
        color: '#232a36',
        referenceFill: '#eceff3',
        referenceBorder: '#cfd5dd',
        referenceText: '#232a36',
        borderWidth: 0.5,
    },
    h: {
        fill: 'var(--kendo-color-base-subtle)',
        border: 'var(--kendo-color-base-emphasis)',
        color: 'var(--kendo-color-base-on-subtle)',
        sourceFillToken: 'Swatch::kendo-color-base/subtle',
        sourceBorderToken: 'Swatch::kendo-color-base/emphasis',
        sourceTextToken: 'Swatch::kendo-color-base/on-subtle',
        referenceFill: '#ebebeb',
        referenceBorder: '#c2c2c2',
        referenceText: '#3d3d3d',
        borderWidth: 0.5,
    },
    o: {
        fill: 'transparent',
        border: 'var(--kendo-color-base-emphasis)',
        color: 'var(--kendo-color-on-app-surface)',
        sourceBorderToken: 'Swatch::kendo-color-base/emphasis',
        sourceTextToken: 'Swatch::kendo-color/on-app-surface',
        referenceBorder: '#cfd5dd',
        referenceText: '#232a36',
        borderWidth: 0.5,
    },
    i: {
        fill: 'var(--kendo-color-base-subtle)',
        border: 'var(--kendo-color-border)',
        color: 'var(--kendo-color-base-on-subtle)',
        sourceFillToken: 'Swatch::kendo-color-base/subtle',
        sourceBorderToken: 'Swatch::kendo-color/border',
        sourceTextToken: 'Swatch::kendo-color-base/on-subtle',
        referenceFill: '#eceff3',
        referenceBorder: '#b4bdc9',
        referenceText: '#232a36',
        referenceStrokeOpacity: 0.35,
        borderWidth: 0.5,
    },
    f: {
        fill: '#eceff3',
        border: '#cfd5dd',
        color: '#232a36',
        referenceFill: '#eceff3',
        referenceBorder: '#cfd5dd',
        referenceText: '#232a36',
        borderWidth: 0.5,
    },
};

function Usage({ item }: { item: UsageItem }) {
    const paint = usageStyles[item.style];
    return (
        <Frame
            name={item.sourceFrameName || (item.kind === 'instance' ? 'Usage' : 'Token')}
            data-source-layer-name={item.sourceFrameName}
            data-source-parent={item.sourceParent}
            data-figma-instance={item.kind === 'instance' ? 'Usage' : undefined}
            data-usage-style={item.style}
            data-source-fill-token={paint.sourceFillToken}
            data-source-border-token={paint.sourceBorderToken}
            data-source-text-token={paint.sourceTextToken}
            data-reference-fill={paint.referenceFill}
            data-reference-border={paint.referenceBorder}
            data-reference-text={paint.referenceText}
            data-reference-stroke-opacity={paint.referenceStrokeOpacity}
            style={{
                boxSizing: 'border-box',
                flex: `0 0 ${item.width}px`,
                width: item.width,
                height: 20,
                borderRadius: 9999,
                border: `${paint.borderWidth}px solid ${paint.border}`,
                backgroundColor: paint.fill,
                color: paint.color,
            }}
        >
            <span
                data-usage-text=""
                data-figma-name={item.sourceTextName || item.text}
                style={{
                    display: 'block',
                    boxSizing: 'border-box',
                    padding: '0 8px',
                    width: '100%',
                    height: 20,
                    fontFamily: 'Roboto, sans-serif',
                    fontSize: 14,
                    fontWeight: 400,
                    lineHeight: '20px',
                    whiteSpace: 'nowrap',
                }}
            >
                {item.text}
            </span>
        </Frame>
    );
}

function PaletteBlock({ palette }: { palette: Palette }) {
    return (
        <Column
            name={palette.title}
            data-palette-title={palette.title}
            data-source-layer-name={palette.sourceName}
            gap={40}
            style={{ width: 1800 }}
        >
            <Frame
                name={palette.title}
                role="heading"
                aria-level={2}
                data-reference-ink={inkStyles[palette.titleInk].reference}
                data-source-token={inkStyles[palette.titleInk].sourceToken}
                style={{
                    width: 1800,
                    height: palette.titleHeight,
                    color: inkStyles[palette.titleInk].color,
                    fontFamily: `${palette.titleFont}, sans-serif`,
                    fontSize: 28,
                    fontWeight: 700,
                    lineHeight: `${palette.titleLineHeight}%`,
                    whiteSpace: 'nowrap',
                }}
            >
                {palette.title}
            </Frame>
            <Column name="Palette rows" gap={0} style={{ width: 1800 }}>
                {palette.rows.map((row, rowIndex) => {
                    const stepInk = inkStyles[row.stepInk];
                    const valueInk = inkStyles[row.valueInk];
                    const textStyle = {
                        color: stepInk.color,
                        fontFamily: `${row.fontFamily}, sans-serif`,
                        fontSize: row.fontSize,
                        fontWeight: 400,
                        lineHeight: `${row.fontSize === 14 ? 20 : 24}px`,
                        whiteSpace: 'nowrap' as const,
                    };
                    const valueTextStyle = { ...textStyle, color: valueInk.color };

                    return (
                        <Row
                            key={`${rowIndex}-${row.step}`}
                            name={`Palette step ${row.step}`}
                            data-palette-row={row.step}
                            data-reference-fill={row.fill}
                            data-fill-opacity={row.opacity}
                            gap={0}
                            align="center"
                            style={{
                                boxSizing: 'border-box',
                                width: 1800,
                                height: 40,
                                flex: '0 0 40px',
                                padding: '8px 16px',
                                backgroundColor: row.fill,
                                opacity: row.opacity,
                            }}
                        >
                            <Frame
                                name={row.step}
                                data-reference-ink={stepInk.reference}
                                data-source-token={stepInk.sourceToken}
                                style={{ width: 150, flex: '0 0 150px', ...textStyle }}
                            >
                                {row.step}
                            </Frame>
                            <Frame
                                name="Color Values"
                                style={{
                                    position: 'relative',
                                    width: 340,
                                    height: 24,
                                    marginLeft: 100,
                                    flex: '0 0 340px',
                                }}
                            >
                                <span
                                    data-figma-name={row.value}
                                    data-color-value=""
                                    data-reference-ink={valueInk.reference}
                                    data-source-token={valueInk.sourceToken}
                                    style={{ display: 'block', width: '100%', height: '100%', ...valueTextStyle }}
                                >
                                    {row.valueSegments
                                        ? row.valueSegments.map((segment, index) => (
                                            <span key={`${index}-${segment.text}`} style={{ fontFamily: segment.font }}>
                                                {segment.text}
                                            </span>
                                        ))
                                        : row.value}
                                </span>
                                {row.hiddenValues.map((hidden) => {
                                    const hiddenInk = inkStyles[hidden.ink];
                                    return (
                                        <span
                                            key={hidden.text}
                                            data-figma-name={hidden.text}
                                            data-figma-hidden=""
                                            data-fk-preserve-hidden=""
                                            data-reference-ink={hiddenInk.reference}
                                            data-source-token={hiddenInk.sourceToken}
                                            aria-hidden="true"
                                            style={{
                                                position: 'absolute',
                                                left: hidden.left,
                                                top: 0,
                                                width: hidden.width,
                                                height: hidden.height,
                                                visibility: 'hidden',
                                                color: hiddenInk.color,
                                                fontFamily: `${row.fontFamily}, sans-serif`,
                                                fontSize: row.fontSize,
                                                fontWeight: 400,
                                                lineHeight: `${hidden.height}px`,
                                                whiteSpace: 'nowrap',
                                            }}
                                        >
                                            {hidden.text}
                                        </span>
                                    );
                                })}
                            </Frame>
                            {row.usages.length > 0 && (
                                <Row name="Usage" gap={10} align="center" style={{ marginLeft: 0 }}>
                                    {row.usages.map((item, index) => (
                                        <Usage key={`${rowIndex}-${item.width}-${index}`} item={item} />
                                    ))}
                                </Row>
                            )}
                        </Row>
                    );
                })}
            </Column>
        </Column>
    );
}

export default function StylesLightPalettes() {
    return (
        <Column
            name="Default Theme Color Palettes"
            data-fk-scene="Styles Light Color Palettes"
            data-reference-fill="#ffffff"
            data-source-token="Swatch::kendo-color/app-surface"
            gap={60}
            padding={60}
            style={{
                boxSizing: 'border-box',
                width: 1920,
                backgroundColor: 'var(--kendo-color-app-surface)',
                color: 'var(--kendo-color-on-app-surface)',
                fontFamily: 'Inter, sans-serif',
            }}
        >
            <PageHeader
                name="Page Header"
                gap={100}
                style={{
                    boxSizing: 'border-box',
                    width: 1800,
                    height: 62,
                    flex: '0 0 62px',
                    padding: '18px 30px',
                    backgroundColor: 'var(--kendo-color-primary)',
                    color: 'var(--kendo-color-on-primary)',
                    fontFamily: 'Inter, sans-serif',
                }}
            >
                {[
                    { label: 'STEP', width: 136 },
                    { label: 'VALUES', width: 240 },
                    { label: 'USAGE', width: 1164 },
                ].map(({ label, width }) => (
                    <Frame
                        key={label}
                        name={label}
                        data-reference-ink="#ffffff"
                        data-source-token="Swatch::kendo-color-primary/on-primary"
                        style={{
                            boxSizing: 'border-box',
                            width,
                            flex: label === 'USAGE' ? '1 1 auto' : `0 0 ${width}px`,
                            color: 'var(--kendo-color-on-primary)',
                            fontFamily: 'Inter, sans-serif',
                            fontSize: 22,
                            fontWeight: 700,
                            lineHeight: '26.4px',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {label}
                    </Frame>
                ))}
            </PageHeader>
            {lightPalettesData.map((palette, paletteIndex) => (
                <PaletteBlock
                    key={`${palette.title}-${palette.sourceName}-${palette.rows[0].step}-${paletteIndex}`}
                    palette={palette}
                />
            ))}
        </Column>
    );
}
