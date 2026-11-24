import type { ReactNode } from 'react';
import { List, ListContent, ListGroupItem, ListItem, ListUl } from '../../../src/list';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const sizes = [
    [ 'medium', 'Medium' ],
    [ 'small', 'Small' ],
    [ 'large', 'Large' ],
] as const;

const states = [
    [ 'Normal', {} ],
    [ 'Hover', { hover: true } ],
    [ 'Focus', { focus: true } ],
    [ 'Selected', { selected: true } ],
    [ 'Disabled', { disabled: true } ],
] as const;

function SizedList({ size, children }: { size: typeof sizes[number][0]; children: ReactNode }) {
    return (
        <List size={size} style={{ width: 240 }}>
            <ListContent grouping>
                <ListUl>{children}</ListUl>
            </ListContent>
        </List>
    );
}

export default function ListPage() {
    return (
        <Page name="List page" gap={96}>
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
                    <h1>List</h1>
                    <a href="https://www.telerik.com/kendo-react-ui/components/dropdowns/">
                        Documentation
                    </a>
                    <p>
                        The List building blocks provide grouped and selectable option rows for
                        Kendo UI dropdown components.
                    </p>
                </Column>
            </PageHeader>

            <ComponentSet name="List Item">
                <LayoutGrid name="List Item sizes" columns={3} gap={48}>
                    {sizes.map(([ size, sizeLabel ]) => (
                        <Example key={size} label={sizeLabel}>
                            <SizedList size={size}>
                                {states.map(([ state, props ]) => (
                                    <ListItem
                                        key={state}
                                        {...props}
                                        data-figma-component="List Item"
                                        data-figma-variant={`Size=${sizeLabel}, State=${state}`}
                                    >
                                        List Item
                                    </ListItem>
                                ))}
                            </SizedList>
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <ComponentSet name="List Group Item">
                <LayoutGrid name="List Group Item sizes" columns={3} gap={48}>
                    {sizes.map(([ size, sizeLabel ]) => (
                        <Example key={size} label={sizeLabel}>
                            <SizedList size={size}>
                                <ListGroupItem
                                    data-figma-component="List Group Item"
                                    data-figma-variant={`Size=${sizeLabel}`}
                                >
                                    Group
                                </ListGroupItem>
                            </SizedList>
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>
        </Page>
    );
}
