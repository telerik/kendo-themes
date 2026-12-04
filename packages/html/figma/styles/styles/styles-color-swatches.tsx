import type { CSSProperties } from 'react';
import { Column, Frame, LayoutGrid, PageHeader, Row } from '../../shared/layout';
import { meridianDarkColorVariables, meridianLightColorVariables, type MeridianColorVariable } from './meridian-color-tokens';
import { swatchData, type Paint, type ResolvedPaint, type SwatchCell, type SwatchGroup } from './swatches-data';

type Mode = 'light' | 'dark';

const boundColorIdentities: Readonly<Record<string, string>> = {
    'Swatch::kendo-color-base/base': '--kendo-color-base',
    'Swatch::kendo-color-base/on-base': '--kendo-color-on-base',
    'Swatch::kendo-color-primary/primary': '--kendo-color-primary',
    'Swatch::kendo-color-primary/on-primary': '--kendo-color-on-primary',
    'Swatch::kendo-color-secondary/secondary': '--kendo-color-secondary',
    'Swatch::kendo-color-secondary/on-secondary': '--kendo-color-on-secondary',
    'Swatch::kendo-color-tertiary/tertiary': '--kendo-color-tertiary',
    'Swatch::kendo-color-tertiary/on-tertiary': '--kendo-color-on-tertiary',
    'Swatch::kendo-color-success/success': '--kendo-color-success',
    'Swatch::kendo-color-success/on-success': '--kendo-color-on-success',
    'Swatch::kendo-color-info/info': '--kendo-color-info',
    'Swatch::kendo-color-info/on-info': '--kendo-color-on-info',
    'Swatch::kendo-color-warning/warning': '--kendo-color-warning',
    'Swatch::kendo-color-warning/on-warning': '--kendo-color-on-warning',
    'Swatch::kendo-color-error/error': '--kendo-color-error',
    'Swatch::kendo-color-error/on-error': '--kendo-color-on-error',
    'Swatch::kendo-color-inverse/inverse': '--kendo-color-inverse',
    'Swatch::kendo-color-inverse/on-inverse': '--kendo-color-on-inverse',
    'Swatch::kendo-color-series-a/series-a': '--kendo-color-series-a',
    'Swatch::kendo-color-series-b/series-b': '--kendo-color-series-b',
    'Swatch::kendo-color-series-c/series-c': '--kendo-color-series-c',
    'Swatch::kendo-color-series-d/series-d': '--kendo-color-series-d',
    'Swatch::kendo-color-series-e/series-e': '--kendo-color-series-e',
    'Swatch::kendo-color-series-f/series-f': '--kendo-color-series-f',
};

const lightColorTokens = new Set<string>(meridianLightColorVariables);
const darkColorTokens = new Set<string>(Object.keys(meridianDarkColorVariables));
const darkColorStyles: CSSProperties & Partial<Record<MeridianColorVariable, string>> = {
    ...meridianDarkColorVariables,
};

function sourceTokenForBinding(binding: string, mode: Mode) {
    const name = boundColorIdentities[binding] || `--${binding.replace(/^Swatch::/, '').replace(/\//g, '-')}`;
    return (mode === 'light' ? lightColorTokens : darkColorTokens).has(name) ? name : undefined;
}

function colorWithOpacity(color: string | null, opacity: number) {
    if (!color) {
        return 'transparent';
    }

    return opacity === 1 ? color : `color-mix(in srgb, ${color} ${opacity * 100}%, transparent)`;
}

function resolvePaint(
    paint: Paint,
    mode: Mode,
    documentationToken?: string,
    allowDocumentationToken = false,
): ResolvedPaint {
    if (!paint.visible) {
        return {
            color: 'transparent',
            provenance: 'unpainted',
            binding: paint.binding,
            variableId: paint.variableId,
            sourceToken: null,
            referenceColor: paint.color,
        };
    }

    if (paint.binding) {
        const sourceToken = sourceTokenForBinding(paint.binding, mode);
        return {
            color: colorWithOpacity(sourceToken ? `var(${sourceToken})` : paint.color, paint.opacity),
            provenance: sourceToken ? 'figma-binding' : 'figma-binding-reference',
            binding: paint.binding,
            variableId: paint.variableId,
            sourceToken: sourceToken || null,
            referenceColor: paint.color,
        };
    }

    if (allowDocumentationToken && documentationToken && (mode === 'light' ? lightColorTokens : darkColorTokens).has(documentationToken)) {
        return {
            color: colorWithOpacity(`var(${documentationToken})`, paint.opacity),
            provenance: 'documentation-token',
            binding: null,
            variableId: null,
            sourceToken: documentationToken,
            referenceColor: paint.color,
        };
    }

    return {
        color: colorWithOpacity(paint.color, paint.opacity),
        provenance: 'reference-literal',
        binding: null,
        variableId: null,
        sourceToken: null,
        referenceColor: paint.color,
    };
}

