import { Chip } from '../../../src/chip/chip.spec';
import { ChipAction } from '../../../src/chip/chip-action';
import { Checkbox } from '../../../src/checkbox/checkbox.spec';
import { MultiSelectTree } from '../../../src/multiselecttree/multiselecttree.spec';
import { Treeview } from '../../../src/treeview/treeview.spec';
import { TreeviewGroup } from '../../../src/treeview/treeview-group';
import { TreeviewItem } from '../../../src/treeview/treeview-item.spec';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';
import './multiselecttree.css';

const sizes = [
    { label: 'Medium', value: 'medium', expandedWidth: 217 },
    { label: 'Small', value: 'small', expandedWidth: 213 },
    { label: 'Large', value: 'large', expandedWidth: 239 },
] as const;

const fillModes = [
    { label: 'Solid', value: 'solid' },
    { label: 'Outline', value: 'outline' },
    { label: 'Flat', value: 'flat' },
] as const;

const regularStates = [
    'Disabled',
    'Placeholder',
    'Invalid Focus',
    'Invalid',
    'Focus',
    'Hover',
    'Normal',
] as const;

function popupContent(treeviewId: string) {
    return (
        <Treeview id={treeviewId} size="medium">
            <TreeviewItem
                aria-label="Furniture"
                expanded
                content={
                    <>
                        <Checkbox indeterminate aria-label="Furniture" tabIndex={-1} />
                        <span>Furniture</span>
                    </>
                }
            >
                <TreeviewGroup>
                    <TreeviewItem text="Tables & Chairs" showCheckbox checked />
                    <TreeviewItem text="Sofas" showCheckbox />
                    <TreeviewItem text="Occasional Furniture" showCheckbox />
                </TreeviewGroup>
            </TreeviewItem>
            <TreeviewItem text="Decor" showCheckbox hasChildren />
        </Treeview>
    );
}

function renderVariant(
    size: typeof sizes[number],
    fillMode: typeof fillModes[number],
    state: typeof regularStates[number] | 'Expanded',
) {
    const expanded = state === 'Expanded';
    const stateKey = state.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const controlId = `mst-${size.value}-${fillMode.value}-${stateKey}`;
    const treeviewId = `${controlId}-tree`;
    const expandedFocus = expanded && (size.label !== 'Medium' || fillMode.label === 'Solid');

    return (
        <div
            data-figma-component="MultiSelectTree"
            data-figma-variant={`Size=${size.label}, Fill Mode=${fillMode.label}, State=${state}`}
        >
            <MultiSelectTree
                id={controlId}
                treeviewId={treeviewId}
                aria-label="Select items"
                size={size.value}
                fillMode={fillMode.value}
                style={{ width: expanded ? size.expandedWidth : 174 }}
                hover={state === 'Hover'}
                focus={state === 'Focus' || state === 'Invalid Focus' || expandedFocus}
                invalid={state === 'Invalid' || state === 'Invalid Focus'}
                disabled={state === 'Disabled'}
                placeholder={state === 'Placeholder' ? 'Placeholder' : undefined}
                tags={expanded ? (
                    <Chip
                        text="Tables & Chairs"
                        size={size.value}
                        fillMode="solid"
                        themeColor="base"
                        role="option"
                        aria-selected="true"
                        actions={<ChipAction type="remove" />}
                    />
                ) : undefined}
                opened={expanded}
                popup={expanded ? popupContent(treeviewId) : undefined}
            />
        </div>
    );
}

export default function MultiSelectTreeFigmaPage() {
    return (
        <Page name="MultiSelectTree page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    aria-hidden="true"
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
                    <h1>MultiSelectTree</h1>
                    <p>
                        MultiSelectTrees allow the users to select multiple items from a hierarchical tree structure.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet
                name="MultiSelectTree"
                layout="grid"
                columns={fillModes.length}
                gap={48}
                style={{ columnGap: 32 }}
            >
                {sizes.map((size) => (
                    <Frame
                        key={size.label}
                        name={`${size.label} variants`}
                        layout="grid"
                        columns="subgrid"
                        gap={32}
                    >
                        <LayoutGrid
                            name={`${size.label} states`}
                            columns="subgrid"
                            gap={32}
                            style={{ justifyItems: 'start' }}
                        >
                            {fillModes.map((fillMode) => (
                                <Column
                                    key={fillMode.label}
                                    name={`${size.label} ${fillMode.label} states`}
                                    gap={20}
                                >
                                    {regularStates.map((state) => (
                                        <Example
                                            key={state}
                                            label={`${size.label} / ${fillMode.label} / ${state}`}
                                        >
                                            {renderVariant(size, fillMode, state)}
                                        </Example>
                                    ))}
                                </Column>
                            ))}
                        </LayoutGrid>

                        <LayoutGrid
                            name={`${size.label} expanded variants`}
                            columns="subgrid"
                            gap={32}
                            style={{ justifyItems: 'start' }}
                        >
                            {fillModes.map((fillMode) => (
                                <Example
                                    key={fillMode.label}
                                    label={`${size.label} / ${fillMode.label} / Expanded`}
                                >
                                    {renderVariant(size, fillMode, 'Expanded')}
                                </Example>
                            ))}
                        </LayoutGrid>
                    </Frame>
                ))}
            </ComponentSet>
        </Page>
    );
}
