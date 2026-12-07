import type { CSSProperties } from 'react';
import { Column, Frame, PageHeader, Row } from '../../shared/layout';
import { darkPaletteMappings, darkPalettes } from './dark-palettes-data';
import { meridianDarkColorVariables, type MeridianColorVariable } from './meridian-color-tokens';

type Ink = 'on' | 'app' | 'white' | 'dark';

const inkStyles: Record<Ink, {
    color: string;
    cssVariable?: string;
    figmaVariable?: string;
}> = {
    on: {
        color: 'var(--kendo-color-on-app-surface)',
        cssVariable: '--kendo-color-on-app-surface',
        figmaVariable: 'Swatch::kendo-color/on-app-surface',
    },
    app: {
        color: 'var(--kendo-color-app-surface)',
        cssVariable: '--kendo-color-app-surface',
        figmaVariable: 'Swatch::kendo-color/app-surface',
    },
    white: { color: '#ffffff' },
    dark: { color: '#232a36' },
};

const darkColorStyles: CSSProperties & Partial<Record<MeridianColorVariable, string>> = {
    ...meridianDarkColorVariables,
};
const missingDarkTokens = darkPaletteMappings
    .map(({ cssVariable }) => cssVariable)
    .filter((name) => !(name in meridianDarkColorVariables));
if (missingDarkTokens.length > 0) {
    throw new Error(`Styles dark palettes is missing declared Meridian dark color tokens: ${missingDarkTokens.join(', ')}`);
}

