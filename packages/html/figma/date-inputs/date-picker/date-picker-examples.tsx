import { DatePicker } from '../../../src/datepicker';

export const datePickerSizes = [
    { name: 'Small', value: 'small' },
    { name: 'Medium', value: 'medium' },
    { name: 'Large', value: 'large' },
] as const;

export const datePickerFillModes = [
    { name: 'Solid', value: 'solid' },
    { name: 'Outline', value: 'outline' },
    { name: 'Flat', value: 'flat' },
] as const;

export const datePickerStates = [
    { name: 'Normal', props: {} },
    { name: 'Hover', props: { hover: true } },
    { name: 'Focus', props: { focus: true } },
    { name: 'Invalid', props: { invalid: true } },
    { name: 'Invalid Focus', props: { invalid: true, focus: true } },
    { name: 'Placeholder', props: {} },
    { name: 'Disabled', props: { disabled: true } },
    { name: 'Read-only', props: { readonly: true } },
    { name: 'Expanded', props: { opened: true, focus: true } },
] as const;

export type DatePickerSize = (typeof datePickerSizes)[number];
export type DatePickerFillMode = (typeof datePickerFillModes)[number];
export type DatePickerState = (typeof datePickerStates)[number];

export function DatePickerExample({
    size,
    fillMode,
    state,
}: {
    size: DatePickerSize;
    fillMode: DatePickerFillMode;
    state: DatePickerState;
}) {
    const largeFlat = size.name === 'Large' && fillMode.name === 'Flat';
    const placeholderState = state.name === 'Placeholder';
    const value = largeFlat ? 'Month/Day/Year' : placeholderState ? undefined : '1/21/2021';
    const placeholder = !largeFlat && placeholderState ? 'Placeholder' : undefined;

    return (
        <div
            data-figma-name="DatePicker"
            data-figma-component="DatePicker"
            data-figma-variant={`Size=${size.name}, Fill Mode=${fillMode.name}, State=${state.name}`}
            style={{ display: 'inline-block', width: 'max-content', verticalAlign: 'top' }}
        >
            <DatePicker
                size={size.value}
                fillMode={fillMode.value}
                value={value}
                placeholder={placeholder}
                showClearButton={!(largeFlat && state.name === 'Normal')}
                style={{ width: 174 }}
                {...state.props}
            />
        </div>
    );
}
