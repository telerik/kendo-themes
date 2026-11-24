import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';

export const buttonSizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
    { value: 'xsmall', label: 'Extra Small' },
] as const;

export const buttonFillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

export const buttonThemeColors = [
    { value: 'base', label: 'Base' },
    { value: 'primary', label: 'Primary' },
    { value: 'secondary', label: 'Secondary' },
    { value: 'tertiary', label: 'Tertiary' },
    { value: 'success', label: 'Success' },
    { value: 'warning', label: 'Warning' },
    { value: 'error', label: 'Error' },
    { value: 'info', label: 'Info' },
    { value: 'inverse', label: 'Inverse' },
] as const;

export const buttonStates = [
    'Normal',
    'Hover',
    'Active',
    'Selected',
    'Focus',
    'Disabled',
] as const;

export type ButtonSize = typeof buttonSizes[number];
export type ButtonFillMode = typeof buttonFillModes[number];
export type ButtonThemeColor = typeof buttonThemeColors[number];
export type ButtonState = typeof buttonStates[number];
export type ButtonContent = 'Icon & Text' | 'Icon Only';

function buttonIcon(name: string, iconOnly: boolean) {
    return (
        <span
            data-figma-name={iconOnly ? 'Icon' : name}
            data-figma-bool="Show Icon"
            data-figma-sizing={iconOnly ? 'hug,hug' : 'fixed,fixed'}
            style={iconOnly ? { display: 'contents' } : {
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
                width: 16,
                height: 16,
            }}
        >
            <Icon
                icon="star"
                className="k-button-icon"
                data-figma-name="star"
                data-figma-instance="star"
                data-figma-instance-variant="Style=Outline"
                data-figma-swap="Instance"
            />
        </span>
    );
}

function buttonStateProps(state: ButtonState) {
    return {
        hover: state === 'Hover',
        active: state === 'Active',
        selected: state === 'Selected',
        focus: state === 'Focus',
        disabled: state === 'Disabled',
    };
}

export function renderButtonVariant(
    size: ButtonSize,
    fillMode: ButtonFillMode,
    themeColor: ButtonThemeColor,
    state: ButtonState,
    content: ButtonContent,
) {
    const iconOnly = content === 'Icon Only';

    return (
        <Button
            data-figma-component="Button"
            data-figma-variant={`Size=${size.label}, Fill Mode=${fillMode.label}, Theme Color=${themeColor.label}, Content=${content}, State=${state}`}
            size={size.value}
            fillMode={fillMode.value}
            themeColor={themeColor.value}
            variant={iconOnly ? 'icon-button' : undefined}
            aria-label={iconOnly ? 'Button' : undefined}
            icon={buttonIcon(size.value === 'medium' ? 'Icon Before' : 'Icon', iconOnly)}
            text={iconOnly ? undefined : 'Button'}
            {...buttonStateProps(state)}
        />
    );
}

export function renderBaseButton(size: ButtonSize) {
    return (
        <Button
            data-figma-component="_Base Button"
            data-figma-name="_Base Button"
            data-figma-variant={`Size=${size.label}`}
            size={size.value}
            fillMode="solid"
            themeColor="base"
            icon={buttonIcon(size.value === 'medium' ? 'Icon Before' : 'Icon', false)}
            text="Button"
        />
    );
}
