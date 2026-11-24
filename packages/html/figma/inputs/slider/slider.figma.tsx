import type { CSSProperties, ReactNode } from 'react';
import { Button } from '../../../src/button';
import { Icon } from '../../../src/icon';
import { Slider, SliderTick } from '../../../src/slider';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './slider.css';

type Orientation = 'horizontal' | 'vertical';
type SliderType = 'single' | 'range';
type SliderStyle = CSSProperties & {
    '--kendo-slider-start': number;
    '--kendo-slider-end': number;
};

const sliderExamples = [
    { type: 'range', typeName: 'Range', orientation: 'vertical', orientationName: 'Vertical', start: 35.93, end: 66.47 },
    { type: 'range', typeName: 'Range', orientation: 'horizontal', orientationName: 'Horizontal', start: 32.02, end: 72.90 },
    { type: 'single', typeName: 'Basic', orientation: 'vertical', orientationName: 'Vertical', start: 0, end: 64.17 },
    { type: 'single', typeName: 'Basic', orientation: 'horizontal', orientationName: 'Horizontal', start: 0, end: 72.35 },
] as const;

const buttonPositions = [
    { label: 'Left', icon: 'chevron-left', action: 'Decrease' },
    { label: 'Right', icon: 'chevron-right', action: 'Increase' },
] as const;

const buttonStates = [
    { label: 'Disabled', disabled: true },
    { label: 'Focus', focus: true },
    { label: 'Active', active: true },
    { label: 'Hover', hover: true },
    { label: 'Normal' },
] as const;

const partOrientations: Orientation[] = [ 'horizontal', 'vertical' ];

function sliderStyle(orientation: Orientation, type: SliderType, start: number, end: number): SliderStyle {
    return {
        ...(orientation === 'horizontal'
            ? { width: type === 'range' ? '350px' : '428px' }
            : { height: '334px' }),
        '--kendo-slider-start': start,
        '--kendo-slider-end': end,
    };
}

function partSliderStyle(orientation: Orientation, length = 210, start = 0, end = 60): SliderStyle {
    return {
        ...(orientation === 'horizontal' ? { width: `${length}px` } : { height: `${length}px` }),
        '--kendo-slider-start': start,
        '--kendo-slider-end': end,
    };
}

function sliderTicks(orientation: Orientation) {
    return [ '0', '2', '4', '6', '8' ].map((text, index) => (
        <SliderTick
            key={text}
            label
            large
            className={index === 0 ? 'k-first' : index === 4 ? 'k-last' : undefined}
            orientation={orientation === 'vertical' ? 'vertical' : undefined}
            text={text}
            data-figma-name="Label"
            data-figma-instance="Label"
            data-figma-text="Text"
            data-figma-component-part=".k-label"
        />
    ));
}

function SliderVariant({
    example,
}: {
    example: (typeof sliderExamples)[number];
}) {
    const variant = `Type=${example.typeName}, Orientation=${example.orientationName}`;
    const ariaLabel = example.type === 'range'
        ? example.orientation === 'vertical' ? 'Vertical range slider' : 'Range slider'
        : example.orientation === 'vertical' ? 'Vertical slider' : 'Slider';
    const slider = (
        <Slider
            type={example.type}
            orientation={example.orientation}
            showButtons={example.type === 'single'}
            showTicks
            min={0}
            max={100}
            {...(example.type === 'range'
                ? { startValue: example.start, endValue: example.end }
                : { value: example.end })}
            aria-label={ariaLabel}
            data-figma-name="Slider"
            data-figma-component="Slider"
            data-figma-variant={variant}
            style={sliderStyle(example.orientation, example.type, example.start, example.end)}
        >
            {sliderTicks(example.orientation)}
        </Slider>
    );

    return (
        <Example
            label={`Slider / ${example.type === 'range' ? 'Range / ' : ''}${example.orientationName}`}
            gap={12}
        >
            {example.type === 'single' && example.orientation === 'vertical'
                ? (
                    <div className="k-slider-vertical" style={{ display: 'contents' }}>
                        <div className="k-slider-topleft" style={{ display: 'contents' }}>
                            {slider}
                        </div>
                    </div>
                )
                : slider}
        </Example>
    );
}

function SliderButtonVariant({
    position,
    state,
}: {
    position: (typeof buttonPositions)[number];
    state: (typeof buttonStates)[number];
}) {
    const variant = `Position=${position.label}, State=${state.label}`;
    const instanceVariant = `Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon Only, State=${state.label}`;

    return (
        <Example key={variant} label={state.label}>
            <Button
                type="button"
                size="medium"
                fillMode="solid"
                themeColor="base"
                rounded="full"
                icon={(
                    <Icon
                        icon={position.icon}
                        className="k-button-icon"
                        data-figma-name="Icon Before"
                        data-figma-bool="Show Icon"
                        data-figma-instance={position.icon}
                        data-figma-instance-variant="Style=Outline"
                        data-figma-swap="Instance"
                    />
                )}
                title={position.action}
                aria-label={position.action}
                tabIndex={-1}
                disabled={'disabled' in state ? state.disabled : undefined}
                focus={'focus' in state ? state.focus : undefined}
                active={'active' in state ? state.active : undefined}
                hover={'hover' in state ? state.hover : undefined}
                data-figma-name="Button"
                data-figma-instance="Button"
                data-figma-instance-variant={instanceVariant}
                data-figma-component="Slider Button"
                data-figma-variant={variant}
            />
        </Example>
    );
}

type SliderPart = 'Track' | 'Selection' | 'Slider Handle';