function documentationToken(label: string) {
    return /^--kendo-[^\s]+/.exec(label)?.[0];
}

function paintMetadata(paints: readonly ResolvedPaint[]) {
    return JSON.stringify(paints.map((paint) => ({
        provenance: paint.provenance,
        binding: paint.binding,
        variableId: paint.variableId,
        sourceToken: paint.sourceToken,
        referenceColor: paint.referenceColor,
    })));
}

function paintLayers(paints: readonly Paint[], mode: Mode, docToken?: string, allowDocumentationToken = false) {
    return paints.map((paint) => resolvePaint(paint, mode, docToken, allowDocumentationToken));
}

function cellStyle(cell: SwatchCell, mode: Mode) {
    const docToken = documentationToken(cell.label);
    const fillPaints = paintLayers(cell.fills, mode, docToken, cell.fills.length === 1);
    const textPaints = paintLayers(cell.textFills, mode);
    const visibleFills = fillPaints.filter((paint) => paint.provenance !== 'unpainted');
    const stroke = cell.strokes.find((paint) => paint.visible);
    const resolvedStroke = stroke ? resolvePaint(stroke, mode) : undefined;
    const [top, right, bottom, left] = cell.strokeWidths;
    const backgroundStyle: CSSProperties = visibleFills.length > 1
        ? {
            backgroundColor: 'transparent',
            backgroundImage: visibleFills.map(({ color }) => `linear-gradient(${color}, ${color})`).join(', '),
        }
        : { backgroundColor: visibleFills[0]?.color || 'transparent' };
    const borderStyle: CSSProperties = resolvedStroke ? {
        borderTop: top > 0 ? `${top}px solid ${resolvedStroke.color}` : 'none',
        borderRight: right > 0 ? `${right}px solid ${resolvedStroke.color}` : 'none',
        borderBottom: bottom > 0 ? `${bottom}px solid ${resolvedStroke.color}` : 'none',
        borderLeft: left > 0 ? `${left}px solid ${resolvedStroke.color}` : 'none',
    } : {};

    return {
        fillPaints,
        textPaints,
        style: {
            boxSizing: 'border-box',
            display: 'flex',
            flex: `0 0 ${cell.width}px`,
            alignItems: 'center',
            justifyContent: 'flex-start',
            width: cell.width,
            height: cell.height,
            padding: `${cell.padding[0]}px ${cell.padding[1]}px ${cell.padding[2]}px ${cell.padding[3]}px`,
            ...backgroundStyle,
            ...borderStyle,
        } satisfies CSSProperties,
    };
}

function Swatch({ cell, mode }: { cell: SwatchCell; mode: Mode }) {
    const { fillPaints, textPaints, style } = cellStyle(cell, mode);
    const labelToken = documentationToken(cell.label);
    const textPaint = textPaints.find((paint) => paint.provenance !== 'unpainted');

    return (
        <Frame
            name={cell.label}
            data-swatch-cell=""
            data-figma-id={cell.id}
            data-text-node-id={cell.textId}
            data-documentation-token={labelToken}
            data-documentation-source-token={
                labelToken && (mode === 'light' ? lightColorTokens : darkColorTokens).has(labelToken) ? labelToken : undefined
            }
            data-fill-provenance={paintMetadata(fillPaints)}
            data-text-provenance={paintMetadata(textPaints)}
            data-reference-fill={fillPaints.map((paint) => paint.referenceColor).filter(Boolean).join(', ')}
            style={style}
        >
            <span
                style={{
                    display: 'block',
                    width: '100%',
                    color: textPaint?.color,
                    fontSize: 16,
                    fontWeight: 400,
                    lineHeight: '24px',
                    whiteSpace: 'pre-wrap',
                    overflowWrap: 'anywhere',
                }}
            >
                {cell.label}
            </span>
        </Frame>
    );
}

