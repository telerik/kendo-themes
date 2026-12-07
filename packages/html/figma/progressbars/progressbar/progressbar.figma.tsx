import './progressbar.css';

import { Icon } from '../../../src/icon';
import { Label } from '../../../src/label';
import { NumericTextbox } from '../../../src/numerictextbox';
import { ProgressBar } from '../../../src/progressbar';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

type Direction = 'Default' | 'Reversed';
type Orientation = 'Horizontal' | 'Vertical';
type LabelPosition = 'Start Label' | 'Center Label' | 'End Label';
type ProgressState = 'Disabled' | 'Loading' | 'No Selection' | 'Selection';

type Variant = {
    direction: Direction;
    orientation: Orientation;
    labelPosition: LabelPosition;
    state: ProgressState;
};

const orientations: Orientation[] = [ 'Horizontal', 'Vertical' ];

const variants: Variant[] = [
    { direction: 'Default', orientation: 'Vertical', labelPosition: 'End Label', state: 'Disabled' },
    { direction: 'Default', orientation: 'Vertical', labelPosition: 'End Label', state: 'Selection' },
    { direction: 'Default', orientation: 'Vertical', labelPosition: 'Start Label', state: 'Disabled' },
    { direction: 'Default', orientation: 'Vertical', labelPosition: 'Start Label', state: 'Selection' },
    { direction: 'Default', orientation: 'Vertical', labelPosition: 'Start Label', state: 'No Selection' },
    { direction: 'Default', orientation: 'Horizontal', labelPosition: 'Start Label', state: 'Disabled' },
    { direction: 'Default', orientation: 'Horizontal', labelPosition: 'Start Label', state: 'Selection' },
    { direction: 'Default', orientation: 'Horizontal', labelPosition: 'Start Label', state: 'No Selection' },
    { direction: 'Default', orientation: 'Vertical', labelPosition: 'Center Label', state: 'Disabled' },
    { direction: 'Default', orientation: 'Vertical', labelPosition: 'Center Label', state: 'Selection' },
    { direction: 'Default', orientation: 'Vertical', labelPosition: 'Center Label', state: 'No Selection' },
    { direction: 'Default', orientation: 'Horizontal', labelPosition: 'Center Label', state: 'Disabled' },
    { direction: 'Default', orientation: 'Horizontal', labelPosition: 'Center Label', state: 'Selection' },
    { direction: 'Default', orientation: 'Horizontal', labelPosition: 'Center Label', state: 'No Selection' },
    { direction: 'Reversed', orientation: 'Vertical', labelPosition: 'End Label', state: 'Disabled' },
    { direction: 'Reversed', orientation: 'Vertical', labelPosition: 'End Label', state: 'Selection' },
    { direction: 'Reversed', orientation: 'Vertical', labelPosition: 'End Label', state: 'No Selection' },
    { direction: 'Reversed', orientation: 'Horizontal', labelPosition: 'End Label', state: 'Disabled' },
    { direction: 'Reversed', orientation: 'Horizontal', labelPosition: 'End Label', state: 'Selection' },
    { direction: 'Reversed', orientation: 'Horizontal', labelPosition: 'End Label', state: 'No Selection' },
    { direction: 'Default', orientation: 'Vertical', labelPosition: 'End Label', state: 'No Selection' },
    { direction: 'Default', orientation: 'Horizontal', labelPosition: 'End Label', state: 'Loading' },
    { direction: 'Default', orientation: 'Horizontal', labelPosition: 'End Label', state: 'Disabled' },
    { direction: 'Default', orientation: 'Horizontal', labelPosition: 'End Label', state: 'No Selection' },
];

function variantIdentity({ direction, orientation, labelPosition, state }: Variant) {
    return `Direction=${direction}, Orientation=${orientation}, Label Position=${labelPosition}, State=${state}`;
}

function dimensions(orientation: Orientation, width: number, height: number) {
    return orientation === 'Horizontal'
        ? { height: `${height}px`, style: { width } }
        : { width: `${width}px`, style: { height } };
}

function renderProgressBar(variant: Variant) {
    const orientation = variant.orientation === 'Horizontal' ? 'horizontal' : 'vertical';
    const value = variant.state === 'No Selection' ? '0' : '50';

    return (
        <ProgressBar
            key={variantIdentity(variant)}
            data-figma-component="ProgressBar"
            data-figma-variant={variantIdentity(variant)}
            orientation={orientation}
            labelPosition={variant.labelPosition === 'Start Label'
                ? 'start'
                : variant.labelPosition === 'Center Label' ? 'center' : 'end'}
            value={value}
            label
            disabled={variant.state === 'Disabled'}
            reverse={variant.direction === 'Reversed'}
            indeterminate={false}
            {...dimensions(
                variant.orientation,
                variant.orientation === 'Horizontal' ? 324 : 22,
                variant.orientation === 'Horizontal' ? 22 : 324,
            )}
        />
    );
}

function renderBasePart(name: 'Bar' | 'Selection', orientation: Orientation) {
    const horizontal = orientation === 'Horizontal';

    return (
        <ProgressBar
            key={`${name}-${orientation}`}
            data-figma-component={name}
            data-figma-variant={`Orientation=${orientation}`}
            orientation={horizontal ? 'horizontal' : 'vertical'}
            value={name === 'Selection' ? '100' : '0'}
            label={false}
            {...dimensions(orientation, horizontal ? 65 : 22, horizontal ? 22 : 66)}
        />
    );
}

