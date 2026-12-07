import { ActionButtons } from '../../../src/action-buttons';
import { Button } from '../../../src/button';
import { Popup } from '../../../src/popup';
import { TimeDurationPicker } from '../../../src/timedurationpicker';
import { TimeSelector } from '../../../src/time-selector';

export const sizes = [ 'Medium', 'Small', 'Large' ] as const;
export const fillModes = [ 'Solid', 'Outline', 'Flat' ] as const;
export const states = [
    'Normal',
    'Hover',
    'Focus',
    'Invalid',
    'Invalid Focus',
    'Placeholder',
    'Disabled',
    'Expanded',
] as const;

export type TimeDurationPickerSize = typeof sizes[number];
export type TimeDurationPickerFillMode = typeof fillModes[number];
export type TimeDurationPickerState = typeof states[number];

const inputSizes = {
    Medium: 'medium',
    Small: 'small',
    Large: 'large',
} as const;

const inputFillModes = {
    Solid: 'solid',
    Outline: 'outline',
    Flat: 'flat',
} as const;

const stateProps = {
    Normal: {},
    Hover: { hover: true },
    Focus: { focus: true },
    Invalid: { invalid: true },
    'Invalid Focus': { invalid: true, focus: true },
    Placeholder: {},
    Disabled: { disabled: true },
    Expanded: { focus: true, opened: true },
} as const;

const longValue = '01 Days : 01 Hours : 05 Mins ';
const shortValue = '02 Days : 01 Hours : 30 Mins ';

function valueProps(
    size: TimeDurationPickerSize,
    fillMode: TimeDurationPickerFillMode,
    state: TimeDurationPickerState,
) {
    if (state === 'Placeholder') {
        return { placeholder: 'Placeholder' };
    }

    const usesLongValue =
        size === 'Large' ||
        (size === 'Medium' && (state === 'Normal' || (state === 'Hover' && fillMode === 'Solid')));

    return { value: usesLongValue ? longValue : shortValue };
}

function HiddenThirtyMinuteSelection() {
    return (
        <div data-figma-name="Fast Selection Buttons" data-figma-hidden="" aria-hidden="true">
            <TimeSelector
                columns={[]}
                style={{ width: 225 }}
                fastSelection={
                    <ActionButtons alignment="start" className="k-time-fast-selection">
                        <Button style={{ flex: '1 1 auto' }}>30 M</Button>
                    </ActionButtons>
                }
            />
        </div>
    );
}

export function TimeDurationPickerVariant({
    size,
    fillMode,
    state,
}: {
    size: TimeDurationPickerSize;
    fillMode: TimeDurationPickerFillMode;
    state: TimeDurationPickerState;
}) {
    const variant = `Size=${size}, Fill Mode=${fillMode}, State=${state}`;

    return (
        <div
            data-figma-component="TimeDurationPicker"
            data-figma-variant={variant}
        >
            <TimeDurationPicker
                {...stateProps[state]}
                {...valueProps(size, fillMode, state)}
                size={inputSizes[size]}
                fillMode={inputFillModes[fillMode]}
                style={{ width: 240 }}
            />
            {state === 'Expanded' && <HiddenThirtyMinuteSelection />}
        </div>
    );
}

export function StandalonePopup() {
    return (
        <>
            <Popup
                data-figma-component="TimeDurationPicker Popup"
                data-figma-name="TimeDurationPicker Popup"
                className="k-timedurationpicker-popup"
                containerClassName="k-animation-container-relative"
            >
                <TimeSelector
                    columns={[ 'dd', 'HH', 'mm' ]}
                    focusedColumn="HH"
                    fastSelection={
                        <ActionButtons alignment="start" className="k-time-fast-selection">
                            <Button>1 D</Button>
                            <Button>1 H</Button>
                            <Button>5 M</Button>
                        </ActionButtons>
                    }
                />
                <ActionButtons alignment="stretched" className="k-timeduration-footer">
                    <Button themeColor="primary" className="k-time-accept">Set</Button>
                    <Button className="k-time-cancel">Cancel</Button>
                </ActionButtons>
            </Popup>
            <HiddenThirtyMinuteSelection />
        </>
    );
}

export function BaseTimeDurationInput({ size }: { size: TimeDurationPickerSize }) {
    return (
        <TimeDurationPicker
            data-figma-component="_Base TimeDurationInput"
            data-figma-variant={`Size=${size}`}
            size={inputSizes[size]}
            value={longValue}
            style={{ width: 240 }}
        />
    );
}

function BaseHeaderFastSelection() {
    return (
        <>
            <ActionButtons
                data-figma-name="Fast Selection Buttons"
                alignment="start"
                className="k-time-fast-selection"
            >
                <Button style={{ flex: '1 1 0%' }}>1 D</Button>
                <Button style={{ flex: '1 1 0%' }}>1 H</Button>
                <Button style={{ flex: '1 1 0%' }}>5 M</Button>
            </ActionButtons>
            <ActionButtons
                data-figma-name="Fast Selection Buttons"
                alignment="start"
                className="k-time-fast-selection"
            >
                <Button style={{ flex: '1 1 auto' }}>30 M</Button>
            </ActionButtons>
        </>
    );
}

export function BaseTimeDurationPickerHeader() {
    return (
        <TimeSelector
            data-figma-component="_Base TimeDurationPicker Header"
            columns={[ 'dd', 'HH', 'mm' ]}
            style={{ width: 225, gap: 8 }}
            fastSelection={<BaseHeaderFastSelection />}
        />
    );
}
