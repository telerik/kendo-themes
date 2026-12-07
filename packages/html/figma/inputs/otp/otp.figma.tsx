import type { ReactNode } from 'react';
import { InputGroup } from '../../../src/input-group';
import { OneTimePassword, OneTimePasswordInput, OneTimePasswordSeparator } from '../../../src/otp';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type Size = 'small' | 'medium' | 'large';
type SizeLabel = 'Small' | 'Medium' | 'Large';
type FillMode = 'solid' | 'outline' | 'flat';
type FillModeLabel = 'Solid' | 'Outline' | 'Flat';
type FieldState = 'Normal' | 'Hover' | 'Focus' | 'Invalid' | 'Invalid Focus' | 'Placeholder' | 'Disabled' | 'Read-only';

const sizes: { value: Size; label: SizeLabel }[] = [
    { value: 'medium', label: 'Medium' },
    { value: 'small', label: 'Small' },
    { value: 'large', label: 'Large' },
];

const fillModes: { value: FillMode; label: FillModeLabel }[] = [
    { value: 'solid', label: 'Solid' },
    { value: 'outline', label: 'Outline' },
    { value: 'flat', label: 'Flat' },
];

const sizeValue: Record<SizeLabel, Size> = { Small: 'small', Medium: 'medium', Large: 'large' };
const fillModeValue: Record<FillModeLabel, FillMode> = { Solid: 'solid', Outline: 'outline', Flat: 'flat' };

const fieldStates: FieldState[] = [
    'Normal',
    'Hover',
    'Focus',
    'Invalid',
    'Invalid Focus',
    'Placeholder',
    'Disabled',
    'Read-only',
];

const description =
    'The OTP Input allows users to enter one-time passwords in segmented fields for multi-factor authentication.';

function stateProps(state: FieldState) {
    return {
        hover: state === 'Hover' || undefined,
        focus: state === 'Focus' || state === 'Invalid Focus' || undefined,
        invalid: state === 'Invalid' || state === 'Invalid Focus' || undefined,
        disabled: state === 'Disabled' || undefined,
        readonly: state === 'Read-only' || undefined,
    };
}

function FieldVariant({
    size,
    fillMode,
    state,
}: {
    size: typeof sizes[number];
    fillMode: typeof fillModes[number];
    state: FieldState;
}) {
    const props = stateProps(state);

    return (
        <OneTimePassword
            aria-label="One-time password"
            size={size.value}
            invalid={props.invalid}
            disabled={props.disabled}
        >
            <OneTimePasswordInput
                data-figma-component="OTP Input Field"
                data-figma-variant={`Size=${size.label}, Fill Mode=${fillMode.label}, State=${state}`}
                size={size.value}
                fillMode={fillMode.value}
                value={state === 'Placeholder' ? '' : '1'}
                placeholder={state === 'Placeholder' ? '#' : undefined}
                aria-label="Digit 1 of 6"
                {...props}
            />
        </OneTimePassword>
    );
}

function FieldVariants() {
    return (
        <ComponentSet
            name="OTP Input Field"
            layout="grid"
            columns={fillModes.length * 2}
            gap={48}
            style={{ columnGap: 32 }}
        >
            {sizes.map(size => (
                <Frame
                    key={size.label}
                    name={`${size.label} fields`}
                    layout="grid"
                    columns="subgrid"
                    gap={24}
                >
                    <div data-figma-name={`${size.label} size`} style={{ gridColumn: '1 / -1' }}>
                        {size.label}
                    </div>
                    <LayoutGrid name={`${size.label} fill modes`} columns="subgrid" gap={32} align="start">
                        {fillModes.map(fillMode => (
                            <LayoutGrid
                                key={fillMode.label}
                                name={`${size.label} / ${fillMode.label} Input`}
                                columns="subgrid"
                                columnSpan={2}
                                gap={16}
                                style={{ columnGap: 16 }}
                            >
                                <div
                                    data-figma-name={`${size.label} / ${fillMode.label} Input`}
                                    style={{ gridColumn: 'span 2' }}
                                >
                                    {`${size.label} / ${fillMode.label} Input`}
                                </div>
                                <LayoutGrid
                                    name={`${size.label} / ${fillMode.label} states`}
                                    columns="subgrid"
                                    gap={12}
                                >
                                    {fieldStates.map(state => (
                                        <Frame
                                            key={state}
                                            name={`${state} state`}
                                            layout="grid"
                                            columns="subgrid"
                                            columnSpan={2}
                                            gap={16}
                                            align="center"
                                            style={{ columnGap: 16, justifyItems: 'start' }}
                                        >
                                            <div data-figma-name={state} style={{ width: 110 }}>
                                                {state}
                                            </div>
                                            <FieldVariant size={size} fillMode={fillMode} state={state} />
                                        </Frame>
                                    ))}
                                </LayoutGrid>
                            </LayoutGrid>
                        ))}
                    </LayoutGrid>
                </Frame>
            ))}
        </ComponentSet>
    );
}

