import { Column, Frame, PageHeader, Row } from '../../shared/layout';
import { elevations, meridianDarkElevationShadows } from './elevation-data';

function Values({ values, name }: { values: readonly string[]; name: string }) {
    return (
        <Column name="Values" gap={8}>
            <Frame
                name={name}
                style={{
                    color: 'var(--kendo-color-on-app-surface)',
                    fontSize: 16,
                    fontWeight: 700,
                    lineHeight: '24px',
                    whiteSpace: 'nowrap',
                }}
            >
                {name}
            </Frame>
            <Frame
                name={values.join(' ')}
                style={{
                    color: 'var(--kendo-color-subtle)',
                    fontSize: 16,
                    fontWeight: 400,
                    lineHeight: '24px',
                    whiteSpace: 'pre',
                }}
            >
                {values.join('\n')}
            </Frame>
        </Column>
    );
}

export default function StylesElevation() {
    return (
        <Column
            name="Elevation System"
            data-fk-scene="Styles Elevation System"
            data-figma-name="Elevation System"
            gap={60}
            style={{
                boxSizing: 'border-box',
                width: 1920,
                padding: '60px 0 60px 60px',
                borderRadius: 48,
                backgroundColor: 'var(--kendo-color-app-surface)',
                backgroundImage: 'linear-gradient(90deg, var(--kendo-color-app-surface) 0 71.4583%, #060813 71.4583% 100%)',
                backgroundSize: '100% 954px',
                backgroundRepeat: 'no-repeat',
                color: 'var(--kendo-color-on-app-surface)',
                fontFamily: 'var(--kendo-font-family, Inter, sans-serif)',
                fontSize: 16,
                lineHeight: '24px',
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
                    borderRadius: 24,
                    backgroundColor: 'var(--kendo-color-primary)',
                    color: 'var(--kendo-color-on-primary)',
                }}
            >
                {[
                    { label: 'PREVIEW', width: 102 },
                    { label: 'PROPERTIES', width: 450 },
                    { label: 'USAGE', width: 471 },
                    { label: 'DARK ELEVATION', width: 417 },
                ].map(({ label, width }) => (
                    <Frame
                        key={label}
                        name={label}
                        style={{
                            boxSizing: 'border-box',
                            width,
                            flex: `0 0 ${width}px`,
                            color: 'inherit',
                            fontSize: 22,
                            fontWeight: 700,
                            lineHeight: '26px',
                            whiteSpace: 'nowrap',
                        }}
                    >
                        {label}
                    </Frame>
                ))}
            </PageHeader>
            {elevations.map((elevation) => {
                const propertyName = `--kendo-elevation-${elevation.level}`;
                const darkShadow = meridianDarkElevationShadows[elevation.level];

                return (
                    <Row
                        key={elevation.level}
                        name={`Elevation ${elevation.level}`}
                        data-elevation-level={elevation.level}
                        gap={0}
                        align="center"
                        style={{
                            boxSizing: 'border-box',
                            width: 1860,
                            height: elevation.height,
                            flex: `0 0 ${elevation.height}px`,
                            paddingLeft: 30,
                        }}
                    >
                        <Frame
                            name="Preview"
                            data-source-elevation={propertyName}
                            style={{
                                boxSizing: 'border-box',
                                display: 'flex',
                                flex: '0 0 80px',
                                alignItems: 'center',
                                justifyContent: 'center',
                                width: 80,
                                height: 80,
                                borderRadius: 16,
                                backgroundColor: 'var(--kendo-color-app-surface)',
                                boxShadow: `var(${propertyName})`,
                            }}
                        >
                            <span
                                data-figma-name={`elevation ${elevation.level}`}
                                style={{
                                    color: 'var(--kendo-color-subtle)',
                                    fontSize: 14,
                                    fontWeight: 400,
                                    lineHeight: '20px',
                                    whiteSpace: 'nowrap',
                                    transform: 'translateY(1px)',
                                }}
                            >
                                elevation {elevation.level}
                            </span>
                        </Frame>
                        <Frame name="Light values" style={{ width: 430, marginLeft: 120, flex: '0 0 430px' }}>
                            <Values values={elevation.lightValues} name={propertyName} />
                        </Frame>
                        <Frame
                            name="Usage"
                            style={{
                                width: 471,
                                marginLeft: 120,
                                flex: '0 0 471px',
                                color: 'var(--kendo-color-on-app-surface)',
                                fontSize: 16,
                                fontWeight: 400,
                                lineHeight: '24px',
                            }}
                        >
                            {elevation.usage}
                        </Frame>
                        <Frame
                            name="Dark comparison"
                            layout="row"
                            gap={120}
                            align="center"
                            data-manual-fill={`Elevation Dark/z${elevation.level}`}
                            style={{
                                boxSizing: 'border-box',
                                display: 'flex',
                                width: 548,
                                height: '100%',
                                marginLeft: 60,
                                padding: '0 90px 0 59px',
                                flex: '0 0 548px',
                                backgroundColor: '#060813',
                            }}
                        >
                            <Frame
                                name="Preview"
                                data-source-elevation={propertyName}
                                style={{
                                    boxSizing: 'border-box',
                                    display: 'flex',
                                    flex: '0 0 80px',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    width: 80,
                                    height: 80,
                                    borderRadius: 16,
                                    backgroundColor: elevation.darkSurface,
                                    boxShadow: darkShadow,
                                }}
                            >
                                <span
                                    data-figma-name={`elevation ${elevation.level}`}
                                    style={{
                                        color: 'var(--kendo-color-subtle)',
                                        fontSize: 14,
                                        fontWeight: 400,
                                        lineHeight: '20px',
                                        whiteSpace: 'nowrap',
                                        transform: 'translateY(1px)',
                                    }}
                                >
                                    elevation {elevation.level}
                                </span>
                            </Frame>
                            <Frame name="Dark values" style={{ width: 199, flex: '0 0 199px' }}>
                                <Values values={[elevation.darkSurface]} name={propertyName} />
                            </Frame>
                        </Frame>
                    </Row>
                );
            })}
        </Column>
    );
}
