import { ActionButtons } from '../../../src/action-buttons';
import { Button } from '../../../src/button';
import { Popup } from '../../../src/popup';
import { TimeSelector, TimeSelectorHeader } from '../../../src/time-selector';
import { TimePicker } from '../../../src/timepicker';
import './time-picker-header-part.css';

export const timePickerSizes = [
    { name: 'Medium', value: 'medium' },
    { name: 'Small', value: 'small' },
    { name: 'Large', value: 'large' },
] as const;

export const timePickerFillModes = [
    { name: 'Solid', value: 'solid' },
    { name: 'Outline', value: 'outline' },
    { name: 'Flat', value: 'flat' },
] as const;

export const timePickerStates = [
    'Normal',
    'Hover',
    'Focus',
    'Invalid',
    'Invalid Focus',
    'Placeholder',
    'Disabled',
    'Expanded',
] as const;

export type TimePickerSize = typeof timePickerSizes[number]['name'];
export type TimePickerFillMode = typeof timePickerFillModes[number]['name'];
export type TimePickerState = typeof timePickerStates[number];

type NavigationState = 'Normal' | 'Hover';
const sizeValues: Record<TimePickerSize, 'medium' | 'small' | 'large'> = {
    Medium: 'medium',
    Small: 'small',
    Large: 'large',
};
const fillModeValues: Record<TimePickerFillMode, 'solid' | 'outline' | 'flat'> = {
    Solid: 'solid',
    Outline: 'outline',
    Flat: 'flat',
};

export function renderTimePickerExample(size: TimePickerSize, fillMode: TimePickerFillMode, state: TimePickerState) {
    const componentSize = sizeValues[size];
    const componentFillMode = fillModeValues[fillMode];
    const invalid = state === 'Invalid' || state === 'Invalid Focus';
    const value = size === 'Large' && fillMode === 'Solid' && state === 'Invalid Focus'
        ? 'Month/Day/Year'
        : '3:07 AM';

    return (
        <div
            data-figma-component="TimePicker"
            data-figma-variant={`Size=${size}, Fill Mode=${fillMode}, State=${state}`}
            data-figma-preserve-popup-position=""
            style={{
                display: 'inline-flex',
                flexDirection: 'column',
                position: 'relative',
                alignItems: 'flex-start',
            }}
        >
            <TimePicker
                size={componentSize}
                fillMode={componentFillMode}
                style={{ width: 174 }}
                value={state === 'Placeholder' ? undefined : value}
                placeholder={state === 'Placeholder' ? 'Placeholder' : undefined}
                hover={state === 'Hover'}
                focus={state === 'Focus' || state === 'Invalid Focus' || state === 'Expanded'}
                opened={state === 'Expanded'}
                invalid={invalid}
                disabled={state === 'Disabled'}
            />
        </div>
    );
}

function NavigationColumn() {
    return <TimeSelector columns={[ 'HH' ]} />;
}

export function renderNavigationItem(state: NavigationState) {
    return (
        <div
            data-figma-component="Navigation Item"
            data-figma-variant={`State=${state}`}
            data-figma-component-part=".k-item:first-child"
        >
            <NavigationColumn />
        </div>
    );
}

export function renderNavigationColumn(state: NavigationState) {
    return (
        <div
            data-figma-component="Navigation Column"
            data-figma-variant={`State=${state}`}
        >
            <NavigationColumn />
        </div>
    );
}

function baseIdentity(name: string) {
    return {
        'data-figma-component': name,
        'data-figma-name': name,
    };
}

export function renderBaseTimePickerHeader() {
    const identity = baseIdentity('_Base TimePicker Header');
    return (
        <Popup
            containerClassName="k-animation-container-relative"
            style={{ display: 'contents' }}
        >
            <TimeSelector
                className="time-picker-header-part"
                columns={[ 'HH', 'mm', 'tt' ]}
                header={
                    <TimeSelectorHeader title="12:00 AM" {...identity}>
                        <Button size="medium" fillMode="flat" themeColor="primary" className="k-time-now">
                            NOW
                        </Button>
                    </TimeSelectorHeader>
                }
            />
        </Popup>
    );
}

export function renderBaseNavigationItem() {
    const name = '_Base Navigation Item';
    return (
        <div
            {...baseIdentity(name)}
            data-figma-component-part=".k-item:first-child"
        >
            <NavigationColumn />
        </div>
    );
}

export function renderBaseNavigationColumn() {
    const name = '_Base Navigation Column';
    return (
        <div {...baseIdentity(name)}>
            <NavigationColumn />
        </div>
    );
}

export function renderTimePickerPopup() {
    return (
        <Popup
            className="k-list-container k-timepicker-popup"
            containerClassName="k-animation-container-relative"
            data-figma-component="TimePicker Popup"
        >
            <>
                <TimeSelector
                    columns={[ 'HH', 'mm', 'tt' ]}
                    focusedColumn="mm"
                    header={
                        <TimeSelectorHeader title="12:00 AM">
                            <Button size="medium" fillMode="flat" themeColor="primary" className="k-time-now">
                                NOW
                            </Button>
                        </TimeSelectorHeader>
                    }
                />
                <ActionButtons alignment="stretched" className="k-time-footer">
                    <Button themeColor="primary" className="k-time-accept">Set</Button>
                    <Button className="k-time-cancel">Cancel</Button>
                </ActionButtons>
            </>
        </Popup>
    );
}
