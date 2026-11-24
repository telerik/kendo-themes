import { DateTimePicker } from '../../../src/datetimepicker';
import { DateTimeSelector } from '../../../src/datetime-selector';
import { SegmentedControl, SegmentedControlButton } from '../../../src/segmented-control';

export const dateTimePickerSizes = [
    { label: 'Medium', value: 'medium' },
    { label: 'Small', value: 'small' },
    { label: 'Large', value: 'large' },
] as const;

export const dateTimePickerFillModes = [
    { label: 'Solid', value: 'solid' },
    { label: 'Outline', value: 'outline' },
    { label: 'Flat', value: 'flat' },
] as const;

export const dateTimePickerStates = [
    'Normal',
    'Hover',
    'Focus',
    'Invalid',
    'Invalid Focus',
    'Placeholder',
    'Disabled',
] as const;

type DateTimePickerSize = typeof dateTimePickerSizes[number];
type DateTimePickerFillMode = typeof dateTimePickerFillModes[number];
type DateTimePickerState = typeof dateTimePickerStates[number];

const stateProps = {
    Normal: {},
    Hover: { hover: true },
    Focus: { focus: true },
    Invalid: { invalid: true },
    'Invalid Focus': { invalid: true, focus: true },
    Placeholder: {},
    Disabled: { disabled: true },
} as const;

export function renderDateTimePickerExample(
    size: DateTimePickerSize,
    fillMode: DateTimePickerFillMode,
    state: DateTimePickerState,
) {
    return (
        <DateTimePicker
            data-figma-component="DateTimePicker"
            data-figma-variant={`Size=${size.label}, Fill Mode=${fillMode.label}, State=${state}`}
            size={size.value}
            fillMode={fillMode.value}
            value={state === 'Placeholder' ? undefined : '1/21/2021 3:07 AM'}
            placeholder={state === 'Placeholder' ? 'Placeholder' : undefined}
            style={{ width: 174 }}
            {...stateProps[state]}
        />
    );
}

export function renderDateTimePickerView(view: 'DateView' | 'TimeView') {
    return (
        <DateTimeSelector
            data-figma-component="DateTimePicker View"
            data-figma-variant={`View=${view}`}
            data-figma-name="DateTimePicker View"
            data-figma-instance="DateTimePicker View"
            data-figma-instance-variant={`View=${view}`}
            size="medium"
            tab={view === 'DateView' ? 'date' : 'time'}
        />
    );
}

export function renderExpandedDateTimePicker(view: 'Date' | 'Time') {
    const tab = view === 'Date' ? 'date' : 'time';
    const value = view === 'Date' ? '1/21/2021 3:07 AM' : '03/21/2021 3:07 AM';

    return (
        <div
            data-figma-component="DateTimePicker / Expanded"
            data-figma-variant={`View=${view}`}
            data-figma-name="DateTimePicker / Expanded"
            style={{
                display: 'inline-flex',
                flexDirection: 'column',
                position: 'relative',
                alignItems: 'flex-start',
            }}
        >
            <DateTimePicker
                data-figma-name="DateTimePicker"
                data-figma-instance="DateTimePicker"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, State=Focus"
                size="medium"
                fillMode="solid"
                value={value}
                style={{ width: 230 }}
                focus
                opened
                tab={tab}
            />
        </div>
    );
}

export function renderDateTimePickerHeaderControl() {
    return (
        <SegmentedControl
            data-figma-name="SegmentedControl"
            data-figma-instance="SegmentedControl"
            data-figma-instance-variant="SegmentedControl=Medium"
            size="medium"
            stretched
            style={{ width: '100%', height: '100%' }}
        >
            <SegmentedControlButton
                data-figma-name="Segment"
                data-figma-instance="Segment"
                data-figma-instance-variant="Size=Medium, Content=Text Only, State=Normal"
                text="Date"
            />
            <SegmentedControlButton
                data-figma-name="Segment"
                data-figma-instance="Segment"
                data-figma-instance-variant="Size=Medium, Content=Text Only, State=Selected"
                text="Hour"
                selected
            />
        </SegmentedControl>
    );
}
