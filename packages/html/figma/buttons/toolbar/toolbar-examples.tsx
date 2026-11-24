import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { MenuList, MenuListItem, MenuSeparator } from '../../../src/menu';
import { Popup } from '../../../src/popup';
import { SplitButton } from '../../../src/split-button';
import { Toolbar, ToolbarSeparator } from '../../../src/toolbar';

export const toolbarSizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

export const toolbarFillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

export const overflowButtonStates = [
    { value: 'normal', label: 'Normal' },
    { value: 'hover', label: 'Hover' },
    { value: 'active', label: 'Active' },
    { value: 'selected', label: 'Selected' },
    { value: 'focus', label: 'Focus' },
    { value: 'disabled', label: 'Disabled' },
] as const;

type ToolbarSize = typeof toolbarSizes[number]['value'];
type ToolbarFillMode = typeof toolbarFillModes[number]['value'];
type OverflowButtonState = typeof overflowButtonStates[number]['value'];

function renderAlignmentGroup(size: ToolbarSize, fillMode: ToolbarFillMode) {
    return (
        <ButtonGroup fillMode={fillMode} data-figma-name="Alignment">
            <Button size={size} fillMode={fillMode} icon="align-left" aria-label="Align left" className="k-group-start" data-figma-name="Align Left" />
            <Button size={size} fillMode={fillMode} icon="align-center" aria-label="Align center" data-figma-name="Align Center" />
            <Button size={size} fillMode={fillMode} icon="align-right" aria-label="Align right" data-figma-name="Align Right" />
            <Button size={size} fillMode={fillMode} icon="align-justify" aria-label="Justify" className="k-group-end" data-figma-name="Justify" />
        </ButtonGroup>
    );
}

function renderToolbarCommands(size: ToolbarSize, fillMode: ToolbarFillMode) {
    return (
        <>
            <SplitButton size={size} fillMode={fillMode} text="Insert" className="k-toolbar-split-button" data-figma-name="Insert" />
            <ToolbarSeparator className="k-toolbar-button-separator" />
            <Button size={size} fillMode={fillMode} icon="cut" className="k-toolbar-button" data-figma-name="Cut">Cut</Button>
            <Button size={size} fillMode={fillMode} icon="copy" className="k-toolbar-button" data-figma-name="Copy">Copy</Button>
            <Button size={size} fillMode={fillMode} icon="clipboard" className="k-toolbar-button" data-figma-name="Paste">Paste</Button>
        </>
    );
}

export function renderToolbar(size: ToolbarSize, fillMode: ToolbarFillMode, sizeLabel: string, fillModeLabel: string) {
    return (
        <Toolbar
            size={size}
            fillMode={fillMode}
            style={{ width: 800 }}
            data-figma-component="Toolbar"
            data-figma-component-part=".k-toolbar"
            data-figma-variant={`Size=${sizeLabel}, Fill Mode=${fillModeLabel}`}
        >
            {renderAlignmentGroup(size, fillMode)}
            <span className="k-toolbar-spacer" aria-hidden="true" />
            {renderToolbarCommands(size, fillMode)}
        </Toolbar>
    );
}

export function renderOverflowButton(state: OverflowButtonState, stateLabel: string) {
    return (
        <Button
            data-figma-component="Overflow Button"
            data-figma-name="Overflow Button"
            data-figma-variant={`State=${stateLabel}`}
            icon="more-vertical"
            className="k-toolbar-overflow-button"
            fillMode="flat"
            size="medium"
            aria-label="More options"
            aria-haspopup="menu"
            aria-expanded={state === 'selected'}
            hover={state === 'hover'}
            active={state === 'active'}
            selected={state === 'selected'}
            focus={state === 'focus'}
            disabled={state === 'disabled'}
        />
    );
}

