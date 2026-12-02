import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { MenuList, MenuListItem } from '../../../src/menu';
import { Popup } from '../../../src/popup';
import { SplitButton } from '../../../src/split-button';

export const buttonSizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

export const buttonStates = [
    { value: 'normal', label: 'Normal', props: {} },
    { value: 'hover', label: 'Hover', props: { hover: true } },
    { value: 'active', label: 'Active', props: { active: true } },
    { value: 'focus', label: 'Focus', props: { focus: true } },
    { value: 'disabled', label: 'Disabled', props: { disabled: true } },
] as const;

export const splitButtonStates = [
    { value: 'Collapsed', label: 'Collapsed' },
    { value: 'Expanded', label: 'Expanded' },
] as const;

export const splitButtonActionSet = 'Split Button Action';

const buttonText = 'Split Button';
const menuItems = [ 'Keep Text Only', 'Paste HTML', 'Paste Markdown', 'Set Default Paste' ];

type Size = (typeof buttonSizes)[number];
type ButtonState = (typeof buttonStates)[number];

export function renderButtonExample(size: Size, state: ButtonState) {
    return (
        <ButtonGroup
            className="k-split-button"
            data-figma-name={splitButtonActionSet}
            data-figma-component={splitButtonActionSet}
            data-figma-variant={`Size=${size.label}, State=${state.label}`}
        >
            <Button
                className="k-group-start"
                data-figma-name="Button"
                data-figma-instance="ButtonGroup Buttons"
                data-figma-instance-variant={`Size=${size.label}, Fill Mode=Solid, Position=First, Content=Text, State=${state.label}`}
                size={size.value}
                fillMode="solid"
                themeColor="base"
                text={buttonText}
                {...state.props}
            />
            <Button
                className="k-split-button-arrow k-group-end"
                size={size.value}
                fillMode="solid"
                themeColor="base"
                icon="chevron-down"
                data-figma-hidden=""
                aria-hidden="true"
                tabIndex={-1}
                {...(state.value === 'disabled' ? { disabled: true } : {})}
            />
        </ButtonGroup>
    );
}

export function renderSplitExample(size: Size, state: ButtonState) {
    return (
        <ButtonGroup
            className="k-split-button"
            data-figma-name="Split"
            data-figma-component="Split"
            data-figma-variant={`Size=${size.label}, State=${state.label}`}
        >
            <Button
                className="k-group-start"
                size={size.value}
                fillMode="solid"
                themeColor="base"
                text={buttonText}
                data-figma-hidden=""
                aria-hidden="true"
                tabIndex={-1}
                {...(state.value === 'disabled' ? { disabled: true } : {})}
            />
            <Button
                className="k-split-button-arrow k-group-end"
                data-figma-name="Split"
                data-figma-instance="ButtonGroup Buttons"
                data-figma-instance-variant={`Size=${size.label}, Fill Mode=Solid, Position=Last, Content=Icon, State=${state.label}`}
                size={size.value}
                fillMode="solid"
                themeColor="base"
                icon="chevron-down"
                aria-label="Toggle dropdown"
                aria-expanded="false"
                tabIndex={-1}
                {...state.props}
            />
        </ButtonGroup>
    );
}

export function renderCollapsedSplitButton(size: Size) {
    return (
        <SplitButton
            data-figma-name="SplitButton"
            data-figma-component="SplitButton"
            data-figma-variant={`Size=${size.label}, State=Collapsed`}
            size={size.value}
            fillMode="solid"
            themeColor="base"
            text={buttonText}
        />
    );
}

export function renderExpandedSplitButtonControl(size: Size) {
    return (
        <div
            data-figma-name="SplitButton"
            data-figma-instance="SplitButton"
            data-figma-instance-variant={`Size=${size.label}, State=Collapsed`}
        >
            <ButtonGroup className="k-split-button">
                <Button
                    className="k-group-start"
                    data-figma-name="Button"
                    data-figma-instance={splitButtonActionSet}
                    data-figma-instance-variant={`Size=${size.label}, State=Normal`}
                    size={size.value}
                    fillMode="solid"
                    themeColor="base"
                    text={buttonText}
                />
                <Button
                    className="k-split-button-arrow k-group-end"
                    data-figma-name="Split"
                    data-figma-instance="Split"
                    data-figma-instance-variant={`Size=${size.label}, State=Focus`}
                    size={size.value}
                    fillMode="solid"
                    themeColor="base"
                    icon="chevron-down"
                    aria-label="Toggle dropdown"
                    aria-expanded="true"
                    tabIndex={-1}
                    focus
                />
            </ButtonGroup>
        </div>
    );
}

export function renderExpandedSplitButtonPopup(size: Size) {
    return (
        <Popup
            className="k-menu-popup"
            data-figma-name="Menu Popup"
            data-figma-instance="Menu Popup"
            data-figma-instance-variant={`Size=${size.label}`}
        >
            <MenuList
                size={size.value}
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
                        data-figma-instance="Menu Item"
                        data-figma-instance-variant={`Size=${size.label}, State=Normal`}
                        actions={
                            <span
                                data-figma-name="Context Frame"
                                data-figma-hidden=""
                                data-fk-preserve-hidden=""
                                aria-hidden="true"
                                style={{ position: 'absolute', visibility: 'hidden', pointerEvents: 'none' }}
                            >
                                <span
                                    data-figma-name="⌘C"
                                    data-figma-hidden=""
                                    data-fk-preserve-hidden=""
                                    aria-hidden="true"
                                >
                                    ⌘C
                                </span>
                            </span>
                        }
                    />
                ))}
            </MenuList>
        </Popup>
    );
}