function SliderPartExample({
    component,
    orientation,
    variant,
    state,
}: {
    component: SliderPart;
    orientation: Orientation;
    variant: string;
    state?: 'hover' | 'focus';
}) {
    const partSelector = component === 'Track'
        ? '.k-slider-track'
        : component === 'Selection'
            ? '.k-slider-selection'
            : '.k-draghandle';

    return (
        <div
            data-figma-name={component}
            data-figma-component={component}
            data-figma-variant={variant}
            data-figma-component-part={partSelector}
        >
            <Slider
                type="single"
                orientation={orientation}
                showButtons={false}
                showTicks={false}
                value={component === 'Selection' ? 8 : component === 'Slider Handle' ? 4.8 : 3}
                min={0}
                max={8}
                hover={state === 'hover'}
                focus={state === 'focus'}
                style={partSliderStyle(orientation, 210, 0, component === 'Selection' ? 100 : 60)}
                aria-label={component === 'Slider Handle' ? 'Slider handle' : 'Slider'}
            />
        </div>
    );
}

function LabelExample() {
    const tick: ReactNode = (
        <SliderTick
            label
            large
            orientation="horizontal"
            text="3"
            style={{ position: 'absolute', left: '37.5%' }}
            data-figma-name="Label"
            data-figma-instance="Label"
            data-figma-text="Text"
            data-figma-component-part=".k-label"
        />
    );

    return (
        <Example label="Label">
            <div
                data-figma-name="Label"
                data-figma-component="Label"
                data-figma-component-part=".k-label"
            >
                <Slider
                    type="single"
                    orientation="horizontal"
                    showButtons={false}
                    showTicks
                    value={3}
                    min={0}
                    max={8}
                    style={partSliderStyle('horizontal', 210, 0, 60)}
                    aria-label="Slider"
                >
                    {tick}
                </Slider>
            </div>
        </Example>
    );
}

export default function SliderFigmaPage() {
    return (
        <Page name="Slider page" gap={96}>
            <PageHeader name="Figma Header" style={{ paddingBottom: 0, borderBottom: 0 }}>
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="components-slider-schematic"
                            aria-hidden="true"
                            data-figma-sizing="fixed,fixed"
                            data-figma-fill="--kendo-color-base"
                            style={{
                                width: 496.923,
                                height: 266,
                                borderRadius: 24,
                                background: 'var(--kendo-color-base)',
                            }}
                        />
                        <Column
                            name="Header Text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">Slider</h1>
                            <a
                                data-figma-name="Documentation"
                                href="https://www.telerik.com/kendo-react-ui/components/inputs/slider"
                                style={{ color: 'var(--kendo-color-secondary)', fontSize: 20, textTransform: 'uppercase' }}
                            >
                                <Icon icon="hyperlink-open" size="small" data-figma-name="Icon" />
                                <span data-figma-name="Label" data-figma-text="Documentation">
                                    Documentation
                                </span>
                            </a>
                            <p data-figma-name="Description">
                                The Slider component allows you to select predefined values by dragging a handle or clicking side buttons.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-stroke="--kendo-color-border-alt 50%"
                        data-figma-stroke-weight="2"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                            opacity: 0.5,
                        }}
                    />
                </Column>
            </PageHeader>

            <Row name="Slider examples" gap={96} align="start">
                <Column name="Public Slider examples" gap={48}>
                    <ComponentSet name="Slider">
                        <LayoutGrid name="Slider variants" columns={2} gap={48}>
                            {sliderExamples.map((example) => (
                                <SliderVariant
                                    key={`${example.typeName}-${example.orientationName}`}
                                    example={example}
                                />
                            ))}
                        </LayoutGrid>
                    </ComponentSet>

                    <ComponentSet name="Slider Button" layout="grid" columns={2} gap={32}>
                        {buttonPositions.map((position) => (
                            <Column key={position.label} name={`${position.label} button states`} gap={24}>
                                <Example label={`Button ${position.label}`} gap={12}>
                                    {buttonStates.map((state) => (
                                        <SliderButtonVariant
                                            key={`${position.label}-${state.label}`}
                                            position={position}
                                            state={state}
                                        />
                                    ))}
                                </Example>
                            </Column>
                        ))}
                    </ComponentSet>
                </Column>

                <Column name="Slider parts" gap={48}>
                    <ComponentSet name="Track" layout="grid" columns={2} gap={32}>
                        {partOrientations.map((orientation) => (
                            <Example key={orientation} label={orientation === 'horizontal' ? 'Horizontal' : 'Vertical'}>
                                <SliderPartExample
                                    component="Track"
                                    orientation={orientation}
                                    variant={`Orientation=${orientation === 'horizontal' ? 'Horizontal' : 'Vertical'}`}
                                />
                            </Example>
                        ))}
                    </ComponentSet>

                    <ComponentSet name="Selection" layout="grid" columns={2} gap={32}>
                        {partOrientations.map((orientation) => (
                            <Example key={orientation} label={orientation === 'horizontal' ? 'Horizontal' : 'Vertical'}>
                                <SliderPartExample
                                    component="Selection"
                                    orientation={orientation}
                                    variant={`Orientation=${orientation === 'horizontal' ? 'Horizontal' : 'Vertical'}`}
                                />
                            </Example>
                        ))}
                    </ComponentSet>

                    <ComponentSet name="Slider Handle" layout="grid" columns={3} gap={32}>
                        {([ 'Focus', 'Hover', 'Normal' ] as const).map((state) => (
                            <Example key={state} label={state}>
                                <SliderPartExample
                                    component="Slider Handle"
                                    orientation="horizontal"
                                    variant={`State=${state}`}
                                    state={state === 'Hover' ? 'hover' : state === 'Focus' ? 'focus' : undefined}
                                />
                            </Example>
                        ))}
                    </ComponentSet>

                    <LabelExample />
                </Column>
            </Row>
        </Page>
    );
}
