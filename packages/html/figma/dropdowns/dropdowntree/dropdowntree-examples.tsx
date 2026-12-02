import { DropdownTree } from '../../../src/dropdowntree';
import { Input, InputClearValue, InputInnerInput } from '../../../src/input';
import { Treeview, TreeviewGroup, TreeviewItem } from '../../../src/treeview';

export const dropDownTreeSizes = [
    { name: 'Medium', value: 'medium' },
    { name: 'Small', value: 'small' },
    { name: 'Large', value: 'large' },
] as const;

export const dropDownTreeFillModes = [
    { name: 'Solid', value: 'solid' },
    { name: 'Outline', value: 'outline' },
    { name: 'Flat', value: 'flat' },
] as const;

export const dropDownTreeStates = [
    { name: 'Normal', props: {} },
    { name: 'Hover', props: { hover: true } },
    { name: 'Focus', props: { focus: true } },
    { name: 'Invalid', props: { invalid: true } },
    { name: 'Disabled', props: { disabled: true } },
    { name: 'DropDown Tree', props: { focus: true } },
] as const;

export type DropDownTreeSize = (typeof dropDownTreeSizes)[number];
export type DropDownTreeFillMode = (typeof dropDownTreeFillModes)[number];
export type DropDownTreeState = (typeof dropDownTreeStates)[number];

type DropDownTreeControlProps = {
    size: DropDownTreeSize;
    fillMode: DropDownTreeFillMode;
} & (
    | {
        component: 'DropDownTree';
        state: DropDownTreeState;
    }
    | {
        component: 'DropDownTree / Filtering';
    }
);

function TreeContent({ size, treeviewId }: { size: DropDownTreeSize['value']; treeviewId: string }) {
    return (
        <Treeview id={treeviewId} data-figma-name="TreeView" size={size}>
            <TreeviewItem text="Furniture" expanded>
                <TreeviewGroup>
                    <TreeviewItem text="Tables & Chairs" />
                    <TreeviewItem text="Sofas" />
                    <TreeviewItem text="Occasional Furniture" />
                </TreeviewGroup>
            </TreeviewItem>
            <TreeviewItem text="Decor" hasChildren />
        </Treeview>
    );
}

function FilterInput({ size }: { size: DropDownTreeSize['value'] }) {
    return (
        <div className="k-list-filter" data-figma-name="Filter List Item">
            <Input size={size} fillMode="solid" focus data-figma-name="Input">
                <InputInnerInput aria-label="Filter options" value="" />
                <InputClearValue value="" />
            </Input>
        </div>
    );
}

const expandedWidths: Record<DropDownTreeSize['name'], number> = {
    Medium: 259,
    Small: 236,
    Large: 214,
};

const filteringWidths: Record<DropDownTreeSize['name'], number> = {
    Medium: 220,
    Small: 220,
    Large: 240,
};

function DropDownTreeControl(props: DropDownTreeControlProps) {
    const { component, size, fillMode } = props;
    const filtering = component === 'DropDownTree / Filtering';
    const state = component === 'DropDownTree' ? props.state : undefined;
    const stateName = state?.name;
    const opened = filtering || stateName === 'DropDown Tree';
    const controlKey = filtering ? 'filtering' : stateName?.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const controlId = `dropdowntree-${size.value}-${fillMode.value}-${controlKey}`;
    const treeviewId = `${controlId}-tree`;
    const width = filtering
        ? filteringWidths[size.name]
        : opened
            ? expandedWidths[size.name]
            : 174;
    const popup = opened
        ? (
            <>
                {filtering && <FilterInput size={size.value} />}
                <TreeContent size={size.value} treeviewId={treeviewId} />
            </>
        )
        : undefined;
    const stateProps = state?.props ?? { focus: true };
    const variant = filtering
        ? `Size=${size.name}, Fill Mode=${fillMode.name}`
        : `Size=${size.name}, Fill Mode=${fillMode.name}, State=${stateName}`;

    return (
        <div
            data-figma-component={component}
            data-figma-variant={variant}
            style={{ position: 'relative', width: 'max-content' }}
        >
            <DropdownTree
                id={controlId}
                aria-label={filtering ? 'Select option' : 'Select item'}
                data-figma-name="DropDownTree"
                size={size.value}
                fillMode={fillMode.value}
                style={{ width }}
                value={filtering ? undefined : 'Dropdown Tree'}
                placeholder={filtering ? 'Select...' : undefined}
                popupContainerClassName={opened ? 'k-animation-container-relative' : undefined}
                treeviewId={treeviewId}
                popup={popup}
                opened={opened}
                {...stateProps}
            />
        </div>
    );
}

export function DropDownTreeExample({
    size,
    fillMode,
    state,
}: {
    size: DropDownTreeSize;
    fillMode: DropDownTreeFillMode;
    state: DropDownTreeState;
}) {
    return <DropDownTreeControl component="DropDownTree" size={size} fillMode={fillMode} state={state} />;
}

export function DropDownTreeFilteringExample({
    size,
    fillMode,
}: {
    size: DropDownTreeSize;
    fillMode: DropDownTreeFillMode;
}) {
    return <DropDownTreeControl component="DropDownTree / Filtering" size={size} fillMode={fillMode} />;
}
