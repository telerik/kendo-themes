import { Column, Frame, PageHeader, Row } from '../../shared/layout';
import { typographyStyles, typographyVariableGroups } from './typography-data';

function EmphasizedLine({ text }: { text: string }) {
    const colon = text.indexOf(':');
    if (colon < 0) {
        return <span>{text}</span>;
    }

    return (
        <span>
            <strong>{text.slice(0, colon + 1)}</strong>
            <span>{text.slice(colon + 1)}</span>
        </span>
    );
}

function SectionTitle({ children, name }: { children: string; name: string }) {
    return (
        <Column name={`${name} heading`} gap={4} style={{ width: 1800, height: 40, justifyContent: 'space-between' }}>
            <Frame
                name={name}
                role="heading"
                aria-level={2}
                style={{
                    width: 1800,
                    height: 34,
                    color: 'var(--kendo-color-primary)',
                    fontFamily: 'var(--kendo-font-family)',
                    fontSize: 28,
                    fontWeight: 700,
                    lineHeight: '34px',
                }}
            >
                {children}
            </Frame>
            <Frame
                name="Section rule"
                aria-hidden="true"
                style={{ width: 1800, height: 2, flex: '0 0 2px', backgroundColor: 'var(--kendo-color-primary-on-surface)' }}
            />
        </Column>
    );
}

function VariableTable() {
    return (
        <Column name="Typography Variables" gap={30} style={{ width: 1740 }}>
            {typographyVariableGroups.flatMap((group, groupIndex) => {
                const groupRow = (
                    <Row
                        key={`${group.name}-group`}
                        name="Variable group"
                        data-variable-group={group.name}
                        gap={20}
                        align="center"
                        style={{ width: 1740 }}
                    >
                        <Frame
                            name={group.name}
                            style={{
                                width: 600,
                                flex: '0 0 600px',
                                color: 'var(--kendo-color-primary)',
                                fontSize: 16,
                                fontWeight: 700,
                                lineHeight: '24px',
                            }}
                        >
                            {group.name}
                        </Frame>
                        <Column name={`${group.name} variables`} gap={8} style={{ width: 560, flex: '0 0 560px' }}>
                            {group.entries.map((entry, index) => (
                                <Frame
                                    key={entry}
                                    name={entry}
                                    data-variable-row={`${group.name}-${index}`}
                                    data-variable-text={entry}
                                    style={{
                                        color: 'var(--kendo-color-on-app-surface)',
                                        fontSize: 16,
                                        fontWeight: 400,
                                        lineHeight: '24px',
                                        whiteSpace: 'pre',
                                    }}
                                >
                                    <EmphasizedLine text={entry} />
                                </Frame>
                            ))}
                        </Column>
                        {'usage' in group && group.usage && (
                            <Column name={`${group.name} usage`} gap={8} style={{ width: 540, flex: '0 0 540px' }}>
                                {group.usage.map((entry) => (
                                    <Frame key={entry} name={entry} style={{ fontSize: 16, lineHeight: '24px' }}>
                                        {entry}
                                    </Frame>
                                ))}
                            </Column>
                        )}
                    </Row>
                );
                const divider = (
                    <Frame
                        key={`${group.name}-divider`}
                        name="Variable divider"
                        aria-hidden="true"
                        style={{ width: 1740, height: 1, flex: '0 0 1px', backgroundColor: 'var(--kendo-color-border)' }}
                    />
                );
                return groupIndex < typographyVariableGroups.length - 1 ? [groupRow, divider] : [groupRow];
            })}
        </Column>
    );
}

