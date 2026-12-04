import { Button } from '../../../src/button';
import { Captcha } from '../../../src/captcha';
import { Icon } from '../../../src/icon';
import { Slider } from '../../../src/slider/slider.spec';
import { Textbox } from '../../../src/textbox';
import {
    Column,
    ComponentSet,
    Example,
    Frame,
    Page,
    PageHeader,
    Row,
} from '../../shared/layout';
import './captcha.css';

type CaptchaExample = {
    type: 'Invalid' | 'Placeholder' | 'Button' | 'Audio';
    label: string;
    width: number;
    value?: string;
    inputState: TextboxState;
    placeholder?: string;
};

type ButtonState = 'Normal' | 'Hover' | 'Focus' | 'Active' | 'Selected' | 'Disabled';
type TextboxState = 'Normal' | 'Hover' | 'Focus' | 'Disabled' | 'Invalid' | 'Placeholder';
type ButtonStateProps = {
    hover?: boolean;
    focus?: boolean;
    active?: boolean;
    selected?: boolean;
    disabled?: boolean;
};
type TextboxStateProps = Pick<ButtonStateProps, 'hover' | 'focus' | 'disabled'> & {
    invalid?: boolean;
};

const captchaExamples: CaptchaExample[] = [
    { type: 'Invalid', label: 'Start Point', width: 280, value: 'CR890', inputState: 'Invalid' },
    {
        type: 'Placeholder',
        label: 'Audio Active',
        width: 280,
        inputState: 'Placeholder',
        placeholder: 'Type The Text From The Image',
    },
    { type: 'Button', label: 'Text Invalid', width: 280, value: 'YR890', inputState: 'Normal' },
    {
        type: 'Audio',
        label: 'Captcha With Button',
        width: 288,
        inputState: 'Placeholder',
        placeholder: 'Type The Text From The Image',
    },
];

const buttonStates: Record<ButtonState, ButtonStateProps> = {
    Normal: {},
    Hover: { hover: true },
    Focus: { focus: true },
    Active: { active: true },
    Selected: { selected: true },
    Disabled: { disabled: true },
};

const textboxStates: Record<TextboxState, TextboxStateProps> = {
    Normal: {},
    Hover: { hover: true },
    Focus: { focus: true },
    Disabled: { disabled: true },
    Invalid: { invalid: true },
    Placeholder: {},
};

function buttonVariant(content: 'Icon Only' | 'Icon & Text', state: ButtonState) {
    return `Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=${content}, State=${state}`;
}

function textboxVariant(state: TextboxState) {
    return `Size=Medium, Fill Mode=Solid, State=${state}`;
}

function CaptchaVerificationMessage({
    state,
    instance = false,
    hidden = false,
}: {
    state: 'Invalid' | 'Valid';
    instance?: boolean;
    hidden?: boolean;
}) {
    return (
        <div
            data-figma-name="Verification Message"
            {...(instance
                ? {
                    'data-figma-instance': 'Verification Message',
                    'data-figma-instance-variant': `State=${state}`,
                }
                : {
                    'data-figma-component': 'Verification Message',
                    'data-figma-variant': `State=${state}`,
                })}
            {...(hidden && {
                'data-figma-hidden': '',
                'aria-hidden': 'true',
            })}
            className={`k-captcha-validation-message ${state === 'Valid' ? '!k-text-success' : '!k-text-error'}`}
            data-figma-color={state === 'Valid' ? '--kendo-color-success' : '--kendo-color-error'}
            style={{
                display: 'block',
                width: 139,
                height: 20,
                margin: 0,
                fontFamily: 'Inter, sans-serif',
                fontSize: 14,
                fontStyle: 'italic',
                lineHeight: '142%',
                whiteSpace: 'nowrap',
            }}
        >
            <span data-figma-name="Verification Message" data-figma-text="Text">
                Verification Message
            </span>
        </div>
    );
}

