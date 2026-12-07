import { ColorEditor } from '../../../src/coloreditor';
import { ColorPreview } from '../../../src/color-preview';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './flatcolorpicker.css';

const selectedColor = 'var(--kendo-color-series-a)';
const revertColor = 'var(--kendo-color-series-d)';
const previewColor = 'color-mix(in srgb, var(--kendo-color-series-d) 80%, transparent)';

const previews = [
    { name: 'off', label: 'No Color', color: undefined },
    { name: 'on', label: 'Selected Color', color: selectedColor },
] as const;

const revertPreviews = [
    { name: 'Normal', label: 'Normal' },
    { name: 'Hover', label: 'Hover' },
] as const;

const views = [
    { name: 'Gradient', value: 'gradient' },
    { name: 'Palette', value: 'palette' },
] as const;

export default function FlatColorPickerPage() {
    return (
        <Page name="FlatColorPicker page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    style={{
                        width: 496.923,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1>FlatColorPicker</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/inputs/colorpicker/">
                        Documentation
                    </a>
                    <p>
                        The FlatColorPicker provides intuitive color selection from a wide spectrum or a
                        predefined palette for precise customization and flexibility.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Parts and complete examples" gap={128}>
                <Column name="ColorEditor parts" gap={48}>
                    <ComponentSet name="FlatColorPicker / Color Preview" layout="grid" columns={2} gap={32}>
                        {previews.map(({ name, label, color }) => (
                            <Example key={name} label={label}>
                                <div
                                    data-figma-component="FlatColorPicker / Color Preview"
                                    data-figma-variant={`Color Preview=${name}`}
                                    data-figma-component-part=".k-color-preview"
                                    style={{ width: 34, height: 14 }}
                                >
                                    <ColorPreview color={color} />
                                </div>
                            </Example>
                        ))}
                    </ComponentSet>

                    <ComponentSet name="FlatColorPicker / Revert Button" layout="grid" columns={2} gap={32}>
                        {revertPreviews.map(({ name, label }) => (
                            <Example key={name} label={label}>
                                <div
                                    data-figma-component="FlatColorPicker / Revert Button"
                                    data-figma-variant={`State=${name}`}
                                    data-figma-component-part=".k-color-preview"
                                    style={{ width: 34, height: 14 }}
                                >
                                    <ColorPreview color={revertColor} />
                                </div>
                            </Example>
                        ))}
                    </ComponentSet>

                    <LayoutGrid name="Standalone ColorEditor parts" columns={2} gap={32}>
                        <Example label="Header">
                            <ColorEditor
                                data-figma-component="FlatColorPicker / Header"
                                data-figma-component-parts=".k-coloreditor-header"
                                data-figma-component-parts-mode="descendants"
                                size="medium"
                                group
                                color={previewColor}
                                currentColor={selectedColor}
                            />
                        </Example>

                        <Example label="Footer">
                            <ColorEditor
                                data-figma-component="FlatColorPicker / Footer"
                                data-figma-component-parts=".k-coloreditor-footer"
                                data-figma-component-parts-mode="descendants"
                                size="medium"
                            />
                        </Example>
                    </LayoutGrid>
                </Column>

                <ComponentSet name="FlatColorPicker" layout="grid" columns={2} gap={32}>
                    {views.map(({ name, value }) => (
                        <Example key={name} label={`FlatColorPicker - ${name}`}>
                            <ColorEditor
                                data-figma-component="FlatColorPicker"
                                data-figma-variant={`View=${name}`}
                                size="medium"
                                view={value}
                                group
                                color={previewColor}
                                currentColor={selectedColor}
                                actionButtons
                            />
                        </Example>
                    ))}
                </ComponentSet>
            </Row>
        </Page>
    );
}