function FieldInstance({
    size,
    fillMode,
    digit,
    focus = false,
}: {
    size: SizeLabel;
    fillMode: FillModeLabel;
    digit: number;
    focus?: boolean;
}) {
    return (
        <OneTimePasswordInput
            data-figma-instance="OTP Input Field"
            data-figma-instance-variant={`Size=${size}, Fill Mode=${fillMode}, State=${focus ? 'Focus' : 'Normal'}`}
            data-figma-name="OTP Input Field"
            size={sizeValue[size]}
            fillMode={fillModeValue[fillMode]}
            value={String(digit)}
            focus={focus || undefined}
            aria-label={`Digit ${digit} of 6`}
        />
    );
}

function HiddenSeparator({ size }: { size: SizeLabel }) {
    return (
        <OneTimePasswordSeparator
            data-figma-instance="OTP Input Separator"
            data-figma-instance-variant={`Size=${size}`}
            data-figma-name="OTP Input Separator"
            data-figma-hidden=""
            aria-hidden="true"
        >
            <span data-figma-name="Dash">–</span>
        </OneTimePasswordSeparator>
    );
}

function OtpVariant({
    size,
    fillMode,
    space,
}: {
    size: typeof sizes[number];
    fillMode: typeof fillModes[number];
    space: boolean;
}) {
    const focusIndex = space ? 2 : 5;
    const digits = Array.from({ length: 6 }, (_, index) => (
        <FieldInstance
            key={`digit-${index + 1}`}
            size={size.label}
            fillMode={fillMode.label}
            digit={index + 1}
            focus={index === focusIndex}
        />
    ));
    const includeHiddenSeparator = !space || size.label !== 'Large';
    const fields = (
        <>
            {digits.slice(0, 3)}
            {includeHiddenSeparator && <HiddenSeparator size={size.label} />}
            {digits.slice(3)}
        </>
    );

    return (
        <OneTimePassword
            data-figma-component="OTP Input"
            data-figma-variant={`Size=${size.label}, Fill Mode=${fillMode.label}, Space=${space}`}
            aria-label="One-time password"
            size={size.value}
        >
            {space ? fields : <InputGroup fillMode={fillMode.value}>{fields}</InputGroup>}
        </OneTimePassword>
    );
}

function OtpVariants() {
    return (
        <ComponentSet
            name="OTP Input"
            layout="grid"
            columns={fillModes.length * 2}
            gap={48}
            style={{ columnGap: 32 }}
        >
            {sizes.map(size => (
                <Frame
                    key={size.label}
                    name={`${size.label} OTP inputs`}
                    layout="grid"
                    columns="subgrid"
                    gap={24}
                >
                    <div data-figma-name={`${size.label} size`} style={{ gridColumn: '1 / -1' }}>
                        {size.label}
                    </div>
                    <LayoutGrid name={`${size.label} fill modes`} columns="subgrid" gap={32} align="start">
                        {fillModes.map(fillMode => (
                            <LayoutGrid
                                key={fillMode.label}
                                name={`${fillMode.label} - Otp`}
                                columns="subgrid"
                                columnSpan={2}
                                gap={16}
                                style={{ columnGap: 24 }}
                            >
                                <div
                                    data-figma-name={`${fillMode.label} - Otp`}
                                    style={{ gridColumn: 'span 2' }}
                                >
                                    {`${fillMode.label} - Otp`}
                                </div>
                                <LayoutGrid
                                    name={`${fillMode.label} OTP variants`}
                                    columns="subgrid"
                                    gap={24}
                                    align="start"
                                >
                                    <Example label="Space=true">
                                        <OtpVariant size={size} fillMode={fillMode} space />
                                    </Example>
                                    <Example label="Space=false">
                                        <OtpVariant size={size} fillMode={fillMode} space={false} />
                                    </Example>
                                </LayoutGrid>
                            </LayoutGrid>
                        ))}
                    </LayoutGrid>
                </Frame>
            ))}
        </ComponentSet>
    );
}

function SeparatorVariant({ size }: { size: typeof sizes[number] }) {
    return (
        <Example label={`Size=${size.label}`}>
            <Frame
                name={`${size.label} separator frame`}
                align="center"
                style={{ width: 20, height: 24, justifyContent: 'center' }}
            >
                <OneTimePassword
                    data-figma-component="OTP Input Separator"
                    data-figma-variant={`Size=${size.label}`}
                    aria-label="One-time password separator"
                    size={size.value}
                >
                    <OneTimePasswordSeparator data-figma-name="OTP Input Separator">
                        <span data-figma-name="Dash">–</span>
                    </OneTimePasswordSeparator>
                </OneTimePassword>
            </Frame>
        </Example>
    );
}

