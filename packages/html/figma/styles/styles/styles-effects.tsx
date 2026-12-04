import { Button } from '../../../src/button';
import { Checkbox } from '../../../src/checkbox';
import { Chip } from '../../../src/chip';
import { ColorPaletteTile } from '../../../src/colorpalette';
import { ColorGradient } from '../../../src/colorgradient';
import { Grid, GridContent, GridTable } from '../../../src/grid';
import { Input } from '../../../src/input';
import { List, ListItem } from '../../../src/list';
import { Switch } from '../../../src/switch';
import { Column, Frame, PageHeader, Row } from '../../shared/layout';
import { effectSections } from './effects-data';
import './styles-effects.css';

type PreviewSource = typeof effectSections[number]['rows'][number]['preview'];

function EffectPreview({ source }: { source: PreviewSource }) {
    switch (source.kind) {
        case 'button':
            return (
                <Button
                    fillMode="solid"
                    themeColor={source.themeColor}
                    rounded="full"
                    focus
                    aria-hidden="true"
                    tabIndex={-1}
                    data-source-component="Button"
                    data-source-status="supported"
                    style={{ boxSizing: 'border-box', width: 80, height: 80, padding: 0, borderRadius: '50%' }}
                />
            );
        case 'unsupported-button-color':
            return (
                <Frame
                    name={`Unsupported Button ${source.color}`}
                    data-effects-preview="unsupported-button"
                    aria-hidden="true"
                    data-source-component="Button"
                    data-source-status="unsupported"
                    data-source-color={source.color}
                />
            );
        case 'checkbox':
            return (
                <Checkbox
                    data-effects-preview="checkbox"
                    rounded="full"
                    checked={source.checked}
                    focus
                    aria-hidden="true"
                    tabIndex={-1}
                    data-source-component="Checkbox"
                    data-source-status="supported"
                    style={{ boxSizing: 'border-box', width: 80, height: 80, borderRadius: '50%' }}
                />
            );
        case 'chip':
            return (
                <Chip
                    fillMode="outline"
                    themeColor={source.themeColor}
                    rounded="full"
                    focus
                    role="presentation"
                    aria-hidden="true"
                    data-source-component="Chip"
                    data-source-status="supported"
                    style={{ boxSizing: 'border-box', width: 80, height: 80, borderRadius: '50%' }}
                />
            );
        case 'colorpalette':
            return (
                <Frame
                    name="ColorPalette sample"
                    data-effects-preview="colorpalette-host"
                    aria-hidden="true"
                    data-source-component="ColorPaletteTile"
                    data-source-status="supported"
                    style={{ width: 80, height: 80 }}
                >
                    <table>
                        <tbody>
                            <tr>
                                <ColorPaletteTile
                                    data-effects-preview="colorpalette-tile"
                                    color={source.state === 'hover' ? 'transparent' : 'var(--kendo-color-surface-alt)'}
                                    tileSize="80"
                                    hover={source.state === 'hover'}
                                    focus={source.state === 'focus'}
                                    selected={source.state === 'selected'}
                                />
                            </tr>
                        </tbody>
                    </table>
                </Frame>
            );
        case 'colorgradient':
            return (
                <ColorGradient
                    data-effects-preview="colorgradient"
                    focusHandle
                    role="none"
                    aria-hidden="true"
                    tabIndex={-1}
                    data-source-component="ColorGradient"
                    data-source-status="supported"
                    gradientStyle={{ background: 'var(--kendo-color-surface-alt)' }}
                    dragHandleStyle={{ top: '40px', left: '40px' }}
                    style={{ boxSizing: 'border-box', width: 80, height: 80 }}
                />
            );
        case 'grid-cell':
            return (
                <Grid
                    data-effects-preview="grid"
                    role="none"
                    aria-hidden="true"
                    tabIndex={-1}
                    data-source-component="Grid"
                    data-source-status="supported"
                    style={{ boxSizing: 'border-box', width: 80, height: 80 }}
                >
                    <GridContent>
                        <GridTable>
                            <tbody>
                                <tr className="k-table-row">
                                    <td className="k-table-td k-focus" />
                                </tr>
                            </tbody>
                        </GridTable>
                    </GridContent>
                </Grid>
            );
        case 'input':
            return (
                <Input
                    fillMode="solid"
                    rounded="full"
                    focus
                    aria-hidden="true"
                    tabIndex={-1}
                    data-source-component="Input"
                    data-source-status="supported"
                    style={{ boxSizing: 'border-box', width: 80, height: 80, borderRadius: '50%' }}
                />
            );
        case 'list-item':
            return (
                <List
                    data-effects-preview="list"
                    aria-hidden="true"
                    data-source-component="ListItem"
                    data-source-status="supported"
                    style={{ boxSizing: 'border-box', width: 80, height: 80 }}
                >
                    <ul>
                        <ListItem focus />
                    </ul>
                </List>
            );
        case 'switch':
            return (
                <Switch
                    data-effects-preview="switch"
                    trackRounded="full"
                    focus
                    aria-label="Focused switch track"
                    aria-hidden="true"
                    tabIndex={-1}
                    data-source-component="Switch"
                    data-source-status="supported"
                    style={{ boxSizing: 'border-box', width: 80, height: 80 }}
                />
            );
        default:
            return source satisfies never;
    }
}

