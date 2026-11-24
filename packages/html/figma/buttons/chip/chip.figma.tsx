import { Column, ComponentSet, Example, LayoutGrid, Page, PageHeader } from '../../shared/layout';
import {
    chipFillModes,
    chipSizes,
    chipStates,
    chipThemeColors,
    renderBaseChip,
    renderPublicChip,
} from './chip-examples';

export default function ChipFigmaPage() {
    return (
        <Page name="Chip page" gap={96}>
            <PageHeader name="Header">
                <Column name="Header text" gap={24} style={{ width: 1050 }}>
                    <h1>Chip</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/chips/chip">
                        Documentation
                    </a>
                    <p>
                        Chips present information about people, places, or subjects in a compact form and can trigger actions.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="_Base Chip" layout="grid" columns={3} gap={64}>
                {chipSizes.map(({ value, label }) => (
                    <Example key={value} label={label}>
                        {renderBaseChip(value, label)}
                    </Example>
                ))}
            </ComponentSet>

            <ComponentSet
                name="Chip"
                layout="grid"
                columns={10}
                gap={32}
                style={{ columnGap: 24 }}
            >
                {chipSizes.map(({ value: size, label: sizeLabel }) => (
                    <Example
                        key={size}
                        label={`${sizeLabel} size`}
                        layout="grid"
                        columns="subgrid"
                        gap={24}
                    >
                        <LayoutGrid name={`${sizeLabel} Chip variants`} columns="subgrid" gap={24}>
                            {chipThemeColors.flatMap(({ value: themeColor, label: themeColorLabel }) =>
                                chipFillModes.map(({ value: fillMode, label: fillModeLabel }) => {
                                    const groupLabel = themeColorLabel === 'Base'
                                        ? `${sizeLabel} Chip - ${fillModeLabel}`
                                        : `${sizeLabel} Chip - ${fillModeLabel} / ${themeColorLabel}`;

                                    return (
                                        <Example
                                            key={`${themeColor}-${fillMode}`}
                                            label={groupLabel}
                                            layout="grid"
                                            columns="subgrid"
                                            columnSpan={1}
                                            gap={12}
                                        >
                                            {chipStates.map(({ value: state, label: stateLabel }) => (
                                                <Example key={stateLabel} label={stateLabel} gap={8}>
                                                    {renderPublicChip(
                                                        size,
                                                        sizeLabel,
                                                        fillMode,
                                                        fillModeLabel,
                                                        themeColor,
                                                        themeColorLabel,
                                                        state,
                                                        stateLabel
                                                    )}
                                                </Example>
                                            ))}
                                        </Example>
                                    );
                                })
                            )}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