function CaptchaVariant({ example }: { example: CaptchaExample }) {
    const { type, width, value, inputState, placeholder } = example;
    const invalid = type === 'Invalid';
    const replacedInput = type === 'Placeholder' || type === 'Audio';

    return (
        <Column name={`${type} example content`} gap={8}>
            <Captcha
                className={`captcha-source captcha-source-${type.toLowerCase()}`}
                data-figma-component="Captcha"
                data-figma-name="Captcha"
                data-figma-variant={`Type=${type}`}
                invalid={invalid}
                style={{ width }}
                value={value}
            />
            {replacedInput && (
                <Textbox
                    aria-label="Captcha text input"
                    className="captcha-variant-input"
                    data-figma-name="Input"
                    data-figma-instance="Input"
                    data-figma-instance-variant={textboxVariant(inputState)}
                    fillMode="solid"
                    placeholder={placeholder}
                    size="medium"
                    style={{ width }}
                    {...textboxStates[inputState]}
                />
            )}
            {invalid && <CaptchaVerificationMessage state="Invalid" instance />}
            {type === 'Invalid' && <CaptchaSubmitButton state="Normal" hidden />}
            {type === 'Button' && <CaptchaSubmitButton state="Normal" />}
            {type === 'Button' && <CaptchaVerificationMessage state="Invalid" instance hidden />}
        </Column>
    );
}

function CaptchaSubmitButton({ state, hidden = false }: { state: ButtonState; hidden?: boolean }) {
    return (
        <Button
            aria-hidden={hidden ? 'true' : undefined}
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={buttonVariant('Icon & Text', state)}
            {...(hidden && {
                'data-figma-hidden': '',
            })}
            fillMode="solid"
            size="medium"
            themeColor="base"
            {...buttonStates[state]}
        >
            <span data-figma-name="Label" data-figma-text="Text" data-figma-bool="Show Label">
                Submit
            </span>
        </Button>
    );
}

function CaptchaControlButton({
    icon,
    label,
    state,
    content = 'Icon Only',
}: {
    icon?: 'arrow-rotate-cw' | 'volume-up';
    label?: string;
    state: ButtonState;
    content?: 'Icon Only' | 'Icon & Text';
}) {
    return (
        <Button
            aria-label={label}
            data-figma-name="Button"
            data-figma-instance="Button"
            data-figma-instance-variant={buttonVariant(content, state)}
            fillMode="solid"
            icon={icon && (
                <Icon
                    className="k-button-icon"
                    data-figma-bool="Show Icon"
                    data-figma-instance={icon}
                    data-figma-instance-variant="Style=Outline"
                    data-figma-name="Icon Before"
                    data-figma-swap="Instance"
                    icon={icon}
                />
            )}
            size="medium"
            themeColor="base"
            {...buttonStates[state]}
        >
            {content === 'Icon & Text' && (
                <span data-figma-name="Label" data-figma-text="Text" data-figma-bool="Show Label">
                    Submit
                </span>
            )}
        </Button>
    );
}

function CaptchaControlState({
    state,
    children,
}: {
    state: ButtonState | TextboxState;
    children?: React.ReactNode;
}) {
    return (
        <Row name={`State=${state}`} gap={12} align="center">
            <span>{state}</span>
            {children}
        </Row>
    );
}

