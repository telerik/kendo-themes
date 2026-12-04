import { Button } from '../../../src/button';
import { DateInput } from '../../../src/dateinput';
import { Input, InputClearValue, InputInnerInput, InputValidationIcon } from '../../../src/input';

export const dateInputSizes = [
    { value: 'medium', label: 'Medium', baseWidth: 144 },
    { value: 'small', label: 'Small', baseWidth: 144 },
    { value: 'large', label: 'Large', baseWidth: 162 },
] as const;

export const dateInputFillModes = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
] as const;

export const dateInputStates = [
    { label: 'Normal', props: {} },
    { label: 'Hover', props: { hover: true } },
    { label: 'Focus', props: { focus: true } },
    { label: 'Invalid', props: { invalid: true } },
    { label: 'Invalid Focus', props: { invalid: true, focus: true } },
    { label: 'Placeholder', props: {} },
    { label: 'Disabled', props: { disabled: true } },
    { label: 'Read-only', props: { readonly: true } },
] as const;

type DateInputSize = (typeof dateInputSizes)[number];
type DateInputFillMode = (typeof dateInputFillModes)[number];
type DateInputState = (typeof dateInputStates)[number];

export function DateInputExample({
    size,
    fillMode,
    state,
}: {
    size: DateInputSize;
    fillMode: DateInputFillMode;
    state: DateInputState;
}) {
    const variant = `Size=${size.label}, Fill Mode=${fillMode.label}, State=${state.label}`;
    const isPlaceholder = state.label === 'Placeholder';

    return (
        <DateInput
            data-figma-component="DateInput"
            data-figma-variant={variant}
            size={size.value}
            fillMode={fillMode.value}
            {...state.props}
            value={isPlaceholder ? undefined : '2/04/2021'}
            placeholder={isPlaceholder ? 'Placeholder' : undefined}
            showClearButton
            aria-label="Date input"
            style={{ width: 174 }}
        />
    );
}

export function BaseDateInputExample({ size }: { size: DateInputSize }) {
    return (
        <Input
            data-figma-component="_Base DateInput"
            data-figma-variant={`Size=${size.label}`}
            size={size.value}
            fillMode="flat"
            style={{ display: 'flex', alignItems: 'center', width: size.baseWidth }}
        >
            <InputInnerInput value="Month/Day/Year" aria-label="Date input" />
            <InputValidationIcon invalid />
            <InputClearValue value="Month/Day/Year" />
            <Button
                size={size.value}
                fillMode="flat"
                icon="calendar"
                className="k-input-button"
                data-figma-name="DropDown Button"
                aria-label="Open calendar"
                style={{ flex: '0 0 auto' }}
            />
        </Input>
    );
}