function renderBaseSet(name: 'Bar' | 'Selection') {
    return (
        <ComponentSet key={name} name={name} gap={24}>
            <LayoutGrid name={`${name} orientations`} columns={2} gap={24}>
                {orientations.map((orientation) => (
                    <Example key={orientation} label={orientation}>
                        {renderBasePart(name, orientation)}
                    </Example>
                ))}
            </LayoutGrid>
        </ComponentSet>
    );
}

function labelPositions(direction: Direction): LabelPosition[] {
    return direction === 'Default'
        ? [ 'Start Label', 'Center Label', 'End Label' ]
        : [ 'End Label' ];
}

function renderOrientationVariants(direction: Direction, labelPosition: LabelPosition, orientation: Orientation) {
    const group = variants.filter((variant) => (
        variant.direction === direction &&
        variant.labelPosition === labelPosition &&
        variant.orientation === orientation
    ));

    return (
        <Example key={orientation} label={orientation} gap={12}>
            <Row name={`${orientation} state variants`} align="start" gap={16}>
                {group.map((variant) => (
                    <Example key={variantIdentity(variant)} label={variant.state}>
                        {renderProgressBar(variant)}
                    </Example>
                ))}
            </Row>
        </Example>
    );
}

function renderDirectionVariants(direction: Direction) {
    return (
        <Example key={direction} label={`Direction=${direction}`} gap={24}>
            <Column name={`${direction} label positions`} gap={24}>
                {labelPositions(direction).map((labelPosition) => (
                    <Example key={labelPosition} label={labelPosition} gap={16}>
                        <LayoutGrid name={`${labelPosition} orientations`} columns={2} gap={24}>
                            {orientations.map((orientation) => (
                                renderOrientationVariants(direction, labelPosition, orientation)
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </Column>
        </Example>
    );
}

function renderOptionalLabel(text: string, width: number) {
    return (
        <Label
            data-figma-name="Label"
            style={{ width, height: 24 }}
            text={text}
            optional
        />
    );
}

function Documentation() {
    return (
        <Row
            name="Documentation"
            gap={8}
            align="center"
            data-figma-color="--kendo-color-secondary"
            data-figma-sizing="hug,hug"
            style={{
                height: 28,
                fontSize: 20,
                lineHeight: 1.42,
                textTransform: 'uppercase',
                textDecoration: 'underline',
                color: 'var(--kendo-color-secondary)',
            }}
        >
            <Icon
                icon="hyperlink-open"
                aria-hidden="true"
                data-figma-name="Icon"
                data-figma-instance="hyperlink-open"
                data-figma-instance-variant="Style=Outline"
                style={{ width: 24, height: 24 }}
            />
            <span data-figma-name="Label">Documentation</span>
        </Row>
    );
}

function Header() {
    return (
        <PageHeader name="Figma Header" gap={96} align="center">
            <Frame
                name="ProgressBar illustration placeholder"
                aria-hidden="true"
                data-figma-fill="--kendo-color-base"
                style={{
                    width: 496.923,
                    height: 266,
                    borderRadius: 24,
                    background: 'var(--kendo-color-base)',
                }}
            />
            <Column name="Header text" gap={16} style={{ flex: 1 }}>
                <h1 data-figma-name="Title">ProgressBar</h1>
                <Documentation />
                <p data-figma-name="Description">ProgressBars track and display the progress of tasks.</p>
            </Column>
        </PageHeader>
    );
}

function renderSupplementalExamples() {
    return (
        <Column name="Supplemental examples" gap={32}>
            <Example label="Progress Status">
                <ProgressBar
                    orientation="horizontal"
                    labelPosition="end"
                    value="0"
                    height="12px"
                    style={{ width: 24 }}
                />
            </Example>
            <Example label="Value and Ranges">
                <Column gap={14}>
                    <Row name="Value" align="center" gap={8}>
                        {renderOptionalLabel('Value:', 42)}
                        <NumericTextbox
                            data-figma-name="NumericTextBox"
                            id="progressbar-value"
                            value="5"
                            size="medium"
                            fillMode="solid"
                            style={{ width: 80, height: 38 }}
                        />
                    </Row>
                    <Row name="Range" align="center" gap={8}>
                        {renderOptionalLabel('Min: -10', 55)}
                        <ProgressBar
                            data-figma-name="ProgressBar"
                            data-figma-instance="ProgressBar"
                            data-figma-instance-variant="Direction=Default, Orientation=Horizontal, Label Position=End Label, State=Loading"
                            orientation="horizontal"
                            labelPosition="end"
                            value="5"
                            height="22px"
                            style={{ width: 324 }}
                        />
                        {renderOptionalLabel('Max: 10', 52)}
                    </Row>
                </Column>
            </Example>
        </Column>
    );
}

export default function ProgressBarFigmaPage() {
    return (
        <Page name="ProgressBar page" gap={96}>
            <Header />
            <Column name="ProgressBar examples" gap={48}>
                <Row name="ProgressBar base sets" align="start" gap={48}>
                    {renderBaseSet('Bar')}
                    {renderBaseSet('Selection')}
                </Row>
                <ComponentSet name="ProgressBar" gap={32}>
                    <Column name="ProgressBar direction variants" gap={32}>
                        {([ 'Default', 'Reversed' ] as const).map(renderDirectionVariants)}
                    </Column>
                </ComponentSet>
                {renderSupplementalExamples()}
            </Column>
        </Page>
    );
}
