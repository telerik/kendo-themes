import './colorpicker.css';
import { ColorEditor } from '../../../src/coloreditor';
import { ColorPicker } from '../../../src/colorpicker';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader } from '../../shared/layout';

const fillModes = [
    { name: 'Solid', value: 'solid' },
    { name: 'Outline', value: 'outline' },
    { name: 'Flat', value: 'flat' },
] as const;

const types = [
    { name: 'Text', mode: 'Selected', icon: 'foreground-color' },
    { name: 'Background', mode: 'Selected', icon: 'droplet' },
    { name: 'Color', mode: 'Selected' },
    { name: 'None', mode: 'Unselected' },
] as const;

const states = [
    { name: 'Normal' },
    { name: 'Hover', hover: true },
    { name: 'Focus', focus: true },
    { name: 'Disabled', disabled: true },
] as const;

const expandedViews = [
    { name: 'Gradient', value: 'gradient', label: 'ColorPicker - Gradient' },
    { name: 'Palette', value: 'palette', label: 'ColorPicker - PALETTE' },
] as const;

const dropdownSet = 'ColorPicker / Dropdown';
const expandedSet = 'ColorPicker / Expanded';
const secondaryColor = 'var(--kendo-color-secondary)';
const previewColor = 'color-mix(in srgb, var(--kendo-color-series-d) 80%, transparent)';

function renderDropdown(
    fillMode: typeof fillModes[number],
    type: typeof types[number],
    state: typeof states[number],
) {
    const colorProps = type.mode === 'Selected'
        ? {
            value: secondaryColor,
            ...('icon' in type && type.icon ? { valueIconName: type.icon } : {}),
        }
        : {};
    const stateProps = {
        ...('hover' in state ? { hover: true } : {}),
        ...('focus' in state ? { focus: true } : {}),
        ...('disabled' in state ? { disabled: true } : {}),
    };

    return (
        <ColorPicker
            key={`${fillMode.name}-${type.name}-${state.name}`}
            data-figma-component={dropdownSet}
            data-figma-name="DropDown"
            data-figma-variant={`Fill Mode=${fillMode.name}, Type=${type.name}, Mode=${type.mode}, State=${state.name}`}
            size="medium"
            fillMode={fillMode.value}
            style={{ width: 70 }}
            {...colorProps}
            {...stateProps}
        />
    );
}

function renderExpanded(view: typeof expandedViews[number]) {
    return (
        <Example key={view.name} label={view.label} gap={16}>
            <div
                data-figma-component={expandedSet}
                data-figma-variant={`View=${view.name}`}
            >
                <ColorPicker
                    data-figma-instance={dropdownSet}
                    data-figma-instance-variant="Fill Mode=Solid, Type=Color, Mode=Selected, State=Normal"
                    data-figma-name="ColorPicker / Dropdown"
                    size="medium"
                    fillMode="solid"
                    value={secondaryColor}
                    opened
                    popup={
                        <ColorEditor
                            size="medium"
                            group
                            view={view.value}
                            color={previewColor}
                            currentColor={secondaryColor}
                        />
                    }
                    style={{ width: 70 }}
                />
            </div>
        </Example>
    );
}

export default function ColorPickerFigmaPage() {
    return (
        <Page name="ColorPicker page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader name="Figma Header" gap={64} style={{ paddingBottom: 0, borderBottom: 0 }}>
                    <Frame
                        name="ColorPicker schematic placeholder"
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
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">ColorPicker</h1>
                        <p data-figma-name="Description">
                            The ColorPicker is a compact color selection component providing a wide color spectrum and predefined palette.
                        </p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
                    style={{
                        width: '100%',
                        height: 2,
                        background: 'var(--kendo-color-border-alt)',
                    }}
                />
            </Column>

            <ComponentSet name={dropdownSet} layout="row" gap={40}>
                {fillModes.map((fillMode) => (
                    <Column key={fillMode.value} name={`Dropdown - ${fillMode.name}`} gap={16}>
                        <div data-figma-name={`Dropdown - ${fillMode.name}`}>
                            Dropdown - {fillMode.name}
                        </div>
                        <LayoutGrid
                            name={`${fillMode.name} variants`}
                            columns={types.length + 1}
                            gap={16}
                            align="center"
                        >
                            <span>State</span>
                            {types.map((type) => (
                                <span key={type.name}>{type.name}</span>
                            ))}
                            {states.flatMap((state) => [
                                <span
                                    key={`${state.name}-label`}
                                    style={{ width: 76, textAlign: 'right' }}
                                >
                                    {state.name}
                                </span>,
                                ...types.map((type) => renderDropdown(fillMode, type, state)),
                            ])}
                        </LayoutGrid>
                    </Column>
                ))}
            </ComponentSet>

            <ComponentSet name={expandedSet} layout="row" gap={40}>
                {expandedViews.map(renderExpanded)}
            </ComponentSet>
        </Page>
    );
}
