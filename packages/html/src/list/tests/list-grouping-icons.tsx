import { List, ListItem, ListGroupItem, ListContent, ListUl } from '../../list';

const style = `
    #test-area {
        grid-template-columns: 120px repeat(4, 1fr);
    }

    .k-virtual-list .k-list-item,
    .k-virtual-list .k-list-group-item {
        position: relative;
    }

    section {
        outline: 1px dotted;
    }
`;

type Variant = {
    title: string;
    groupIcons: [string?, string?];
    itemIcons: [string?, string?, string?, string?];
};

const variants: Variant[] = [
    { title: 'Item icons', groupIcons: [], itemIcons: [ 'folder', 'file', 'image', 'gear' ] },
    { title: 'Group icons', groupIcons: [ 'folder', 'gear' ], itemIcons: [] },
    { title: 'Item and group icons', groupIcons: [ 'folder', 'gear' ], itemIcons: [ 'folder', 'file', 'image', 'gear' ] },
    { title: 'Partial icons', groupIcons: [ undefined, 'gear' ], itemIcons: [ 'folder' ] }
];

const rows = [
    { title: 'Default', props: {} },
    { title: 'RTL', props: {}, dir: 'rtl' },
    { title: 'Small', props: { size: 'small' } },
    { title: 'Large', props: { size: 'large' } },
    { title: 'Virtualization', props: { virtualization: true } }
];

const GroupedList = ({ groupIcons, itemIcons, virtualization, ...other }: Omit<Variant, 'title'> & { virtualization?: boolean, [key: string]: any }) => (
    <List virtualization={virtualization} {...other}>
        <ListContent grouping virtualization={virtualization}>
            <ListUl>
                <ListGroupItem groupIconName={groupIcons[0]}>Group 1</ListGroupItem>
                <ListItem iconName={itemIcons[0]}>List item 1.1</ListItem>
                <ListItem iconName={itemIcons[1]} description="Description">List item 1.2</ListItem>
            </ListUl>
            <ListUl>
                <ListGroupItem groupIconName={groupIcons[1]}>Group 2</ListGroupItem>
                <ListItem iconName={itemIcons[2]}>List item 2.1</ListItem>
                <ListItem iconName={itemIcons[3]}>List item 2.2</ListItem>
            </ListUl>
        </ListContent>
    </List>
);

export default () => (
    <>
        <style>{style}</style>
        <div id="test-area" className="k-d-grid">
            <span></span>
            {variants.map((variant) => <span key={variant.title}>{variant.title}</span>)}

            {rows.map((row) => (
                <>
                    <span>{row.title}</span>
                    {variants.map((variant) => (
                        <section key={`${row.title}-${variant.title}`} dir={row.dir}>
                            <GroupedList groupIcons={variant.groupIcons} itemIcons={variant.itemIcons} {...row.props} />
                        </section>
                    ))}
                </>
            ))}
        </div>
    </>
);