export default function StylesEffects() {
    return (
        <Column
            name="Effects"
            data-fk-scene="Styles Effects"
            gap={60}
            padding={60}
            style={{
                boxSizing: 'border-box',
                width: 1920,
                backgroundColor: 'var(--kendo-color-app-surface)',
                color: 'var(--kendo-color-on-app-surface)',
                fontFamily: 'Inter, var(--kendo-font-family, sans-serif)',
                letterSpacing: 'var(--kendo-letter-spacing, 0)',
            }}
        >
            <Column name="Effects table" role="table" aria-label="Effects" gap={60} style={{ width: 1800 }}>
                <PageHeader
                    name="Page Header"
                    role="row"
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
                        { label: 'PROPERTIES', width: 560 },
                        { label: 'USAGE', width: 878 },
                    ].map(({ label, width }) => (
                        <Frame
                            key={label}
                            name={label}
                            role="columnheader"
                            style={{
                                width,
                                flex: `0 0 ${width}px`,
                                fontFamily: 'Inter, var(--kendo-font-family, sans-serif)',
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
                {effectSections.map((section) => (
                    <Column
                        key={section.title}
                        name={section.title}
                        role="rowgroup"
                        aria-label={section.title}
                        data-effect-group={section.title}
                        gap={section.headingGap}
                        style={{ width: 1800 }}
                    >
                        <Column
                            name={`${section.title} heading`}
                            role="row"
                            gap={0}
                            style={{
                                boxSizing: 'border-box',
                                width: 1800,
                                height: section.headingHeight,
                                flex: `0 0 ${section.headingHeight}px`,
                                justifyContent: 'space-between',
                            }}
                        >
                            <Frame
                                name={section.title}
                                role="cell"
                                aria-colspan={3}
                                style={{
                                    height: 34,
                                    color: 'var(--kendo-color-primary)',
                                    fontFamily: 'Inter, var(--kendo-font-family, sans-serif)',
                                    fontSize: 28,
                                    fontWeight: 700,
                                    lineHeight: '34px',
                                }}
                            >
                                {section.title}
                            </Frame>
                            <Frame
                                name="Section divider"
                                aria-hidden="true"
                                style={{ width: 1678, height: 1, flex: '0 0 1px', backgroundColor: 'var(--kendo-color-primary)' }}
                            />
                        </Column>
                        <Column name={`${section.title} rows`} role="rowgroup" gap={40}>
                            {section.rows.map((row) => (
                                <Row
                                    key={row.key}
                                    name={row.figmaName}
                                    role="row"
                                    data-effect-key={row.key}
                                    data-effect-state={row.state}
                                    gap={120}
                                    align="center"
                                    style={{
                                        boxSizing: 'border-box',
                                        width: 1800,
                                        height: 80,
                                        flex: '0 0 80px',
                                        padding: '0 30px',
                                    }}
                                >
                                    <Frame
                                        name="Preview"
                                        role="cell"
                                        style={{
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            width: 80,
                                            height: 80,
                                            flex: '0 0 80px',
                                        }}
                                    >
                                        <EffectPreview source={row.preview} />
                                    </Frame>
                                    <Column
                                        name="Properties"
                                        role="cell"
                                        gap={8}
                                        style={{
                                            width: 560,
                                            minWidth: 0,
                                            flex: '0 0 560px',
                                            justifyContent: 'center',
                                            fontSize: 16,
                                            lineHeight: '24px',
                                        }}
                                    >
                                        <Frame
                                            name={row.property}
                                            style={{ color: 'var(--kendo-color-on-app-surface)', fontWeight: 700 }}
                                        >
                                            {row.property}
                                        </Frame>
                                        <Frame
                                            name={row.formula}
                                            style={{
                                                color: 'var(--kendo-color-subtle)',
                                                fontWeight: 400,
                                                whiteSpace: 'pre-line',
                                            }}
                                        >
                                            {row.formula}
                                        </Frame>
                                    </Column>
                                    <Frame
                                        name="Usage"
                                        role="cell"
                                        style={{
                                            width: 860,
                                            minWidth: 0,
                                            flex: '0 0 860px',
                                            color: 'var(--kendo-color-on-app-surface)',
                                            fontSize: 16,
                                            fontWeight: 400,
                                            lineHeight: '24px',
                                        }}
                                    >
                                        {row.usage}
                                    </Frame>
                                </Row>
                            ))}
                        </Column>
                    </Column>
                ))}
            </Column>
        </Column>
    );
}
