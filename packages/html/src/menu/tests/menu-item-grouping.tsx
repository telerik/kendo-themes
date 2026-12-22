import { MenuList, MenuListItem, MenuGroupHeader, MenuSeparator } from "..";
import { Popup } from "../../popup";

const style = `
    #test-area {
        grid-template-columns: 120px repeat(4, 1fr);
    }
    .k-animation-container {
        position: relative;
    }
`;

type Variant = {
    title: string;
    groupIcons: [string?, string?];
    itemIcons: [string?, string?, string?, string?];
};

const variants: Variant[] = [
    { title: "Item icons", groupIcons: [], itemIcons: [ "folder", "file", "image", "gear" ] },
    { title: "Group icons", groupIcons: [ "folder", "gear" ], itemIcons: [] },
    { title: "Item and group icons", groupIcons: [ "folder", "gear" ], itemIcons: [ "folder", "file", "image", "gear" ] },
    { title: "Partial icons", groupIcons: [ undefined, "gear" ], itemIcons: [ undefined, "folder" ] }
];

const rows = [
    { title: "Default", size: undefined },
    { title: "RTL", size: undefined, dir: "rtl" },
    { title: "Small", size: "small" },
    { title: "Large", size: "large" }
];

const GroupedMenu = ({ groupIcons, itemIcons, size, dir }: Variant & { size?: any, dir?: any }) => (
    <Popup className="k-menu-popup">
        <MenuList size={size}>
            <MenuGroupHeader groupIconName={groupIcons[0]}>Group 1</MenuGroupHeader>
            <MenuListItem icon={itemIcons[0]} text="Sub item 1.1"></MenuListItem>
            <MenuListItem icon={itemIcons[1]} text="Sub item 1.2" description="Description"></MenuListItem>
            <MenuSeparator></MenuSeparator>
            <MenuGroupHeader groupIconName={groupIcons[1]}>Group 2</MenuGroupHeader>
            <MenuListItem icon={itemIcons[2]} text="Sub item 2.1" showArrow dir={dir}></MenuListItem>
            <MenuListItem icon={itemIcons[3]} text="Sub item 2.2"></MenuListItem>
        </MenuList>
    </Popup>
);

export default () => (
  <>
    <style>{style}</style>
    <div id="test-area" className="k-d-grid">

      <span></span>
      <span>Normal</span>
      <span>Icons after text</span>
      <span>Nested group with icons</span>
      <span></span>

      <span>Default</span>

      <Popup className="k-menu-popup">
        <MenuList>
          <MenuGroupHeader>Group 1</MenuGroupHeader>
          <MenuListItem text="Sub item 1.1"></MenuListItem>
          <MenuListItem text="Sub item 1.2"></MenuListItem>
          <MenuSeparator></MenuSeparator>
          <MenuGroupHeader>Group 2</MenuGroupHeader>
          <MenuListItem text="Sub item 2.1"></MenuListItem>
          <MenuListItem text="Sub item 2.2"></MenuListItem>
        </MenuList>
      </Popup>

      <Popup className="k-menu-popup">
        <MenuList>
          <MenuGroupHeader>Group 1</MenuGroupHeader>
          <MenuListItem icon="folder" iconPosition="after" text="Sub item 1.1"></MenuListItem>
          <MenuListItem text="Sub item 1.2"></MenuListItem>
        </MenuList>
      </Popup>

      <Popup className="k-menu-popup">
        <MenuList>
          <MenuGroupHeader>Group 1</MenuGroupHeader>
          <MenuListItem text="Sub item 1.1" showArrow expanded>
            <MenuList>
              <MenuGroupHeader groupIconName="gear">Nested group</MenuGroupHeader>
              <MenuListItem icon="folder" text="Nested item 1"></MenuListItem>
              <MenuListItem text="Nested item 2"></MenuListItem>
            </MenuList>
          </MenuListItem>
          <MenuListItem text="Sub item 1.2"></MenuListItem>
        </MenuList>
      </Popup>

      <span></span>

      <span></span>
      {variants.map((variant) => <span key={variant.title}>{variant.title}</span>)}

      {rows.map((row) => (
        <>
          <span>{row.title}</span>
          {variants.map((variant) => (
            <section key={`${row.title}-${variant.title}`} dir={row.dir}>
              <GroupedMenu {...variant} size={row.size} dir={row.dir} />
            </section>
          ))}
        </>
      ))}
    </div>
  </>
);
