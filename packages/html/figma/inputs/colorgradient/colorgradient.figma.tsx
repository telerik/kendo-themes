import { ColorGradient } from '../../../src/colorgradient';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const blue = 'rgb(75, 95, 250)';
const canvasProps = {
    gradientStyle: { background: blue },
    dragHandleStyle: { top: '17px', left: '185px' },
    alphaStyle: { background: `linear-gradient(to top, transparent, ${blue})` },
};

const modes = [
    { label: 'RGBA', value: 'rgba' },
    { label: 'HSVA', value: 'hsva' },
    { label: 'HEX', value: 'hex' },
] as const;

const handleTypes = [
    { value: 'Slider', part: '.k-hue-slider .k-draghandle' },
    { value: 'Canvas', part: '.k-hsv-draghandle' },
] as const;

const handleStates = ['Normal', 'Hover', 'Focus'] as const;

export default function ColorGradientFigmaPage() {
    return (
        <Page name="ColorGradient page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <Column name="Figma Header" gap={64} style={{ width: 1610.923 }}>
                    <PageHeader
                        name="_Base Figma Header"
                        data-figma-instance="_Base Figma Header"
                        gap={64}
                        align="center"
                        style={{ paddingBottom: 0, borderBottom: 0 }}
                    >
                        <Frame
                            name="components-colorgradient-schematic"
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
                        <Column
                            name="Header text"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">ColorGradient</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                href="https://www.telerik.com/kendo-react-ui/components/inputs/colorgradient"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 8,
                                    width: 'fit-content',
                                    textDecoration: 'underline',
                                }}
                            >
                                <Icon
                                    icon="hyperlink-open"
                                    size="small"
                                    data-figma-name="hyperlink-open"
                                    data-figma-instance="hyperlink-open"
                                    data-figma-instance-variant="Style=Outline"
                                    data-figma-swap="Instance"
                                />
                                <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                    DOCUMENTATION
                                </span>
                            </a>
                            <p data-figma-name="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.">
                                The ColorGradient component enables intuitive color selection through canvas, sliders,
                                or manual input of specific color values.
                            </p>
                        </Column>
                    </PageHeader>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        data-figma-fill="--kendo-color-border-alt"
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                        }}
                    />
                </Column>
            </Column>

            <LayoutGrid name="ColorGradient canvas and modes" columns={2} gap={64} align="start">
                <Example label="Color CANVAS">
                    <ColorGradient
                        {...canvasProps}
                        data-figma-component="ColorGradient / Canvas"
                        data-figma-component-part=".k-colorgradient-canvas"
                    />
                </Example>

                <Example label="Color Mode" gap={16}>
                    <ComponentSet name="ColorGradient / ColorMode" layout="column" gap={36} padding={20}>
                        {modes.map(({ label, value }) => (
                            <Example key={label} label={label}>
                                <ColorGradient
                                    {...canvasProps}
                                    mode={value}
                                    data-figma-component="ColorGradient / ColorMode"
                                    data-figma-variant={`Color Mode=${label}`}
                                    data-figma-component-part=".k-colorgradient-inputs"
                                />
                            </Example>
                        ))}
                    </ComponentSet>
                </Example>
            </LayoutGrid>

            <ComponentSet name="ColorGradient / Handles" layout="column" gap={32} padding={20}>
                <LayoutGrid name="Handle type and state variants" columns={2} gap={48} align="start">
                    {handleTypes.map(({ value, part }) => (
                        <Example key={value} label={`${value} HANDLE`} gap={24}>
                            <Column name={`${value} handle states`} gap={32}>
                                {handleStates.map(state => (
                                    <ColorGradient
                                        key={`${value}-${state}`}
                                        {...canvasProps}
                                        hoverHandle={state === 'Hover'}
                                        focusHandle={state === 'Focus'}
                                        data-figma-component="ColorGradient / Handles"
                                        data-figma-variant={`Type=${value}, State=${state}`}
                                        data-figma-component-part={part}
                                    />
                                ))}
                            </Column>
                        </Example>
                    ))}
                </LayoutGrid>
            </ComponentSet>

            <Example label="ColorGradient">
                <ColorGradient
                    {...canvasProps}
                    data-figma-component="ColorGradient"
                />
            </Example>
        </Page>
    );
}
