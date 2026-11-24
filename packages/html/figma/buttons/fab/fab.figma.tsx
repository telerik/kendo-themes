import { FloatingActionButton, FloatingActionButtonItems } from '../../../src/fab';
import {
    buttonPositions,
    fabContents,
    fabShapes,
    fabSizes,
    fabStates,
    itemStates,
    labelPositions,
    renderCollapsedFab,
    renderExpandedItems,
    renderLabelPositionItem,
    renderSpeedDialItem,
} from './fab-examples';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

export default function FabFigmaPage() {
    return (
        <Page name="FloatingActionButton page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    style={{
                        width: 497,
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
                    <h1>FloatingActionButton</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/buttons/floatingactionbutton">
                        Documentation
                    </a>
                    <p>
                        FloatingActionButtons display textual or visual content to indicate the primary
                        or most common action on a page.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet
                name="FloatingActionButton / Collapsed"
                layout="grid"
                columns={6}
                gap={32}
                style={{ columnGap: 24 }}
            >
                {fabSizes.map(size => (
                    <Example
                        key={size.value}
                        label={size.label}
                        layout="grid"
                        columns="subgrid"
                        gap={16}
                    >
                        <LayoutGrid
                            name={`${size.label} shape variants`}
                            columns="subgrid"
                            gap={24}
                        >
                            {fabShapes.map(shape => (
                                <Example
                                    key={shape.label}
                                    label={shape.label}
                                    layout="grid"
                                    columns="subgrid"
                                    columnSpan={2}
                                    gap={12}
                                >
                                    <LayoutGrid
                                        name={`${shape.label} content variants`}
                                        columns="subgrid"
                                        gap={16}
                                    >
                                        {fabContents.map(content => (
                                            <Example
                                                key={content}
                                                label={content}
                                                layout="grid"
                                                columns="subgrid"
                                                columnSpan={1}
                                                gap={12}
                                            >
                                                <Column name={`${content} state variants`} gap={12}>
                                                    {fabStates.map(state => (
                                                        <Example key={state.label} label={state.label} gap={6}>
                                                            {renderCollapsedFab(size, shape, content, state)}
                                                        </Example>
                                                    ))}
                                                </Column>
                                            </Example>
                                        ))}
                                    </LayoutGrid>
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>

            <Row name="Expanded and speed dial examples" gap={64} align="start">
                <ComponentSet name="FloatingActionButton / Speed Dial Item" layout="column" gap={16}>
                    {itemStates.map(state => (
                        <Example key={state.label} label={state.label}>
                            <FloatingActionButtonItems
                                position="bottom"
                                style={{ paddingBlock: 0 }}
                            >
                                {renderSpeedDialItem(state)}
                            </FloatingActionButtonItems>
                        </Example>
                    ))}
                </ComponentSet>

                <ComponentSet name="FloatingActionButton / Expanded" layout="grid" columns={4} gap={24}>
                    {fabSizes.flatMap(size =>
                        buttonPositions.flatMap(buttonPosition =>
                            labelPositions.map(labelPosition => (
                                <Example
                                    key={`${size.value}-${buttonPosition.label}-${labelPosition.label}`}
                                    label={`${size.label} / ${buttonPosition.label} / ${labelPosition.label}`}
                                    gap={12}
                                >
                                    <Frame
                                        name="Expanded FloatingActionButton variant"
                                        gap={0}
                                        align={labelPosition.label === 'Left' ? 'flex-end' : 'flex-start'}
                                        data-figma-component="FloatingActionButton / Expanded"
                                        data-figma-variant={`Size=${size.label}, Button Position=${buttonPosition.label}, Label Position=${labelPosition.label}`}
                                    >
                                        {buttonPosition.itemsPosition === 'top' && (
                                            <div
                                                className="k-fab-popup k-popup k-popup-transparent"
                                                data-figma-name="Popup"
                                            >
                                                <FloatingActionButtonItems position="top">
                                                    {renderExpandedItems(labelPosition.align)}
                                                </FloatingActionButtonItems>
                                            </div>
                                        )}
                                        <FloatingActionButton
                                            data-figma-name="_Base Floating Action Button"
                                            data-figma-instance="_Base Floating Action Button"
                                            size={size.value}
                                            rounded="full"
                                            icon="star"
                                            active
                                            aria-expanded="true"
                                        />
                                        {buttonPosition.itemsPosition === 'bottom' && (
                                            <div
                                                className="k-fab-popup k-popup k-popup-transparent"
                                                data-figma-name="Popup"
                                            >
                                                <FloatingActionButtonItems position="bottom">
                                                    {renderExpandedItems(labelPosition.align)}
                                                </FloatingActionButtonItems>
                                            </div>
                                        )}
                                    </Frame>
                                </Example>
                            ))
                        ),
                    )}
                </ComponentSet>
            </Row>

            <Row name="Base examples" gap={64} align="start">
                <ComponentSet name="_Base Label Position" layout="row" gap={24}>
                    {labelPositions.map(position => (
                        <Example key={position.label} label={`Label Position=${position.label}`}>
                            <FloatingActionButtonItems
                                position="bottom"
                                style={{ paddingBlock: 0 }}
                            >
                                {renderLabelPositionItem(position)}
                            </FloatingActionButtonItems>
                        </Example>
                    ))}
                </ComponentSet>

                <Example label="_Base Floating Action Button">
                    <FloatingActionButton
                        data-figma-component="_Base Floating Action Button"
                        data-figma-name="_Base Floating Action Button"
                        icon="star"
                        text="Action"
                    />
                </Example>
            </Row>
        </Page>
    );
}