function Group({ group, mode }: { group: SwatchGroup; mode: Mode }) {
    const titlePaints = paintLayers(group.titleFills, mode);
    const titlePaint = titlePaints.find((paint) => paint.provenance !== 'unpainted');

    return (
        <Column
            name={group.title}
            data-swatch-group={group.title}
            data-figma-id={group.id}
            data-swatch-mode={mode}
            gap={40}
            style={{ width: 840 }}
        >
            <Frame
                name={group.title}
                data-figma-id={group.titleId}
                style={{
                    width: 840,
                    height: 34,
                    flex: '0 0 34px',
                    color: titlePaint?.color,
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 28,
                    fontWeight: 700,
                    lineHeight: '34px',
                    whiteSpace: 'nowrap',
                }}
            >
                {group.title}
            </Frame>
            <Frame
                name="Swatches"
                data-figma-id={group.tableId}
                data-swatch-layout={group.layout}
                style={{ width: 840 }}
            >
                {group.layout === 'columns' ? (
                    <LayoutGrid name="Columns" columns={3} gap={0} align="start">
                        {group.columns?.map((column, index) => (
                            <Column key={`${group.id}-column-${index}`} name={`Column ${index + 1}`} data-swatch-column={index} gap={0}>
                                {column.cells.map((cell) => (
                                    <Swatch key={cell.id} cell={cell} mode={mode} />
                                ))}
                            </Column>
                        ))}
                    </LayoutGrid>
                ) : (
                    <Column name="Rows" gap={0}>
                        {group.rows?.map((row, index) => (
                            <Row key={`${group.id}-row-${index}`} name={`Row ${index + 1}`} data-swatch-row={index} gap={0}>
                                {row.cells.map((cell) => (
                                    <Swatch key={cell.id} cell={cell} mode={mode} />
                                ))}
                            </Row>
                        ))}
                    </Column>
                )}
            </Frame>
        </Column>
    );
}

function ModeGroups({ mode }: { mode: Mode }) {
    const groups = mode === 'light' ? swatchData.light.groups : swatchData.dark.groups;

    return (
        <Column name={mode === 'light' ? 'Main' : 'Dark Main'} data-swatch-mode={mode} gap={300} style={{ width: 840 }}>
            {groups.map((group) => (
                <Group key={group.id} group={group} mode={mode} />
            ))}
        </Column>
    );
}

export default function StylesColorSwatches() {
    const rootPaint = resolvePaint(swatchData.rootFills[0], 'light');
    const darkPaint = resolvePaint(swatchData.darkBackground.fills[0], 'dark');
    const headerPaint = resolvePaint(swatchData.header.fills[0], 'light');

    return (
        <Column
            name="Color Swatches"
            data-fk-scene="Styles Color Swatches"
            data-figma-name="Color Swatches"
            gap={60}
            padding={60}
            style={{
                boxSizing: 'border-box',
                width: 1920,
                padding: '60px 0 60px 60px',
                backgroundColor: rootPaint.color,
                backgroundImage: `linear-gradient(90deg, ${rootPaint.color} 0 50%, ${darkPaint.referenceColor} 50% 100%)`,
            }}
        >
            <PageHeader
                name="Page Header"
                data-header-paint-provenance={paintMetadata([headerPaint])}
                gap={100}
                style={{
                    boxSizing: 'border-box',
                    width: 1800,
                    height: 62,
                    flex: '0 0 62px',
                    padding: '18px 30px',
                    backgroundColor: headerPaint.color,
                    color: 'var(--kendo-color-on-primary)',
                    fontFamily: 'Inter, sans-serif',
                    fontSize: 22,
                    fontWeight: 700,
                    lineHeight: '26.4px',
                }}
            >
                {swatchData.header.labels.map((label) => {
                    const textPaints = paintLayers(label.fills, 'light');
                    return (
                        <Frame
                            key={label.id}
                            name={label.text}
                            data-figma-id={label.id}
                            data-text-provenance={paintMetadata(textPaints)}
                            style={{
                                boxSizing: 'border-box',
                                width: label.text === 'MAIN' ? 830 : 810,
                                flex: `0 0 ${label.text === 'MAIN' ? 830 : 810}px`,
                                height: 26,
                                color: textPaints[0]?.color,
                                fontFamily: 'Inter, sans-serif',
                                fontSize: 22,
                                fontWeight: 700,
                                lineHeight: '26.4px',
                                whiteSpace: 'nowrap',
                            }}
                        >
                            {label.text}
                        </Frame>
                    );
                })}
            </PageHeader>
            <Row name="Light and dark swatch columns" gap={60} align="start" style={{ width: 1860 }}>
                <ModeGroups mode="light" />
                <Frame
                    name="Dark swatch background"
                    data-dark-background-provenance={paintMetadata([darkPaint])}
                    style={{
                        ...darkColorStyles,
                        boxSizing: 'border-box',
                        width: 960,
                        flex: '0 0 960px',
                        padding: '0 60px',
                        backgroundColor: darkPaint.color,
                    }}
                >
                    <ModeGroups mode="dark" />
                </Frame>
            </Row>
        </Column>
    );
}