function CaptchaControlGallery() {
    const iconButtonStates: ButtonState[] = [ 'Normal', 'Hover', 'Focus', 'Active', 'Disabled' ];
    const audioButtonStates: ButtonState[] = [ ...iconButtonStates.slice(0, 4), 'Selected', 'Disabled' ];
    const submitButtonStates: ButtonState[] = [ 'Normal', 'Hover', 'Focus', 'Active', 'Disabled' ];
    const inputExamples: { state: TextboxState; value?: string; placeholder?: string }[] = [
        { state: 'Normal', value: 'Input Value' },
        { state: 'Hover', value: 'Input Value' },
        { state: 'Focus', value: 'Input Value' },
        { state: 'Disabled', value: 'Input Value' },
        { state: 'Invalid', value: 'Input Value' },
        { state: 'Placeholder', placeholder: 'Placeholder' },
    ];

    return (
        <Row name="Captcha controls" gap={32} align="start">
            <Example label="Reload Button">
                <Column name="Reload button states" gap={16}>
                    {iconButtonStates.map(state => (
                        <CaptchaControlState key={state} state={state}>
                            <CaptchaControlButton icon="arrow-rotate-cw" label="Refresh captcha" state={state} />
                        </CaptchaControlState>
                    ))}
                </Column>
            </Example>
            <Example label="Audio Button">
                <Column name="Audio button states" gap={16}>
                    {audioButtonStates.map(state => (
                        <CaptchaControlState key={state} state={state}>
                            <CaptchaControlButton icon="volume-up" label="Play audio" state={state} />
                        </CaptchaControlState>
                    ))}
                </Column>
            </Example>
            <Example label="Submit Button">
                <Column name="Submit button states" gap={16}>
                    {submitButtonStates.map(state => (
                        <CaptchaControlState key={state} state={state}>
                            <CaptchaControlButton content="Icon & Text" state={state} />
                        </CaptchaControlState>
                    ))}
                </Column>
            </Example>
            <Example label="Captcha Text Input">
                <Column name="Captcha text input states" gap={16}>
                    {inputExamples.map(({ state, value, placeholder }) => (
                        <CaptchaControlState key={state} state={state}>
                            <Textbox
                                aria-label="Captcha text input"
                                data-figma-name="Input"
                                data-figma-instance="Input"
                                data-figma-instance-variant={textboxVariant(state)}
                                data-figma-text="Text"
                                fillMode="solid"
                                placeholder={placeholder}
                                size="medium"
                                style={{ width: 174 }}
                                value={value}
                                {...textboxStates[state]}
                            />
                        </CaptchaControlState>
                    ))}
                </Column>
            </Example>
        </Row>
    );
}

function AudioVolumeControl() {
    return (
        <Example label="Audio Volume Control">
            <Frame
                name="Audio volume control frame"
                align="center"
                style={{ width: 154, height: 307, justifyContent: 'center' }}
            >
                <Slider
                    aria-label="Audio volume"
                    data-figma-name="Slider"
                    data-figma-instance="Slider"
                    data-figma-instance-variant="Orientation=Vertical, Type=Basic"
                    orientation="vertical"
                    showButtons={false}
                    showTicks={false}
                    style={{ width: 12, height: 250 }}
                    value={14}
                />
            </Frame>
        </Example>
    );
}

function CaptchaIllustrationPlaceholder() {
    return (
        <Frame
            name="Captcha illustration schematic"
            align="center"
            aria-hidden="true"
            style={{
                width: 496.923,
                height: 266,
                boxSizing: 'border-box',
                padding: 14.615,
                borderRadius: 24,
                background: 'var(--kendo-color-base)',
                justifyContent: 'center',
            }}
        >
            <Frame
                name="Captcha illustration placeholder"
                style={{
                    width: 304,
                    height: 116.923,
                    borderRadius: 4.385,
                    background: 'var(--kendo-color-app-surface)',
                    border: '1px solid var(--kendo-color-border)',
                }}
            />
        </Frame>
    );
}

export default function CaptchaFigmaPage() {
    return (
        <Page name="Captcha page" gap={96}>
            <PageHeader name="Header" gap={64}>
                <CaptchaIllustrationPlaceholder />
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1 data-figma-name="Title">Captcha</h1>
                    <p data-figma-name="Description">
                        The Captcha component distinguishes humans from bots by presenting a challenge that is
                        difficult for computer programs.
                    </p>
                </Column>
            </PageHeader>

            <Row name="Captcha component sets" gap={48} align="start">
                <ComponentSet name="Captcha" layout="row" gap={32}>
                    {captchaExamples.map(example => (
                        <Example key={example.type} label={example.label}>
                            <CaptchaVariant example={example} />
                        </Example>
                    ))}
                </ComponentSet>
                <ComponentSet name="Verification Message" layout="row" gap={32}>
                    <Example label="State=Invalid">
                        <CaptchaVerificationMessage state="Invalid" />
                    </Example>
                    <Example label="State=Valid">
                        <CaptchaVerificationMessage state="Valid" />
                    </Example>
                </ComponentSet>
            </Row>

            <Row name="Captcha control examples" gap={48} align="start">
                <CaptchaControlGallery />
                <AudioVolumeControl />
            </Row>
        </Page>
    );
}
