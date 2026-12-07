import {
    buttonFillModes,
    buttonSizes,
    buttonStates,
    buttonThemeColors,
    renderBaseButton,
    renderButtonVariant,
} from './button-examples';
import { ButtonLabelPart } from './button-label-part';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const buttonCombinations = buttonThemeColors.flatMap(themeColor =>
    buttonFillModes.map(fillMode => ({ themeColor, fillMode }))
);

export default function ButtonFigmaPage() {
    return (
        <Page name="Button page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="Button schematic"
                            align="center"
                            style={{
                                width: 497,
                                height: 266,
                                boxSizing: 'border-box',
                                padding: 14.615,
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                                justifyContent: 'center',
                            }}
                        >
                            <Frame
                                name="Schematic button"
                                layout="row"
                                align="center"
                                style={{
                                    width: 197.3,
                                    height: 65.8,
                                    boxSizing: 'border-box',
                                    paddingLeft: 26.3,
                                    borderRadius: 8.769,
                                    background: 'var(--kendo-color-primary)',
                                }}
                            >
                                <Frame
                                    name="Schematic label"
                                    style={{
                                        width: 144.69,
                                        height: 13.14,
                                        borderRadius: 43.8,
                                        background: 'var(--kendo-color-app-surface)',
                                    }}
                                />
                            </Frame>
                        </Frame>
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1>Button</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                href="https://www.telerik.com/kendo-react-ui/components/buttons"
                            >
                                <Icon
                                    icon="hyperlink-open"
                                    size="small"
                                    data-figma-name="hyperlink-open"
                                    data-figma-instance="hyperlink-open"
                                    data-figma-instance-variant="Style=Outline"
                                    data-figma-swap="Instance"
                                />
                                <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                    DOCUMENTATION
                                </span>
                            </a>
                            <p>Buttons are UI elements for initializing actions upon user interaction.</p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet
                name="Button"
                layout="grid"
                columns={buttonCombinations.length * 2 + 1}
                gap={64}
                padding={32}
                style={{ columnGap: 12 }}
            >
                {buttonSizes.map(size => (
                    <Example key={size.value} label={size.label} layout="grid" columns="subgrid" gap={16}>
                        <LayoutGrid
                            name={`${size.label} variants`}
                            columns="subgrid"
                            gap={12}
                            align="center"
                        >
                            <Example label="State" gap={0} />
                            {buttonCombinations.map(({ fillMode, themeColor }) => (
                                <Example
                                    key={`${themeColor.value}-${fillMode.value}`}
                                    label={`${size.label} - ${fillMode.label} / ${themeColor.label}`}
                                    columnSpan={2}
                                    gap={0}
                                />
                            ))}
                            {buttonStates.flatMap(state => [
                                <Example key={`state-${state}`} label={state} gap={0} />,
                                ...buttonCombinations.map(({ fillMode, themeColor }) => (
                                    <Frame
                                        key={`${state}-${themeColor.value}-${fillMode.value}`}
                                        name={`State=${state} / Fill Mode=${fillMode.label} / Theme Color=${themeColor.label}`}
                                        layout="grid"
                                        columns="subgrid"
                                        columnSpan={2}
                                        gap={8}
                                        align="center"
                                        style={{ columnGap: 8, justifyItems: 'start' }}
                                    >
                                        {renderButtonVariant(size, fillMode, themeColor, state, 'Icon & Text')}
                                        {renderButtonVariant(size, fillMode, themeColor, state, 'Icon Only')}
                                    </Frame>
                                )),
                            ])}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>

            <LayoutGrid name="Button base examples" columns={2} gap={64}>
                <ComponentSet name="_Base Button" layout="row" gap={24}>
                    {buttonSizes.map(size => (
                        <Example key={size.value} label={size.label}>
                            {renderBaseButton(size)}
                        </Example>
                    ))}
                </ComponentSet>
                <Example label="_Base Button Label">
                    <ButtonLabelPart />
                </Example>
            </LayoutGrid>
        </Page>
    );
}
