import * as SVGIcons from '@progress/kendo-svg-icons';
import { SvgIcon, type SVGIcon } from '../../../src/icon';
import { IconVariant, Size } from '../../../src/misc';
import { Column, ComponentSet, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import iconLibraryData from './icon-library-data.json';

type IconStyle = 'Outline' | 'Solid' | 'Duotone';
type SourceVariant = 'outline' | 'solid' | 'duotone';

interface IconLibraryVariant {
    style: IconStyle;
    manualVariantId: string;
    sourceVariant: SourceVariant;
}

interface IconLibraryRecord {
    componentSetId: string;
    originalName: string;
    componentName: string;
    category: string;
    sectionId: string;
    sourceIconExport: string;
    sourceIconName: string;
    variants: IconLibraryVariant[];
}

interface IconLibrarySection {
    id: string;
    sectionName: string;
    originalName: string;
    label: string;
    setCount: number;
}

interface IconLibraryData {
    sections: IconLibrarySection[];
    records: IconLibraryRecord[];
}

const { sections, records } = iconLibraryData as IconLibraryData;

function iconVariant(style: IconStyle) {
    switch (style) {
        case 'Outline':
            return IconVariant.outline;
        case 'Solid':
            return IconVariant.solid;
        case 'Duotone':
            return IconVariant.duotone;
    }
}

function sourceIcon(record: IconLibraryRecord): SVGIcon {
    const icon = SVGIcons[record.sourceIconExport as keyof typeof SVGIcons];
    if (!icon) {
        throw new Error(`Missing SVG icon export "${record.sourceIconExport}" for ${record.componentSetId}`);
    }
    return icon;
}

export default function IconLibrary() {
    return (
        <Page name="Icon Library" padding={48} gap={48}>
            <PageHeader name="Icon Library header" gap={24}>
                <h1>Icon Library</h1>
                <p>820 icon sets · 2,460 styles across 18 categories</p>
            </PageHeader>
            <LayoutGrid name="Icon categories" columns={2} gap={48} align="start">
                {sections.map(section => {
                    const categoryRecords = records.filter(record => record.sectionId === section.id);
                    return (
                        <Column
                            key={section.id}
                            name={section.originalName}
                            data-manual-category-id={section.id}
                            data-figma-section={section.sectionName}
                            data-icon-set-count={section.setCount}
                            gap={20}
                            style={{
                                padding: 24,
                                borderRadius: 16,
                                background: 'var(--kendo-color-app-surface)',
                            }}
                        >
                            <Frame name={`${section.label} category heading`} layout="row" gap={24}
                                style={{ width: '100%', alignItems: 'baseline', justifyContent: 'space-between' }}>
                                <h2 style={{ margin: 0 }}>{section.label}</h2>
                                <p style={{ margin: 0 }}>{section.setCount} icons</p>
                            </Frame>
                            <LayoutGrid name={`${section.label} icon sets`} columns={5} gap={24} align="start">
                                {categoryRecords.map(record => (
                                    <ComponentSet
                                        key={record.componentSetId}
                                        name={record.componentName}
                                        padding={12}
                                        gap={12}
                                        data-manual-component-set-id={record.componentSetId}
                                        data-manual-component-name={record.originalName}
                                        data-manual-category={record.category}
                                        data-manual-section-id={record.sectionId}
                                    >
                                        <Row name={`${record.componentName} styles`} gap={16}>
                                            {record.variants.map(variant => (
                                                <SvgIcon
                                                    key={variant.manualVariantId}
                                                    data-figma-component={record.componentName}
                                                    data-figma-variant={`Style=${variant.style}`}
                                                    data-figma-component-part="svg"
                                                    data-manual-component-set-id={record.componentSetId}
                                                    data-manual-component-name={record.originalName}
                                                    data-manual-category={record.category}
                                                    data-manual-section-id={record.sectionId}
                                                    data-manual-variant-id={variant.manualVariantId}
                                                    data-manual-style={variant.style}
                                                    data-source-icon-name={record.sourceIconName}
                                                    data-source-icon-export={record.sourceIconExport}
                                                    data-source-variant={variant.sourceVariant}
                                                    icon={sourceIcon(record)}
                                                    size={Size.medium}
                                                    variant={iconVariant(variant.style)}
                                                />
                                            ))}
                                        </Row>
                                    </ComponentSet>
                                ))}
                            </LayoutGrid>
                        </Column>
                    );
                })}
            </LayoutGrid>
        </Page>
    );
}
