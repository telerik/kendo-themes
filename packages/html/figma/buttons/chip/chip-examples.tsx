import { Avatar } from '../../../src/avatar/avatar.spec';
import { Chip } from '../../../src/chip/chip.spec';
import { ChipAction, chipActionType } from '../../../src/chip/chip-action';

const avatarImage = new URL('./chip-avatar.jpg', import.meta.url).href;

export const chipSizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

export const chipFillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
] as const;

export const chipThemeColors = [
    { value: 'base', label: 'Base' },
    { value: 'success', label: 'Success' },
    { value: 'warning', label: 'Warning' },
    { value: 'error', label: 'Error' },
    { value: 'info', label: 'Info' },
] as const;

export const chipStates = [
    { value: null, label: 'Normal' },
    { value: 'hover', label: 'Hover' },
    { value: 'selected', label: 'Selected' },
    { value: 'focus', label: 'Focus' },
    { value: 'disabled', label: 'Disabled' },
] as const;

type ChipSize = (typeof chipSizes)[number]['value'];
type ChipSizeLabel = (typeof chipSizes)[number]['label'];
type ChipFillMode = (typeof chipFillModes)[number]['value'];
type ChipThemeColor = (typeof chipThemeColors)[number]['value'];
type ChipState = Exclude<(typeof chipStates)[number]['value'], null>;

function renderChipLabel() {
    return (
        <span className="k-chip-label" data-figma-name="Label" data-figma-text="Text">
            Chip Component
        </span>
    );
}

export function renderPublicChip(
    size: ChipSize,
    sizeLabel: ChipSizeLabel,
    fillMode: ChipFillMode,
    fillModeLabel: string,
    themeColor: ChipThemeColor,
    themeColorLabel: string,
    state: ChipState | null,
    stateLabel: string
) {
    const stateProps: Partial<Record<ChipState, boolean>> = state ? { [state]: true } : {};

    return (
        <Chip
            data-figma-component="Chip"
            data-figma-variant={`Size=${sizeLabel}, Fill Mode=${fillModeLabel}, Theme Color=${themeColorLabel}, State=${stateLabel}`}
            data-figma-instance="_Base Chip"
            data-figma-instance-variant={`Size=${sizeLabel}`}
            data-figma-instance-add-state-layers={state === 'focus' && fillMode === 'solid' && themeColor === 'base' ? '' : undefined}
            size={size}
            fillMode={fillMode}
            themeColor={themeColor}
            rounded="medium"
            {...stateProps}
        >
            {renderChipLabel()}
        </Chip>
    );
}

function renderHiddenAvatar() {
    return (
        <Avatar
            size="small"
            rounded="full"
            type="image"
            aria-hidden="true"
            data-figma-name="_Base Avatar"
            data-figma-instance="_Base Avatar"
            data-figma-bool="Show Avatar"
            data-figma-hidden=""
            data-figma-preserve-hidden=""
        >
            <img
                src={avatarImage}
                alt=""
                data-figma-name="Image"
                data-figma-sizing="fixed,fixed"
            />
        </Avatar>
    );
}

function renderActions(sizeLabel: ChipSizeLabel) {
    return (
        <span data-figma-name="Close Icon" data-figma-bool="Show Close Icon">
            <ChipAction type={chipActionType.REMOVE} data-figma-unwrap="" />
            {sizeLabel !== 'Medium' && renderHiddenAvatar()}
        </span>
    );
}

export function renderBaseChip(size: ChipSize, sizeLabel: ChipSizeLabel) {
    return (
        <Chip
            data-figma-component="_Base Chip"
            data-figma-variant={`Size=${sizeLabel}`}
            size={size}
            fillMode="solid"
            themeColor="base"
            rounded="medium"
            icon="map-marker-target"
            actions={renderActions(sizeLabel)}
        >
            {renderChipLabel()}
        </Chip>
    );
}
