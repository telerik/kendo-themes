import { Icon } from '../../../src/icon';
import {
    SmartPasteButtonExample,
    smartPasteButtonContents,
    smartPasteButtonFillModes,
    smartPasteButtonSizes,
    smartPasteButtonStates,
} from './smart-paste-button-examples';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

function SmartPasteButtonSchematic() {
    return (
        <Frame
            name="components-buttongroup-schematic"
            data-figma-hidden=""
            data-fk-preserve-hidden=""
            data-figma-sizing="fixed,fixed"
            aria-hidden="true"
            style={{
                position: 'relative',
                display: 'block',
                width: 496.923,
                height: 266,
                background: 'var(--kendo-color-surface)',
                visibility: 'hidden',
            }}
        >
            <div
                data-figma-name="Segmented Control"
                data-figma-sizing="fixed,fixed"
                style={{
                    boxSizing: 'border-box',
                    position: 'absolute',
                    left: 114.461,
                    top: 113,
                    width: 268,
                    height: 40,
                    borderRadius: 999,
                    background: 'var(--kendo-color-primary-subtle-active)',
                }}
            >
                <div
                    data-figma-name="Label"
                    data-figma-sizing="fixed,fixed"
                    style={{
                        boxSizing: 'border-box',
                        position: 'absolute',
                        left: 2,
                        top: 2,
                        width: 88,
                        height: 36,
                        borderRadius: 999,
                        background: 'var(--kendo-color-primary)',
                    }}
                >
                    <div
                        data-figma-name="Label"
                        data-figma-sizing="fixed,fixed"
                        style={{
                            boxSizing: 'border-box',
                            position: 'absolute',
                            left: 19,
                            top: 14,
                            width: 50,
                            height: 8,
                        }}
                    >
                        <div
                            data-figma-name="Rectangle 32"
                            data-figma-sizing="fixed,fixed"
                            style={{
                                width: 50,
                                height: 8,
                                borderRadius: 20,
                                background: 'var(--kendo-color-app-surface)',
                            }}
                        />
                    </div>
                </div>
                <div
                    data-figma-name="Label"
                    data-figma-sizing="fixed,fixed"
                    style={{
                        boxSizing: 'border-box',
                        position: 'absolute',
                        left: 90,
                        top: 2,
                        width: 88,
                        height: 36,
                        borderRadius: 999,
                    }}
                >
                    <div
                        data-figma-name="Label"
                        data-figma-sizing="fixed,fixed"
                        style={{
                            boxSizing: 'border-box',
                            position: 'absolute',
                            left: 19,
                            top: 14,
                            width: 50,
                            height: 8,
                        }}
                    >
                        <div
                            data-figma-name="Rectangle 32"
                            data-figma-sizing="fixed,fixed"
                            style={{
                                width: 50,
                                height: 8,
                                borderRadius: 20,
                                background: 'var(--kendo-color-primary)',
                            }}
                        />
                    </div>
                </div>
                <div
                    data-figma-name="Label"
                    data-figma-sizing="fixed,fixed"
                    style={{
                        boxSizing: 'border-box',
                        position: 'absolute',
                        left: 178,
                        top: 2,
                        width: 88,
                        height: 36,
                        borderRadius: 999,
                    }}
                >
                    <div
                        data-figma-name="Label"
                        data-figma-sizing="fixed,fixed"
                        style={{
                            boxSizing: 'border-box',
                            position: 'absolute',
                            left: 19,
                            top: 14,
                            width: 50,
                            height: 8,
                        }}
                    >
                        <div
                            data-figma-name="Rectangle 32"
                            data-figma-sizing="fixed,fixed"
                            style={{
                                width: 50,
                                height: 8,
                                borderRadius: 20,
                                background: 'var(--kendo-color-primary)',
                            }}
                        />
                    </div>
                </div>
            </div>
        </Frame>
    );
}

export default function SmartPasteButtonFigma() {
    return (
        <Page name="SmartPasteButton page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <SmartPasteButtonSchematic />
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif', position: 'relative' }}
                        >
                            <h1>SmartPaste</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                data-figma-hidden=""
                                data-fk-preserve-hidden=""
                                aria-hidden="true"
                                tabIndex={-1}
                                href="https://www.telerik.com/kendo-react-ui/components/buttons"
                                style={{
                                    position: 'absolute',
                                    left: 0,
                                    top: 124,
                                    width: 1050,
                                    height: 28,
                                }}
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
                            <p>
                                A SmartPaste button intelligently formats or adapts pasted content to fit the current context.
                            </p>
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
                name="SmartPasteButton"
                layout="grid"
                columns={6}
                gap={48}
                padding={32}
                style={{ columnGap: 32 }}
            >
                {smartPasteButtonSizes.map(size => (
                    <Example
                        key={size.value}
                        label={size.label}
                        layout="grid"
                        columns="subgrid"
                        gap={20}
                    >
                        <LayoutGrid
                            name={`${size.label} fill modes`}
                            columns="subgrid"
                            gap={32}
                            align="start"
                        >
                            {smartPasteButtonFillModes.map(fillMode => (
                                <Example
                                    key={fillMode.value}
                                    label={fillMode.label}
                                    layout="grid"
                                    columns="subgrid"
                                    columnSpan={smartPasteButtonContents.length}
                                    gap={24}
                                >
                                    <LayoutGrid
                                        name={`${fillMode.label} content modes`}
                                        columns="subgrid"
                                        gap={32}
                                        align="start"
                                    >
                                        {smartPasteButtonContents.map(content => (
                                            <Frame
                                                key={content.label}
                                                name={`${content.label} states`}
                                                layout="grid"
                                                columns="subgrid"
                                                columnSpan={1}
                                                gap={16}
                                            >
                                                {smartPasteButtonStates.map(state => (
                                                    <Example
                                                        key={state.label}
                                                        label={state.label}
                                                        gap={8}
                                                    >
                                                        <SmartPasteButtonExample
                                                            size={size}
                                                            fillMode={fillMode}
                                                            content={content}
                                                            state={state}
                                                        />
                                                    </Example>
                                                ))}
                                            </Frame>
                                        ))}
                                    </LayoutGrid>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
