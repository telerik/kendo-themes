import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { Icon } from '../../../src/icon';

export const buttonGroupSizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

export const buttonGroupFillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

export const buttonGroupContents = [
    { value: 'Icon Text', label: 'Icon Text' },
    { value: 'Icon', label: 'Icon' },
] as const;

export const buttonGroupStates = [
    'Normal',
    'Hover',
    'Focus',
    'Active',
    'Selected',
    'Selected Focus',
    'Disabled',
] as const;

export const buttonGroupPositions = [
    { value: 'First', className: 'k-group-start' },
    { value: 'Middle', className: undefined },
    { value: 'Last', className: 'k-group-end' },
] as const;

type ButtonGroupSize = typeof buttonGroupSizes[number];
type ButtonGroupFillMode = typeof buttonGroupFillModes[number];
type ButtonGroupContent = typeof buttonGroupContents[number];
type ButtonGroupState = typeof buttonGroupStates[number];
type ButtonGroupPosition = typeof buttonGroupPositions[number];
type ButtonGroupSetName = 'ButtonGroup Buttons' | '_Base ButtonGroup Buttons';

function buttonGroupIcon(iconOnly: boolean) {
    return (
        <span
            data-figma-name="Icon"
            data-figma-bool="Show Icon"
            style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
                ...(!iconOnly && { width: 16, height: 16 }),
            }}
        >
            <Icon
                icon="star"
                className="k-button-icon"
                data-figma-name="star"
                data-figma-instance="star"
                data-figma-instance-variant="Style=Outline"
                data-figma-instance-part="svg"
                data-figma-swap="Instance"
            />
        </span>
    );
}

interface ButtonGroupButtonExampleProps {
    size: ButtonGroupSize;
    fillMode: ButtonGroupFillMode;
    content: ButtonGroupContent;
    state: ButtonGroupState;
    position: ButtonGroupPosition;
    setName: ButtonGroupSetName;
    variant: string;
}

export function ButtonGroupButtonExample({
    size,
    fillMode,
    content,
    state,
    position,
    setName,
    variant,
}: ButtonGroupButtonExampleProps) {
    const selected = state === 'Selected' || state === 'Selected Focus';
    const usesBase = setName === 'ButtonGroup Buttons';

    return (
        <ButtonGroup fillMode={fillMode.value}>
            {buttonGroupPositions.map((buttonPosition) => {
                const isTarget = buttonPosition.value === position.value;

                return (
                    <Button
                        key={buttonPosition.value}
                        className={buttonPosition.className}
                        size={size.value}
                        fillMode={fillMode.value}
                        icon={buttonGroupIcon(content.value === 'Icon')}
                        text={content.value === 'Icon Text' ? buttonPosition.value : undefined}
                        aria-label={content.value === 'Icon' ? buttonPosition.value : undefined}
                        hover={isTarget && state === 'Hover'}
                        focus={isTarget && (state === 'Focus' || state === 'Selected Focus')}
                        active={isTarget && state === 'Active'}
                        selected={isTarget && selected}
                        disabled={isTarget && state === 'Disabled'}
                        aria-pressed={isTarget && selected ? 'true' : undefined}
                        data-figma-component={isTarget ? setName : undefined}
                        data-figma-name={isTarget && setName === '_Base ButtonGroup Buttons' ? setName : undefined}
                        data-figma-variant={isTarget ? variant : undefined}
                        data-figma-instance={isTarget && usesBase ? '_Base ButtonGroup Buttons' : undefined}
                        data-figma-instance-variant={isTarget && usesBase ? `Size=${size.label}, Position=${position.value}` : undefined}
                        data-figma-instance-add-state-layers={
                            isTarget && usesBase && state === 'Focus' && fillMode.value === 'solid' && content.value === 'Icon Text'
                                ? '' : undefined
                        }
                        data-figma-hidden={!isTarget ? '' : undefined}
                        aria-hidden={!isTarget ? true : undefined}
                    />
                );
            })}
        </ButtonGroup>
    );
}