function overflowItems() {
    return (
        <>
            <MenuListItem text="Align Left" />
            <MenuListItem text="Align Center" />
            <MenuListItem text="Align Right" />
            <MenuListItem text="Justify" />
            <MenuSeparator />
            <MenuListItem text="Paste" />
            <MenuListItem text="Keep Text Only" />
            <MenuListItem text="Paste As HTML" />
            <MenuListItem text="Paste Markdown" />
            <MenuListItem text="Set Default Paste" />
        </>
    );
}

export function renderOverflowList(id?: string) {
    return (
        <Popup
            className="k-menu-popup"
            containerClassName="k-animation-container-relative"
            animationStyle={{ width: 216 }}
            data-figma-name={id ? undefined : 'Menu Popup'}
        >
            <MenuList id={id} aria-label={id ? 'More options' : 'Overflow list'}>
                {overflowItems()}
            </MenuList>
        </Popup>
    );
}

export function renderResponsiveToolbar() {
    return (
        <Toolbar
            resizable
            size="medium"
            style={{ width: 513 }}
            data-figma-component="Responsive Toolbar"
            data-figma-component-part=".k-toolbar"
        >
            <>
                <ButtonGroup className="k-toolbar-button-group" data-figma-name="Text Formatting">
                    <Button size="medium" icon="undo" aria-label="Undo" className="k-group-start" data-figma-name="Undo" />
                    <Button size="medium" icon="redo" aria-label="Redo" className="k-group-end" data-figma-name="Redo" />
                </ButtonGroup>
                <ToolbarSeparator className="k-toolbar-button-separator" />
                <ButtonGroup className="k-toolbar-button-group" data-figma-name="Text Formatting">
                    <Button size="medium" icon="bold" aria-label="Bold" selected aria-pressed="true" className="k-group-start" data-figma-name="Bold" />
                    <Button size="medium" icon="italic" aria-label="Italic" aria-pressed="false" data-figma-name="Italic" />
                    <Button size="medium" icon="underline" aria-label="Underline" aria-pressed="false" className="k-group-end" data-figma-name="Underline" />
                </ButtonGroup>
                <ToolbarSeparator className="k-toolbar-button-separator" />
                <ButtonGroup
                    fillMode="solid"
                    className="k-toolbar-button-group"
                    data-figma-name="Alignment"
                    data-figma-hidden=""
                    aria-hidden="true"
                >
                    <Button size="medium" fillMode="solid" icon="align-left" aria-label="Align left" className="k-group-start" data-figma-name="Align Left">Left</Button>
                    <Button size="medium" fillMode="solid" icon="align-center" aria-label="Align center" data-figma-name="Align Center">Center</Button>
                    <Button size="medium" fillMode="solid" icon="align-right" aria-label="Align right" data-figma-name="Align Right">Right</Button>
                    <Button size="medium" fillMode="solid" icon="align-justify" aria-label="Justify" className="k-group-end" data-figma-name="Justify">Justify</Button>
                </ButtonGroup>
                <div data-figma-name="Separator" data-figma-hidden="" aria-hidden="true">
                    <ToolbarSeparator className="k-toolbar-button-separator" />
                </div>
                <SplitButton
                    size="medium"
                    fillMode="solid"
                    text="Insert"
                    className="k-toolbar-split-button"
                    data-figma-name="SplitButton"
                    data-figma-hidden=""
                    aria-hidden="true"
                />
            </>
            <span className="k-toolbar-spacer" aria-hidden="true" />
            <Button
                size="medium"
                fillMode="flat"
                icon="more-vertical"
                className="k-toolbar-overflow-button"
                selected
                aria-label="More options"
                aria-haspopup="menu"
                aria-expanded="true"
                aria-controls="responsive-overflow-list"
                data-figma-name="Overflow Button"
            />
        </Toolbar>
    );
}

export function renderResponsiveOverflowList() {
    return (
        <div
            data-fk-toolbar-popup=""
            data-figma-name="Responsive Popup Host"
            style={{ position: 'relative', width: 216 }}
        >
            {renderOverflowList('responsive-overflow-list')}
        </div>
    );
}
