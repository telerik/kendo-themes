import { FloatingActionButton, FloatingActionButtonItem } from '../../../src/fab';

export const fabSizes = [
    { value: 'small', label: 'Small' },
    { value: 'medium', label: 'Regular' },
    { value: 'large', label: 'Large' },
] as const;

export const fabShapes = [
    { label: 'Pill', rounded: 'full' },
    { label: 'Rounded', rounded: 'medium' },
    { label: 'Rectangle', rounded: 'none' },
] as const;

export const fabContents = [ 'Icon Text', 'Icon' ] as const;

export const fabStates = [
    { label: 'Normal', props: {} },
    { label: 'Hover', props: { hover: true } },
    { label: 'Focus', props: { focus: true } },
    { label: 'Active', props: { active: true } },
    { label: 'Selected', props: { selected: true } },
    { label: 'Disabled', props: { disabled: true } },
] as const;

export const itemStates = [
    { label: 'Normal', props: {} },
    { label: 'Hover', props: { hover: true } },
    { label: 'Focus', props: { focus: true } },
    { label: 'Active', props: { active: true } },
    { label: 'Disabled', props: { disabled: true } },
] as const;

export const buttonPositions = [
    { label: 'Bottom', itemsPosition: 'top' },
    { label: 'Top', itemsPosition: 'bottom' },
] as const;

export const labelPositions = [
    { label: 'Left', align: 'right' },
    { label: 'Right', align: 'left' },
] as const;

type FabSize = typeof fabSizes[number];
type FabShape = typeof fabShapes[number];
type FabContent = typeof fabContents[number];
type FabState = typeof fabStates[number];
type ItemState = typeof itemStates[number];
type LabelPosition = typeof labelPositions[number];

export function renderCollapsedFab(size: FabSize, shape: FabShape, content: FabContent, state: FabState) {
    return (
        <FloatingActionButton
            data-figma-component="FloatingActionButton / Collapsed"
            data-figma-variant={`Size=${size.label}, Shape=${shape.label}, Content=${content}, State=${state.label}`}
            data-figma-name="_Base Floating Action Button"
            data-figma-instance="_Base Floating Action Button"
            size={size.value}
            rounded={shape.rounded}
            icon="star"
            text={content === 'Icon Text' ? 'Action' : undefined}
            aria-label={content === 'Icon' ? 'Action' : undefined}
            {...state.props}
        />
    );
}

export function renderSpeedDialItem(state: ItemState) {
    return (
        <FloatingActionButtonItem
            data-figma-component="FloatingActionButton / Speed Dial Item"
            data-figma-variant={`State=${state.label}`}
            icon="star"
            {...state.props}
        />
    );
}

export function renderExpandedItems(align: LabelPosition['align']) {
    return [ 1, 2, 3 ].map(index => (
        <FloatingActionButtonItem
            key={`expanded-${align}-${index}`}
            align={align}
            text="Label"
            icon="star"
            data-figma-name="FloatingActionButton / Speed Dial Item"
            data-figma-instance="FloatingActionButton / Speed Dial Item"
            data-figma-instance-variant="State=Normal"
        />
    ));
}

export function renderLabelPositionItem(position: LabelPosition) {
    return (
        <FloatingActionButtonItem
            data-figma-component="_Base Label Position"
            data-figma-variant={`Label Position=${position.label}`}
            data-figma-name="FloatingActionButton / Speed Dial Item"
            data-figma-instance="FloatingActionButton / Speed Dial Item"
            data-figma-instance-variant="State=Normal"
            align={position.align}
            text="Label"
            icon="star"
        />
    );
}
