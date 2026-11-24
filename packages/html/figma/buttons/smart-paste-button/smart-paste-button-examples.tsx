import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';

export const smartPasteButtonSizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

export const smartPasteButtonFillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

export const smartPasteButtonContents = [
    { label: 'Icon & Text', text: true },
    { label: 'Icon Only', text: false },
] as const;

export const smartPasteButtonStates = [
    { label: 'Normal' },
    { label: 'Hover' },
    { label: 'Focus' },
    { label: 'Selected' },
    { label: 'Active' },
    { label: 'Disabled' },
] as const;

type SmartPasteButtonSize = typeof smartPasteButtonSizes[number];
type SmartPasteButtonFillMode = typeof smartPasteButtonFillModes[number];
type SmartPasteButtonContent = typeof smartPasteButtonContents[number];
type SmartPasteButtonState = typeof smartPasteButtonStates[number];

type Position = { left: number; top: number };
type Box = Position & { width: number; height: number };

const iconAfterPositions: Record<SmartPasteButtonSize['label'], Position> = {
    Medium: { left: 90, top: 11 },
    Small: { left: 81, top: 7 },
    Large: { left: 98, top: 15 },
};

const iconOnlyLabelPositions: Record<SmartPasteButtonSize['label'], Box> = {
    Medium: { left: 33, top: 7, width: 51, height: 24 },
    Small: { left: 31, top: 5, width: 44, height: 20 },
    Large: { left: 35, top: 9, width: 57, height: 28 },
};

const textNumberPositions: Record<SmartPasteButtonSize['label'], Position> = {
    Medium: { left: 84, top: 11 },
    Small: { left: 82, top: 9 },
    Large: { left: 86, top: 13 },
};

function NumberLayer({ left, top }: Position) {
    return (
        <span
            data-figma-name="Number"
            data-figma-bool="Show Number"
            data-figma-hidden=""
            data-fk-preserve-hidden=""
            data-figma-sizing="fixed,fixed"
            style={{
                boxSizing: 'border-box',
                position: 'absolute',
                left,
                top,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                width: 16,
                height: 16,
                paddingTop: 5,
                paddingBottom: 5,
                overflow: 'visible',
                visibility: 'hidden',
            }}
        >
            <span
                data-figma-name="Number"
                data-figma-text="Number Text"
                data-figma-sizing="fixed,fixed"
                style={{ display: 'block', flex: 'none', width: 16, height: 24, lineHeight: '24px' }}
            >
                1
            </span>
        </span>
    );
}

function HiddenLabel() {
    return (
        <span
            data-figma-name="Label"
            data-figma-bool="Show Label"
            data-figma-text="Text"
            data-figma-hidden=""
            data-fk-preserve-hidden=""
            data-figma-sizing="fixed,fixed"
            style={{
                boxSizing: 'border-box',
                position: 'absolute',
                left: -21,
                top: 0,
                display: 'block',
                width: 93,
                height: 24,
                overflow: 'visible',
                fontFamily: 'Inter, sans-serif',
                fontSize: 16,
                fontWeight: 400,
                lineHeight: '24px',
                textAlign: 'center',
                visibility: 'hidden',
            }}
        >
            Smart Paste
        </span>
    );
}

function IconOnlyLabelLayer({
    size,
    includeLabel,
}: {
    size: SmartPasteButtonSize;
    includeLabel: boolean;
}) {
    const position = iconOnlyLabelPositions[size.label];

    return (
        <span
            data-figma-name="_Base Button Label"
            data-figma-instance="_Base Button Label"
            data-figma-hidden=""
            data-fk-preserve-hidden=""
            data-figma-sizing="fixed,fixed"
            style={{
                boxSizing: 'border-box',
                position: 'absolute',
                left: position.left,
                top: position.top,
                display: 'block',
                width: position.width,
                height: position.height,
                overflow: 'visible',
                visibility: 'hidden',
            }}
        >
            <NumberLayer left={51} top={4} />
            {includeLabel && <HiddenLabel />}
        </span>
    );
}

function IconAfterLayer({ size }: { size: SmartPasteButtonSize }) {
    const position = iconAfterPositions[size.label];

    return (
        <span
            data-figma-name="Icon After"
            data-figma-bool="Show Icon After"
            data-figma-hidden=""
            data-fk-preserve-hidden=""
            data-figma-sizing="fixed,fixed"
            style={{
                boxSizing: 'border-box',
                position: 'absolute',
                left: position.left,
                top: position.top,
                display: 'block',
                width: 16,
                height: 16,
                overflow: 'visible',
                visibility: 'hidden',
                pointerEvents: 'none',
            }}
        >
            <Icon
                icon="paste-sparkle"
                data-figma-name="paste-sparkle"
                data-figma-instance="paste-sparkle"
                data-figma-instance-variant="Style=Outline"
                data-figma-swap="Instance"
                data-figma-sizing="fixed,fixed"
                style={{ display: 'block', width: 16, height: 16, fontSize: 16 }}
            />
        </span>
    );
}

function textNumberPosition(
    size: SmartPasteButtonSize,
    fillMode: SmartPasteButtonFillMode,
): Position {
    if (size.label === 'Large' && fillMode.value === 'flat') {
        return { left: 90, top: 13 };
    }

    return textNumberPositions[size.label];
}

function stateProps(state: SmartPasteButtonState) {
    return {
        hover: state.label === 'Hover',
        focus: state.label === 'Focus',
        selected: state.label === 'Selected',
        active: state.label === 'Active',
        disabled: state.label === 'Disabled',
    };
}

export function SmartPasteButtonExample({
    size,
    fillMode,
    content,
    state,
}: {
    size: SmartPasteButtonSize;
    fillMode: SmartPasteButtonFillMode;
    content: SmartPasteButtonContent;
    state: SmartPasteButtonState;
}) {
    const variant = `Size=${size.label}, Fill Mode=${fillMode.label}, Content=${content.label}, State=${state.label}`;
    const instanceVariant =
        `Size=${size.label}, Fill Mode=${fillMode.label}, Theme Color=Base, ` +
        `Content=${content.label}, State=${state.label}`;
    const iconName = content.text && size.label === 'Medium' ? 'Icon Before' : 'Icon';

    return (
        <div style={{ display: 'inline-flex', alignItems: 'center', position: 'relative' }}>
            <Button
                data-figma-component="SmartPasteButton"
                data-figma-variant={variant}
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant={instanceVariant}
                size={size.value}
                rounded="medium"
                fillMode={fillMode.value}
                themeColor="base"
                icon={
                    <Icon
                        className="k-button-icon"
                        icon="paste-sparkle"
                        data-figma-name={iconName}
                        data-figma-bool="Show Icon"
                        data-figma-instance="paste-sparkle"
                        data-figma-instance-variant="Style=Outline"
                        data-figma-swap="Instance"
                        data-figma-sizing="fixed,fixed"
                    />
                }
                text={content.text ? 'Smart Paste' : undefined}
                aria-label={content.text ? undefined : 'Smart Paste'}
                {...stateProps(state)}
            />
            {content.text
                ? (
                    <NumberLayer {...textNumberPosition(size, fillMode)} />
                )
                : (
                    <IconOnlyLabelLayer
                        size={size}
                        includeLabel={
                            size.label === 'Medium' &&
                            fillMode.value === 'solid' &&
                            state.label === 'Normal'
                        }
                    />
                )}
            <IconAfterLayer size={size} />
        </div>
    );
}
