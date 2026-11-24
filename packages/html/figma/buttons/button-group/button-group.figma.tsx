import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { Icon } from '../../../src/icon';
import {
    ButtonGroupButtonExample,
    buttonGroupContents,
    buttonGroupFillModes,
    buttonGroupPositions,
    buttonGroupSizes,
    buttonGroupStates,
} from './button-group-examples';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const groupButtonStates = {
    First: 'Normal',
    Middle: 'Hover',
    Last: 'Active',
} as const;

function renderButtonGroupExample(
    size: typeof buttonGroupSizes[number],
    fillMode: typeof buttonGroupFillModes[number],
) {
    return (
        <ButtonGroup
            fillMode={fillMode.value}
            data-figma-component="ButtonGroup"
            data-figma-variant={`Size=${size.label}, Fill Mode=${fillMode.label}`}
        >
            <ButtonGroup
                className="k-button-group-slot"
                fillMode={fillMode.value}
                data-figma-name="ButtonGroup Slot"
                data-figma-slot="ButtonGroup Slot"
            >
                {buttonGroupPositions.map((position) => {
                    const state = size.value === 'medium' && fillMode.value === 'solid'
                        ? groupButtonStates[position.value]
                        : 'Normal';

                    return (
                        <Button
                            key={position.value}
                            className={position.className}
                            size={size.value}
                            fillMode={fillMode.value}
                            text={position.value}
                            hover={state === 'Hover'}
                            active={state === 'Active'}
                            data-figma-name="ButtonGroup Buttons"
                            data-figma-instance="ButtonGroup Buttons"
                            data-figma-instance-variant={
                                `Size=${size.label}, Fill Mode=${fillMode.label}, Position=${position.value}, ` +
                                `Content=Icon Text, State=${state}`
                            }
                        />
                    );
                })}
            </ButtonGroup>
        </ButtonGroup>
    );
}

