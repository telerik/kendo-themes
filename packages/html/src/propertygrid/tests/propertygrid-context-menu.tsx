import { ContextMenuNormal } from "../../context-menu";
import { MenuListItem, MenuSeparator } from "../../menu";
import { Popup } from "../../popup";

export default () => (
    <div id="test-area" className="k-d-flex k-gap-6">
        <Popup className="k-menu-popup k-context-menu-popup" containerClassName="k-animation-container-relative">
            <ContextMenuNormal>
                <MenuListItem text="Copy" icon="copy" disabled />
                <MenuListItem text="Copy Name" icon="file-txt" />
                <MenuListItem text="Copy Declaration" icon="file-data" />
                <MenuSeparator />
                <MenuListItem text="Reset" icon="arrow-rotate-ccw" disabled />
                <MenuSeparator />
                <MenuListItem text="Resize Column" icon="arrows-left-right" />
                <MenuSeparator />
                <MenuListItem text="Expand Item" icon="folder-open" disabled />
                <MenuListItem text="Collapse Item" icon="folder" />
            </ContextMenuNormal>
        </Popup>
    </div>
);
