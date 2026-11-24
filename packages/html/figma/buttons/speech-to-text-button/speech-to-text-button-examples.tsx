import { SpeechToTextButton } from '../../../src/speech-to-text-button';

export const speechToTextButtonSizes = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
] as const;

export const speechToTextButtonFillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

export const speechToTextButtonPublicStates = [
    { label: 'Normal', listening: false },
    { label: 'Active', listening: true },
] as const;

export const speechToTextButtonStateGalleryStates = [
    { label: 'Active', listening: true },
    { label: 'Active Subtle', listening: true },
] as const;

type SpeechToTextButtonSize = typeof speechToTextButtonSizes[number];
type SpeechToTextButtonFillMode = typeof speechToTextButtonFillModes[number];
type SpeechToTextButtonSet = 'SpeechToTextButton' | 'SpeechToTextButton states';

export function renderSpeechToTextButtonExample(
    setName: SpeechToTextButtonSet,
    size: SpeechToTextButtonSize,
    fillMode: SpeechToTextButtonFillMode,
    state: string,
    listening: boolean,
) {
    const variant = setName === 'SpeechToTextButton'
        ? `Size=${size.label}, Fill Mode=${fillMode.label}, State=${state}`
        : `State=${state}, Fill Mode=${fillMode.label}, Size=${size.label}`;

    return (
        <div
            data-figma-component={setName}
            data-figma-variant={variant}
            style={{ display: 'inline-flex' }}
        >
            <SpeechToTextButton
                data-figma-name="_Base Button"
                data-figma-instance="_Base Button"
                data-figma-instance-variant="Size=Medium"
                size={size.value}
                rounded="medium"
                fillMode={fillMode.value}
                themeColor="base"
                variant="icon-button"
                listening={listening}
                active={listening}
            />
        </div>
    );
}