function SeparatorVariants() {
    return (
        <ComponentSet name="OTP Input Separator" layout="row" gap={48}>
            {sizes.map(size => <SeparatorVariant key={size.label} size={size} />)}
        </ComponentSet>
    );
}

function VisibleSeparator({
    size,
    text,
    width,
    height,
}: {
    size: SizeLabel;
    text: string;
    width: number;
    height: number;
}) {
    return (
        <OneTimePasswordSeparator
            data-figma-instance="OTP Input Separator"
            data-figma-instance-variant={`Size=${size}`}
            data-figma-name="OTP Input Separator"
            style={{ display: 'grid', placeItems: 'center', flex: 'none', width, height }}
        >
            <span data-figma-name={text === '–' ? 'Dash' : 'Separator'}>{text}</span>
        </OneTimePasswordSeparator>
    );
}

function Examples() {
    const spacedDigits = Array.from({ length: 6 }, (_, index) => (
        <FieldInstance key={`dash-digit-${index + 1}`} size="Medium" fillMode="Solid" digit={index + 1} />
    ));
    const dashDigits = [
        ...spacedDigits.slice(0, 3),
        <VisibleSeparator key="dash" size="Medium" text="–" width={22} height={24} />,
        ...spacedDigits.slice(3),
    ];
    const firstNoSpaceGroup = Array.from({ length: 3 }, (_, index) => (
        <FieldInstance key={`slash-first-${index + 1}`} size="Medium" fillMode="Solid" digit={index + 1} />
    ));
    const secondNoSpaceGroup = Array.from({ length: 3 }, (_, index) => (
        <FieldInstance key={`slash-second-${index + 4}`} size="Medium" fillMode="Solid" digit={index + 4} />
    ));
    const bulletDigits: ReactNode[] = [];
    for (let digit = 1; digit <= 6; digit++) {
        bulletDigits.push(<FieldInstance key={`bullet-digit-${digit}`} size="Medium" fillMode="Solid" digit={digit} />);
        if (digit < 6) {
            bulletDigits.push(<VisibleSeparator key={`bullet-${digit}`} size="Medium" text="•" width={18} height={28} />);
        }
    }

    return (
        <Column name="OTP Input examples" gap={24}>
            <Row name="OTP Input example row" gap={32} align="start">
                <Example label="Solid Otp With Space And Separator (en Dash)">
                    <Frame
                        name="Solid Otp With Space And Separator (en Dash) sample frame"
                        layout="row"
                        gap={0}
                        style={{ width: 286, height: 38 }}
                    >
                        <OneTimePassword size="medium" aria-label="One-time password">
                            {dashDigits}
                        </OneTimePassword>
                    </Frame>
                </Example>
                <Example label="Solid Otp Without Space And With Separator (slash)">
                    <Frame
                        name="Solid Otp Without Space And With Separator (slash) sample frame"
                        layout="row"
                        gap={0}
                        style={{ width: 254, height: 38 }}
                    >
                        <OneTimePassword size="medium" aria-label="One-time password">
                            <InputGroup fillMode="solid">{firstNoSpaceGroup}</InputGroup>
                            <VisibleSeparator size="Medium" text="/" width={18} height={24} />
                            <InputGroup fillMode="solid">{secondNoSpaceGroup}</InputGroup>
                        </OneTimePassword>
                    </Frame>
                </Example>
                <Example label="Solid Otp With Space Separator (bullet)">
                    <Frame
                        name="Solid Otp With Space Separator (bullet) sample frame"
                        layout="row"
                        gap={0}
                        style={{ width: 378, height: 38 }}
                    >
                        <OneTimePassword size="medium" aria-label="One-time password">
                            {bulletDigits}
                        </OneTimePassword>
                    </Frame>
                </Example>
            </Row>
        </Column>
    );
}

function OtpHeader() {
    return (
        <Column name="OTP header" gap={32}>
            <PageHeader name="OTP Input header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                <Frame
                    name="OTP Input decorative header placeholder"
                    aria-hidden="true"
                    data-figma-fill="--kendo-color-base"
                    style={{
                        width: 496.923,
                        height: 266,
                        boxSizing: 'border-box',
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column name="OTP Input header text" gap={24} style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}>
                    <h1 data-figma-name="Title">OTP Input</h1>
                    <p data-figma-name="Description">{description}</p>
                </Column>
            </PageHeader>
        </Column>
    );
}

export default function OtpFigmaPage() {
    return (
        <Page name="OTP Input page" gap={96}>
            <OtpHeader />
            <FieldVariants />
            <OtpVariants />
            <SeparatorVariants />
            <Examples />
        </Page>
    );
}