export default function StylesDarkPalettes() {
    return (
        <Column
            name="Default Theme - Dark Swatch Color Palettes"
            data-fk-scene="Styles Dark Color Palettes"
            data-figma-fill="--kendo-color-app-surface"
            data-source-token-mappings={JSON.stringify(darkPaletteMappings)}
            gap={60}
            padding={60}
            style={{
                ...darkColorStyles,
                boxSizing: 'border-box',
                width: 1920,
                backgroundColor: 'var(--kendo-color-app-surface)',
                color: 'var(--kendo-color-on-app-surface)',
                fontFamily: 'Inter, sans-serif',
                fontSize: 16,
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
                    fontSize: 22,
                    fontWeight: 700,
                    lineHeight: '26px',
                }}
            >
                <Frame name="STEP" data-figma-fill="--kendo-color-on-primary" style={{ width: 136, flex: '0 0 136px' }}>
                    STEP
                </Frame>
                <Frame name="VALUES" data-figma-fill="--kendo-color-on-primary" style={{ width: 240, flex: '0 0 240px' }}>
                    VALUES
                </Frame>
                <Frame name="USAGE" data-figma-fill="--kendo-color-on-primary" style={{ flex: '1 1 auto', minWidth: 0 }}>
                    USAGE
                </Frame>
            </PageHeader>
            {darkPalettes.map((palette, paletteIndex) => (
                <Column
                    key={`${palette.title}-${paletteIndex}`}
                    name={palette.title}
                    data-palette-index={paletteIndex + 1}
                    gap={40}
                    style={{ width: 1800 }}
                >
                    <Frame
                        name={palette.title}
                        role="heading"
                        aria-level={2}
                        data-figma-fill="--kendo-color-on-app-surface"
                        style={{
                            width: 1800,
                            height: 34,
                            flex: '0 0 34px',
                            color: 'var(--kendo-color-on-app-surface)',
                            fontFamily: 'Inter, sans-serif',
                            fontSize: 28,
                            fontWeight: 700,
                            lineHeight: '34px',
                            whiteSpace: 'pre',
                        }}
                    >
                        {palette.title}
                    </Frame>
                    <Column name="Steps" gap={0} style={{ width: 1800 }}>
                        {palette.rows.map((row, rowIndex) => {
                            const ink = inkStyles[row.ink];

                            return (
                                <Row
                                    key={`${rowIndex}-${row.step}`}
                                    name={row.step}
                                    data-palette-step={row.step}
                                    data-row-index={rowIndex}
                                    gap={100}
                                    align="center"
                                    style={{
                                        boxSizing: 'border-box',
                                        width: 1800,
                                        height: 40,
                                        flex: '0 0 40px',
                                        padding: '8px 16px',
                                        overflow: 'hidden',
                                        backgroundColor: row.fill,
                                    }}
                                >
                                    <Frame
                                        name={row.step}
                                        data-figma-fill={ink.cssVariable}
                                        data-figma-source-variable={ink.figmaVariable}
                                        style={{
                                            width: 150,
                                            flex: '0 0 150px',
                                            color: ink.color,
                                            fontFamily: 'Inter, sans-serif',
                                            fontSize: 16,
                                            fontWeight: 400,
                                            lineHeight: row.lineHeight,
                                            whiteSpace: 'pre',
                                        }}
                                    >
                                        {row.step}
                                    </Frame>
                                    <Frame
                                        name={'hiddenValue' in row && row.hiddenValue ? 'Color Values' : undefined}
                                        style={{
                                            position: 'relative',
                                            width: 240,
                                            height: 24,
                                            flex: '0 0 240px',
                                            color: ink.color,
                                        }}
                                    >
                                        <span
                                            data-figma-name={row.value}
                                            data-figma-fill={ink.cssVariable}
                                            data-figma-source-variable={ink.figmaVariable}
                                            style={{
                                                display: 'block',
                                                width: '100%',
                                                overflow: 'hidden',
                                                fontFamily: 'Inter, sans-serif',
                                                fontSize: 16,
                                                fontWeight: 400,
                                                lineHeight: row.lineHeight,
                                                whiteSpace: 'pre',
                                            }}
                                        >
                                            {row.value}
                                        </span>
                                        {'hiddenValue' in row && row.hiddenValue && 'hiddenBox' in row && row.hiddenBox && (
                                            <span
                                                data-figma-name={row.hiddenValue}
                                                data-figma-hidden=""
                                                data-fk-preserve-hidden=""
                                                data-figma-fill={ink.cssVariable}
                                                data-figma-source-variable={ink.figmaVariable}
                                                aria-hidden="true"
                                                style={{
                                                    position: 'absolute',
                                                    left: row.hiddenBox[0],
                                                    top: row.hiddenBox[1],
                                                    width: row.hiddenBox[2],
                                                    height: row.hiddenBox[3],
                                                    visibility: 'hidden',
                                                    pointerEvents: 'none',
                                                    color: ink.color,
                                                    fontFamily: 'Inter, sans-serif',
                                                    fontSize: 16,
                                                    fontWeight: 400,
                                                    lineHeight: '24px',
                                                    letterSpacing: 0,
                                                    textAlign: 'left',
                                                    whiteSpace: 'pre',
                                                }}
                                            >
                                                {row.hiddenValue}
                                            </span>
                                        )}
                                    </Frame>
                                    {row.usages.length > 0 && (
                                        <Row name="Usage" gap={10} align="center">
                                            {row.usages.map((usage) => {
                                                const usageIsInstance = palette.instanceUsages.some((instanceUsage) => instanceUsage === usage);
                                                return (
                                                    <Frame
                                                        key={usage}
                                                        name={usageIsInstance ? 'Usage' : 'Token'}
                                                        data-figma-instance={usageIsInstance ? 'Usage' : undefined}
                                                        data-figma-fill="--kendo-color-base-subtle"
                                                        data-figma-stroke={
                                                            usageIsInstance ? '--kendo-color-border' : '--kendo-color-base-emphasis'
                                                        }
                                                        data-figma-text-fill="--kendo-color-base-on-subtle"
                                                        style={{
                                                            boxSizing: 'border-box',
                                                            display: 'inline-flex',
                                                            flex: '0 0 auto',
                                                            alignItems: 'center',
                                                            height: 20,
                                                            padding: '0 7.5px',
                                                            border: `0.5px solid var(--kendo-color-${usageIsInstance ? 'border' : 'base-emphasis'})`,
                                                            borderRadius: 9999,
                                                            backgroundColor: 'var(--kendo-color-base-subtle)',
                                                            color: 'var(--kendo-color-base-on-subtle)',
                                                            fontFamily: 'Roboto, sans-serif',
                                                            fontSize: 14,
                                                            fontWeight: 400,
                                                            lineHeight: '20px',
                                                            whiteSpace: 'nowrap',
                                                        }}
                                                    >
                                                        {usage}
                                                    </Frame>
                                                );
                                            })}
                                        </Row>
                                    )}
                                </Row>
                            );
                        })}
                    </Column>
                </Column>
            ))}
        </Column>
    );
}
