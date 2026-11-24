import { Checkbox, CheckboxGroup, CheckboxItem } from '../../../src/checkbox';
import { Icon } from '../../../src/icon';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';

const sizes = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Medium' },
    { value: 'large', label: 'Large' },
] as const;

const orientations = [
    { value: 'vertical', label: 'Vertical' },
    { value: 'horizontal', label: 'Horizontal' },
] as const;

const labelPositions = [ 'After', 'Before' ] as const;

const groupItems = [
    { mode: 'Selected', state: 'Normal' },
    { mode: 'Unselected', state: 'Normal' },
    { mode: 'Unselected', state: 'Normal' },
    { mode: 'Unselected', state: 'Normal' },
    { mode: 'Unselected', state: 'Disabled' },
] as const;

function renderCheckboxGroup(
    size: typeof sizes[number],
    orientation: typeof orientations[number],
    labelPosition: typeof labelPositions[number],
) {
    const variant = `Size=${size.label}, Orientation=${orientation.label}, Label Position=${labelPosition}`;

    return (
        <CheckboxGroup
            layout={orientation.value}
            data-figma-component="CheckboxGroup"
            data-figma-variant={variant}
            data-figma-slot-inside="CheckBox Group Slot"
        >
            {groupItems.map((item, index) => {
                const id = `checkbox-group-${size.value}-${orientation.value}-${labelPosition}-${index}`;
                const checkbox = (
                    <Checkbox
                        id={id}
                        size={size.value}
                        checked={item.mode === 'Selected'}
                        disabled={item.state === 'Disabled'}
                        data-figma-name="CheckBox"
                    />
                );
                const label = (
                    <label
                        className="k-checkbox-label"
                        htmlFor={id}
                        data-figma-name="CheckBox Label"
                        data-figma-bool="Show Label"
                    >
                        <span data-figma-name="Label">Label</span>
                        <span data-figma-name="(Optional)" data-figma-hidden="" hidden>(Optional)</span>
                    </label>
                );

                return (
                    <CheckboxItem
                        key={id}
                        data-figma-instance="Checkbox"
                        data-figma-name="Checkbox"
                        data-figma-instance-variant={
                            `Size=${size.label}, Mode=${item.mode}, State=${item.state}, Label Position=${labelPosition}`
                        }
                    >
                        {labelPosition === 'Before' ? <>{label}{checkbox}</> : <>{checkbox}{label}</>}
                    </CheckboxItem>
                );
            })}
        </CheckboxGroup>
    );
}

export default function CheckboxGroupFigmaPage() {
    return (
        <Page name="CheckboxGroup page" gap={96}>
            <PageHeader name="Figma Header" gap={64}>
                <Row name="Header content" gap={64} align="center">
                    <Frame
                        name="components-checkboxgroup-schematic"
                        layout="row"
                        data-figma-fill="--kendo-color-base"
                        data-figma-sizing="fixed,fixed"
                        style={{
                            width: 496.923,
                            height: 266,
                            boxSizing: 'border-box',
                            borderRadius: 24,
                            background: 'var(--kendo-color-base)',
                            flex: 'none',
                        }}
                    />
                    <Column
                        name="Header Text"
                        gap={24}
                        data-figma-color="--kendo-color-on-app-surface"
                        data-figma-sizing="fixed,hug"
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, system-ui, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">CheckboxGroup</h1>
                        <a
                            data-figma-name="Documentation"
                            data-figma-color="--kendo-color-secondary"
                            data-figma-sizing="hug,hug"
                            href="https://www.telerik.com/kendo-react-ui/components/inputs/checkboxes/"
                        >
                            <Icon icon="hyperlink-open" size="small" data-figma-name="Icon" />
                            <span data-figma-name="Label">Documentation</span>
                        </a>
                        <p data-figma-name="Description">
                            CheckboxGroups present lists of checkboxes that allow users to make multiple selections in a list of non-mutually exclusive choices.
                        </p>
                    </Column>
                </Row>
            </PageHeader>

            <ComponentSet name="CheckboxGroup" layout="grid" columns={4} gap={48}>
                {sizes.map((size) => (
                    <Example
                        key={size.value}
                        label={size.label}
                        layout="grid"
                        columns="subgrid"
                        gap={16}
                    >
                        <LayoutGrid name={`${size.label} orientations`} columns="subgrid" gap={48}>
                            {orientations.map((orientation) => (
                                <LayoutGrid
                                    key={orientation.value}
                                    name={`${orientation.label} examples`}
                                    columns="subgrid"
                                    columnSpan={2}
                                    gap={16}
                                    style={{ columnGap: 24 }}
                                >
                                    <div
                                        data-figma-name={orientation.label}
                                        style={{ gridColumn: 'span 2' }}
                                    >
                                        {orientation.label}
                                    </div>
                                    <LayoutGrid
                                        name={`${orientation.label} label positions`}
                                        columns="subgrid"
                                        gap={24}
                                    >
                                        {labelPositions.map((labelPosition) => (
                                            <Example
                                                key={labelPosition}
                                                label={`${orientation.label} - Label ${labelPosition}`}
                                            >
                                                {renderCheckboxGroup(size, orientation, labelPosition)}
                                            </Example>
                                        ))}
                                    </LayoutGrid>
                                </LayoutGrid>
                            ))}
                        </LayoutGrid>
                    </Example>
                ))}
            </ComponentSet>
        </Page>
    );
}