function StyleTable() {
    const dividerAfter = new Set([
        'display-1',
        'display-2',
        'display-3',
        'heading-1',
        'heading-2',
        'heading-3',
        'heading-4',
        'heading-5',
        'heading-6',
        'body-extra-large',
        'body-large',
        'body-medium',
        'body-small',
        'title-large',
        'title-medium',
        'label-large',
        'label-small',
    ]);

    return (
        <Column name="Typography Styles" gap={30} style={{ width: 1800 }}>
            {typographyStyles.flatMap((style) => {
                const paragraphProperties = 'paragraphProperties' in style ? style.paragraphProperties : undefined;
                const row = (
                    <Row
                        key={style.id}
                        name={style.frameName}
                        data-style-row={style.id}
                        data-category={style.category}
                        gap={40}
                        align="center"
                        style={{ width: 1800, height: style.height, flex: `0 0 ${style.height}px` }}
                    >
                        <Frame name="Preview" style={{ width: 600, height: style.height, flex: '0 0 600px', overflow: 'visible' }}>
                            <div
                                className={style.nativeClass}
                                data-native-class={style.nativeClass}
                                style={{
                                    ...paragraphProperties,
                                    margin: 0,
                                    color: 'var(--kendo-color-primary)',
                                    whiteSpace: 'nowrap',
                                }}
                            >
                                {style.label}
                            </div>
                        </Frame>
                        <Column name="Properties" gap={8} style={{ width: 560, flex: '0 0 560px' }}>
                            {style.properties.map((property, index) => (
                                <Frame
                                    key={`${style.id}-${index}`}
                                    name={property}
                                    data-style-property={index}
                                    data-property-text={property}
                                    style={{
                                        color: 'var(--kendo-color-on-app-surface)',
                                        fontSize: 16,
                                        fontWeight: 400,
                                        lineHeight: '24px',
                                        whiteSpace: 'pre',
                                    }}
                                >
                                    <EmphasizedLine text={property} />
                                </Frame>
                            ))}
                        </Column>
                        <Frame
                            name="Usage"
                            data-style-usage={style.usage}
                            style={{
                                width: 560,
                                flex: '0 0 560px',
                                color: 'var(--kendo-color-on-app-surface)',
                                fontSize: 16,
                                fontWeight: 400,
                                lineHeight: '24px',
                                overflowWrap: 'normal',
                            }}
                        >
                            {style.usage}
                        </Frame>
                    </Row>
                );
                if (!dividerAfter.has(style.id)) {
                    return [row];
                }

                return [
                    row,
                    <Frame
                        key={`${style.id}-divider`}
                        name="Typography style divider"
                        aria-hidden="true"
                        style={{
                            width: style.category === 'Displays' ? 1800 : 1680,
                            height: 1,
                            flex: '0 0 1px',
                            backgroundColor: 'var(--kendo-color-border)',
                        }}
                    />,
                ];
            })}
        </Column>
    );
}

export default function StylesTypography() {
    return (
        <Column
            name="Medium Contrast/  Esthetical approach (6:3:1)"
            data-fk-scene="Styles Typography"
            gap={60}
            padding={60}
            style={{
                boxSizing: 'border-box',
                width: 1920,
                borderRadius: 48,
                backgroundColor: 'var(--kendo-color-app-surface)',
                color: 'var(--kendo-color-on-app-surface)',
                fontFamily: 'var(--kendo-font-family)',
                fontSize: 'var(--kendo-font-size)',
                fontWeight: 'var(--kendo-font-weight-normal)',
                lineHeight: 'var(--kendo-line-height)',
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
                    { label: 'PREVIEW', width: 520 },
                    { label: 'PROPERTIES', width: 450 },
                    { label: 'USAGE', width: 570 },
                ].map(({ label, width }) => (
                    <Frame
                        key={label}
                        name={label}
                        style={{
                            width,
                            flex: `0 0 ${width}px`,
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
            <Column name="Variables section" gap={60} style={{ width: 1800 }}>
                <SectionTitle name="Variables">Variables</SectionTitle>
                <VariableTable />
            </Column>
            <Column name="Typography styles section" gap={60} style={{ width: 1800 }}>
                <SectionTitle name="Typography Styles">Typography Styles</SectionTitle>
                <StyleTable />
            </Column>
        </Column>
    );
}
