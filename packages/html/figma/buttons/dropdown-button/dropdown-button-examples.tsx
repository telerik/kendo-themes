import { MenuList, MenuListItem } from '../../../src/menu';
import { Popup } from '../../../src/popup';

type MenuSize = 'small' | 'medium' | 'large';

const menuItems = [ 'My Profile', 'Friend Requests', 'Account Settings', 'Support', 'Log Out' ];

export function DropDownButtonPopup({ id, size }: { id: string; size: MenuSize }) {
    return (
        <Popup
            className="k-menu-popup"
            containerClassName="k-animation-container-relative"
            data-figma-name="Menu Popup"
        >
            <MenuList
                id={id}
                size={size}
                role="list"
                data-figma-name="Menu Popup Slot"
                data-figma-slot="Menu Popup Slot"
            >
                {menuItems.map((text) => (
                    <MenuListItem
                        key={text}
                        text={text}
                        role="listitem"
                        data-figma-name="Menu Item"
                    />
                ))}
            </MenuList>
        </Popup>
    );
}