export default function ButtonGroupFigmaPage() {
    return (
        <Page name="ButtonGroup page" gap={96}>
            <PageHeader
                name="_Base Figma Header"
                data-figma-instance="_Base Figma Header"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="ButtonGroup schematic"
                            layout="row"
                            align="center"
                            padding={14.615}
                            style={{
                                width: 496.923,
                                height: 266,
                                boxSizing: 'border-box',
                                borderRadius: 24,
                                background: 'var(--kendo-color-surface)',
                                justifyContent: 'center',
                            }}
                        >
                            <Frame name="Schematic ButtonGroup" layout="row" gap={0}>
                                <Frame
                                    name="First button"
                                    align="center"
                                    style={{
                                        width: 87.692,
                                        height: 43.846,
                                        borderRadius: '5.846px 0 0 5.846px',
                                        background: 'var(--kendo-color-primary)',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <Frame
                                        name="First button label"
                                        style={{
                                            width: 52.615,
                                            height: 8.769,
                                            borderRadius: 29.231,
                                            background: 'var(--kendo-color-app-surface)',
                                        }}
                                    />
                                </Frame>
                                <Frame
                                    name="Middle button"
                                    align="center"
                                    style={{
                                        width: 87.692,
                                        height: 43.846,
                                        background: 'var(--kendo-color-primary-subtle-active)',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <Frame
                                        name="Middle button label"
                                        style={{
                                            width: 52.615,
                                            height: 8.769,
                                            borderRadius: 29.231,
                                            background: 'var(--kendo-color-primary)',
                                        }}
                                    />
                                </Frame>
                                <Frame
                                    name="Last button"
                                    align="center"
                                    style={{
                                        width: 87.692,
                                        height: 43.846,
                                        borderRadius: '0 5.846px 5.846px 0',
                                        background: 'var(--kendo-color-primary-subtle-active)',
                                        justifyContent: 'center',
                                    }}
                                >
                                    <Frame
                                        name="Last button label"
                                        style={{
                                            width: 52.615,
                                            height: 8.769,
                                            borderRadius: 29.231,
                                            background: 'var(--kendo-color-primary)',
                                        }}
                                    />
                                </Frame>
                            </Frame>
                        </Frame>
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1>ButtonGroup</h1>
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
                            <p>
                                ButtonGroups display lines of two or more related buttons of equal importance.
                            </p>
                        </Column>
                    </Row>
                </Column>
            </PageHeader>

            <Frame
                name="Figma Separator"
                data-figma-instance="Figma Separator"
                style={{
                    width: '100%',
                    height: 2,
                    background: 'var(--kendo-color-border-alt)',
                }}
            />

            <Column name="Component sets" gap={96}>
                <ComponentSet
                    name="ButtonGroup Buttons"
                    layout="grid"
                    columns={buttonGroupFillModes.length * buttonGroupContents.length * buttonGroupPositions.length}
                    gap={48}
                    style={{ columnGap: 24 }}
                >
                    {buttonGroupSizes.map((size) => (
                        <LayoutGrid key={size.value} name={size.label} columns="subgrid" gap={32}>
                            {buttonGroupStates.map((state) => (
                                <LayoutGrid key={`${size.value}-${state}`} name={state} columns="subgrid" gap={24}>
                                    {buttonGroupFillModes.map((fillMode) => (
                                        <LayoutGrid
                                            key={fillMode.value}
                                            name={fillMode.label}
                                            columns="subgrid"
                                            columnSpan={buttonGroupContents.length * buttonGroupPositions.length}
                                            gap={16}
                                        >
                                            <LayoutGrid name="Content" columns="subgrid" gap={24}>
                                                {buttonGroupContents.map((content) => (
                                                    <LayoutGrid
                                                        key={content.value}
                                                        name={content.label}
                                                        columns="subgrid"
                                                        columnSpan={buttonGroupPositions.length}
                                                        gap={12}
                                                    >
                                                        <LayoutGrid
                                                            name="Positions"
                                                            columns="subgrid"
                                                            gap={12}
                                                            style={{ columnGap: 12 }}
                                                        >
                                                            {buttonGroupPositions.map((position) => (
                                                                <Example key={position.value} label={position.value}>
                                                                    <ButtonGroupButtonExample
                                                                        size={size}
                                                                        fillMode={fillMode}
                                                                        content={content}
                                                                        state={state}
                                                                        position={position}
                                                                        setName="ButtonGroup Buttons"
                                                                        variant={
                                                                            `Size=${size.label}, Fill Mode=${fillMode.label}, ` +
                                                                            `Position=${position.value}, Content=${content.label}, State=${state}`
                                                                        }
                                                                    />
                                                                </Example>
                                                            ))}
                                                        </LayoutGrid>
                                                    </LayoutGrid>
                                                ))}
                                            </LayoutGrid>
                                        </LayoutGrid>
                                    ))}
                                </LayoutGrid>
                            ))}
                        </LayoutGrid>
                    ))}
                </ComponentSet>

                <Row name="Base and complete groups" gap={96}>
                    <ComponentSet name="_Base ButtonGroup Buttons" layout="grid" columns={3} gap={32}>
                        {buttonGroupSizes.map((size) => (
                            <Column key={size.value} name={size.label} gap={16}>
                                <Row name="Positions" gap={24}>
                                    {buttonGroupPositions.map((position) => (
                                        <Example key={position.value} label={position.value}>
                                            <ButtonGroupButtonExample
                                                size={size}
                                                fillMode={buttonGroupFillModes[0]}
                                                content={buttonGroupContents[0]}
                                                state="Normal"
                                                position={position}
                                                setName="_Base ButtonGroup Buttons"
                                                variant={`Size=${size.label}, Position=${position.value}`}
                                            />
                                        </Example>
                                    ))}
                                </Row>
                            </Column>
                        ))}
                    </ComponentSet>

                    <ComponentSet name="ButtonGroup" layout="grid" columns={3} gap={32}>
                        {buttonGroupSizes.map((size) => (
                            <Column key={size.value} name={size.label} gap={16}>
                                <Row name="Fill modes" gap={24}>
                                    {buttonGroupFillModes.map((fillMode) => (
                                        <Example key={fillMode.value} label={fillMode.label}>
                                            {renderButtonGroupExample(size, fillMode)}
                                        </Example>
                                    ))}
                                </Row>
                            </Column>
                        ))}
                    </ComponentSet>
                </Row>
            </Column>
        </Page>
    );
}
