import { Icon } from '../../../src/icon';
import {
    RadioButtonWithLabelAfter,
    RadioButtonWithLabelBefore,
    RadioGroup,
    RadioItem,
} from '../../../src/radio';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type Size = 'small' | 'medium' | 'large';
type Mode = 'Selected' | 'Unselected';
type ItemState = 'Normal' | 'Disabled';
type GroupState = 'Default' | 'Disabled';
type LabelPosition = 'After' | 'Before';
type Orientation = 'vertical' | 'horizontal';

const sizes: [Size, string][] = [
    [ 'medium', 'Medium' ],
    [ 'small', 'Small' ],
    [ 'large', 'Large' ],
];
const orientations: [Orientation, string][] = [
    [ 'vertical', 'Vertical' ],
    [ 'horizontal', 'Horizontal' ],
];
const labelPositions: LabelPosition[] = [ 'After', 'Before' ];
const groupStates: GroupState[] = [ 'Default', 'Disabled' ];
const groupItems: [Mode, ItemState][] = [
    [ 'Selected', 'Normal' ],
    [ 'Unselected', 'Normal' ],
    [ 'Unselected', 'Normal' ],
];

function renderRadio(
    id: string,
    name: string,
    size: Size,
    sizeLabel: string,
    mode: Mode,
    labelPosition: LabelPosition,
    state: ItemState,
    groupState: GroupState,
) {
    const RadioWithLabel = labelPosition === 'Before' ? RadioButtonWithLabelBefore : RadioButtonWithLabelAfter;

    return (
        <RadioItem
            key={id}
            className={groupState === 'Disabled' ? 'k-disabled' : undefined}
            data-figma-instance="RadioButton"
            data-figma-name="RadioButton"
            data-figma-instance-variant={`Size=${sizeLabel}, Mode=${mode}, Label Position=${labelPosition}, State=${state}`}
        >
            <RadioWithLabel
                id={id}
                name={name}
                size={size}
                checked={mode === 'Selected'}
                disabled={state === 'Disabled'}
                readOnly
                data-figma-name="RadioButton"
            >
                <span data-figma-name="Label">Label
                    <span
                        data-figma-name="(Optional)"
                        data-figma-hidden=""
                        aria-hidden="true"
                    >
                        (Optional)
                    </span>
                </span>
            </RadioWithLabel>
        </RadioItem>
    );
}

function renderGroup(
    size: Size,
    sizeLabel: string,
    orientation: Orientation,
    orientationLabel: string,
    labelPosition: LabelPosition,
    groupState: GroupState,
) {
    const name = `radio-group-${size}-${orientation}-${labelPosition.toLowerCase()}-${groupState.toLowerCase()}`;
    const variant = `Size=${sizeLabel}, Orientation=${orientationLabel}, Label Position=${labelPosition}, State=${groupState}`;

    return (
        <RadioGroup
            key={variant}
            layout={orientation}
            data-figma-component="RadioGroup"
            data-figma-variant={variant}
            data-figma-slot-inside="RadioGroup Slot"
        >
            {groupItems.map(([mode, defaultState], index) => {
                const itemState = groupState === 'Disabled' ? 'Disabled' : defaultState;
                return renderRadio(`${name}-${index}`, name, size, sizeLabel, mode, labelPosition, itemState, groupState);
            })}
        </RadioGroup>
    );
}

export default function RadioGroupFigmaPage() {
    return (
        <Page name="RadioGroup page" gap={96}>
            <PageHeader
                name="Figma Header"
                data-figma-sizing="hug,hug"
                style={{ paddingBottom: 0, borderBottom: 0 }}
            >
                <Column name="Header composition" gap={64} style={{ width: '100%' }}>
                    <Row name="Header content" gap={64} align="center">
                        <Frame
                            name="components-radiogroup-schematic"
                            data-figma-sizing="fixed,fixed"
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
                            name="_Base Figma Header"
                            data-figma-instance="_Base Figma Header"
                            data-figma-color="--kendo-color-on-app-surface"
                            data-figma-sizing="fixed,hug"
                            gap={24}
                            style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                        >
                            <h1 data-figma-name="Title">RadioGroup</h1>
                            <a
                                data-figma-name="Link"
                                data-figma-instance="Link"
                                data-figma-color="--kendo-color-secondary"
                                data-figma-sizing="hug,hug"
                                href="https://www.telerik.com/kendo-react-ui/components/inputs/radio/"
                            >
                                <Icon
                                    icon="hyperlink-open"
                                    size="small"
                                    data-figma-name="hyperlink-open"
                                    data-figma-instance="hyperlink-open"
                                    data-figma-instance-variant="Style=Outline"
                                    data-figma-swap="Instance"
                                    aria-hidden="true"
                                />
                                <span data-figma-name="DOCUMENTATION" data-figma-text="DOCUMENTATION">
                                    DOCUMENTATION
                                </span>
                            </a>
                            <p data-figma-name="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aliquam rhoncus magna risus, id auctor risus pulvinar eget.">
                                The RadioGroup component presents a list of radio buttons that allows users to make a single
                                selection from a predefined set of mutually exclusive options.
                            </p>
                        </Column>
                    </Row>
                    <Frame
                        name="Figma Separator"
                        data-figma-instance="Figma Separator"
                        data-figma-stroke="--kendo-color-border-alt 50%"
                        data-figma-stroke-weight="2"
                        data-figma-stretch=""
                        style={{
                            width: '100%',
                            height: 2,
                            background: 'var(--kendo-color-border-alt)',
                            opacity: 0.5,
                        }}
                    />
                </Column>
            </PageHeader>

            <ComponentSet name="RadioGroup" layout="grid" columns={4} gap={48} padding={32}>
                {sizes.map(([size, sizeLabel]) => (
                    <LayoutGrid
                        key={size}
                        name={`${sizeLabel} variants`}
                        columns="subgrid"
                        gap={48}
                    >
                        {labelPositions.map(labelPosition => (
                            <Example
                                key={`${size}-${labelPosition}`}
                                label={`${sizeLabel} RadioGroup - Label ${labelPosition}`}
                                layout="grid"
                                columns="subgrid"
                                columnSpan={2}
                                gap={16}
                            >
                                <LayoutGrid
                                    name={`${labelPosition} orientations`}
                                    columns="subgrid"
                                    gap={24}
                                    style={{ columnGap: 24 }}
                                >
                                    {orientations.map(([orientation, orientationLabel]) => (
                                        <LayoutGrid
                                            key={orientation}
                                            name={orientationLabel}
                                            columns="subgrid"
                                            columnSpan={1}
                                            gap={16}
                                        >
                                            <div data-figma-name={orientationLabel}>{orientationLabel}</div>
                                            {groupStates.map(groupState => (
                                                <Example key={groupState} label={groupState} gap={8}>
                                                    {renderGroup(
                                                        size,
                                                        sizeLabel,
                                                        orientation,
                                                        orientationLabel,
                                                        labelPosition,
                                                        groupState,
                                                    )}
                                                </Example>
                                            ))}
                                        </LayoutGrid>
                                    ))}
                                </LayoutGrid>
                            </Example>
                        ))}
                    </LayoutGrid>
                ))}
            </ComponentSet>
        </Page>
    );
}
