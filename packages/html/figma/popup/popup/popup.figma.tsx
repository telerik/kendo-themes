import { Icon } from '../../../src/icon';
import { List, ListContent, ListGroupItem, ListItem, ListUl } from '../../../src/list';
import { Popup } from '../../../src/popup';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const sizes = [
    { value: 'medium', label: 'Medium', width: 240 },
    { value: 'small', label: 'Small', width: 240 },
    { value: 'large', label: 'Large', width: 260 },
] as const;

const variants = [ false, true ].flatMap(grouping =>
    sizes.map(size => ({ ...size, grouping }))
);

function listItems(grouping: boolean) {
    const items = Array.from({ length: 5 }, (_, index) => (
        <ListItem key={`item-${index + 1}`}>
            List Item
        </ListItem>
    ));

    if (grouping) {
        items.splice(3, 0, (
            <ListGroupItem key="group">
                Group
            </ListGroupItem>
        ));
    }

    return items;
}

export default function PopupFigmaPage() {
    return (
        <Page name="Popup page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Column gap={24}>
                    <h1>Popup</h1>
                    <p>Popups show their content next to a specific anchor component upon user interaction.</p>
                    <a
                        href="https://www.telerik.com/kendo-react-ui/components/popup"
                        data-figma-name="Documentation"
                        data-figma-color="--kendo-color-secondary"
                        data-figma-sizing="hug,hug"
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: 8,
                            height: 28,
                            fontSize: 20,
                            lineHeight: '28px',
                            textTransform: 'uppercase',
                            textDecoration: 'underline',
                            color: 'var(--kendo-color-secondary)',
                        }}
                    >
                        <Icon
                            icon="hyperlink-open"
                            size="small"
                            data-figma-name="Icon"
                            aria-hidden="true"
                            style={{ width: 24, height: 24 }}
                        />
                        <span data-figma-name="Label" data-figma-text="DOCUMENTATION">DOCUMENTATION</span>
                    </a>
                </Column>
                <Frame
                    name="Header illustration placeholder"
                    style={{
                        width: 497,
                        height: 266,
                        backgroundColor: 'var(--kendo-color-base)',
                        borderRadius: 24,
                    }}
                />
            </PageHeader>

            <ComponentSet name="Popup">
                <Example label="Popup With No Data">
                    <Popup
                        data-figma-component="Popup"
                        containerClassName="k-animation-container-relative"
                        style={{ width: 200, height: 100, alignItems: 'center', justifyContent: 'center' }}
                    >
                        <div data-figma-name="👇Insert content here" data-figma-slot="👇Insert content here">
                            <span data-figma-text="Popup Text" data-figma-name="👇 Insert Content Here">👇 Insert Content Here</span>
                        </div>
                    </Popup>
                </Example>
            </ComponentSet>

            <ComponentSet name="Popup List">
                <LayoutGrid columns={3} gap={24}>
                    {variants.map(({ value, label, width, grouping }) => (
                        <Example
                            key={`${value}-${grouping}`}
                            label={`Size=${label}, Grouping=${grouping}`}
                        >
                            <Popup
                                data-figma-component="Popup List"
                                data-figma-variant={`Size=${label}, Grouping=${grouping}`}
                                className="k-list-container"
                                containerClassName="k-animation-container-relative"
                                style={{ width }}
                            >
                                <List size={value}>
                                    <ListContent grouping>
                                        <ListUl data-figma-name="List" data-figma-slot="List">
                                            {listItems(grouping)}
                                        </ListUl>
                                    </ListContent>
                                </List>
                            </Popup>
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>
        </Page>
    );
}
