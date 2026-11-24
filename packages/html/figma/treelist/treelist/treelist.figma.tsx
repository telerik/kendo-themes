import type { ReactNode } from 'react';
import { Button } from '../../../src/button';
import { CheckboxWithLabelAfter } from '../../../src/checkbox';
import { DatePicker } from '../../../src/datepicker';
import { Dialog } from '../../../src/dialog';
import { DropdownList } from '../../../src/dropdownlist';
import { FormField, FormNormal } from '../../../src/form';
import { GridContainer, GridContent, GridHeader, GridHeaderCell, GridHeaderTable, GridTable, GridToolbar } from '../../../src/grid';
import { Icon } from '../../../src/icon';
import { Input, InputClearValue, InputInnerInput } from '../../../src/input';
import { nextId } from '../../../src/misc';
import { NumericTextbox } from '../../../src/numerictextbox';
import { Overlay } from '../../../src/overlay';
import { Searchbox } from '../../../src/searchbox';
import { TableRow, TableTbody, TableTd, TableThead } from '../../../src/table';
import { TreeList } from '../../../src/treelist';
import { Column, ComponentSet, Example, Frame, LayoutGrid, Page, PageHeader, Row } from '../../shared/layout';
import './treelist.css';

const treeListExamples = [
    { type: 'Overview', label: 'Basic' },
    { type: 'Filtering', label: 'Filtering' },
    { type: 'Sorting', label: 'Sorting' },
    { type: 'Multiple Sorting', label: 'Multiple Sorting' },
    { type: 'Basic Editing', label: 'Basic Editing' },
    { type: 'Inline Editing', label: 'Inline Editing' },
    { type: 'In-Cell', label: 'In Cell Editing' },
    { type: 'Editing - External Form', label: 'TreeList - Editing - External Form' },
] as const;

const states = [ 'Normal', 'Hover', 'Sorted', 'Focus' ] as const;
const modes = [ 'Default', 'Collapsed', 'Expanded' ] as const;
const levels = [
    { label: 'Level 0', index: 0 },
    { label: 'Level 1', index: 1 },
    { label: 'Level 2', index: 2 },
] as const;

type TreeListType = (typeof treeListExamples)[number]['type'];
type TreeItemState = (typeof states)[number];
type TreeItemMode = (typeof modes)[number];
type TreeItemLevel = (typeof levels)[number]['index'];
type TreeItemComponent = 'Root Item' | 'Child Item';
type FilterKind = 'Text' | 'Date' | 'Number';

function HeaderDocumentation() {
    return (
        <Row
            name="Documentation"
            gap={8}
            align="center"
            style={{
                color: 'var(--kendo-color-secondary)',
                fontSize: 20,
                lineHeight: '28px',
                textDecoration: 'underline',
                textTransform: 'uppercase',
            }}
        >
            <Frame
                name="Documentation icon frame"
                layout="row"
                gap={0}
                align="center"
                style={{ width: 24, height: 24, justifyContent: 'center', flex: 'none' }}
            >
                <Icon icon="hyperlink-open" data-figma-name="hyperlink-open" aria-hidden="true" />
            </Frame>
            <span data-figma-name="Label" data-figma-text="Documentation">
                Documentation
            </span>
        </Row>
    );
}

function LabeledCheckbox({
    id,
    size = 'medium',
    checked = true,
}: {
    id: string;
    size?: 'small' | 'medium';
    checked?: boolean;
}) {
    return (
        <span
            data-figma-instance="Checkbox"
            data-figma-name="Checkbox"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 4, flex: 'none' }}
        >
            <CheckboxWithLabelAfter id={id} checked={checked} size={size} aria-label="Label">
                <span data-figma-name="Label" data-figma-bool="Show Label">Label</span>
                <span
                    data-figma-name="(Optional)"
                    data-figma-hidden=""
                    aria-hidden="true"
                    hidden
                >
                    (Optional)
                </span>
            </CheckboxWithLabelAfter>
        </span>
    );
}

function HeaderCheckbox() {
    return <LabeledCheckbox id={nextId('treelist-header-checkbox')} />;
}

function HeaderCell({
    sorted = false,
    sortOrder,
    filterMenu = false,
}: {
    sorted?: boolean;
    sortOrder?: number;
    filterMenu?: boolean;
}) {
    return (
        <GridHeaderCell
            data-figma-instance="Header Cell"
            role="columnheader"
            sortable={sorted}
            sorted={sorted}
            menu={filterMenu ? 'filter' : undefined}
            aria-sort={sorted ? 'ascending' : undefined}
        >
            <span className="k-cell-inner">
                <span className="k-link" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <HiddenSource name="Icon">
                        <HeaderCheckbox />
                    </HiddenSource>
                    <span className="k-column-title" data-figma-name="Text">Header Cell</span>
                    {sorted && (
                        <span className="k-sort-icon" data-figma-name="Sort Icon">
                            <Icon icon="sort-asc-small" />
                        </span>
                    )}
                    {sortOrder !== undefined && (
                        <span className="k-sort-order" data-figma-name="Indicator">{sortOrder}</span>
                    )}
                </span>
                {filterMenu && (
                    <a className="k-grid-header-menu k-grid-filter-menu" aria-label="Filter">
                        <Icon icon="filter" />
                    </a>
                )}
            </span>
        </GridHeaderCell>
    );
}

function ColumnGroup({ widths, sortedColumn = -1 }: { widths: number[]; sortedColumn?: number }) {
    return (
        <colgroup>
            {widths.map((width, index) => (
                <col
                    key={index}
                    className={index === sortedColumn ? 'k-sorted' : undefined}
                    style={{ width }}
                />
            ))}
        </colgroup>
    );
}

function HeaderRow({ widths, type }: { widths: number[]; type: TreeListType }) {
    const sorting = type === 'Sorting';
    const multipleSorting = type === 'Multiple Sorting';
    const filterMenu = type === 'Filtering';

    return (
        <GridHeader>
            <div className="k-grid-header-wrap">
                <GridHeaderTable role="none">
                    <ColumnGroup widths={widths} />
                    <TableThead role="rowgroup">
                        <TableRow role="row" aria-rowindex={1}>
                            {widths.map((_, index) => (
                                <HeaderCell
                                    key={index}
                                    sorted={(sorting && index === 0)
                                        || (multipleSorting && index < 2)}
                                    sortOrder={multipleSorting && index === 0 ? 1 : undefined}
                                    filterMenu={filterMenu}
                                />
                            ))}
                        </TableRow>
                        {filterMenu && (
                            <TableRow className="k-filter-row" role="row" aria-rowindex={2}>
                                <FilterCell kind="Text" />
                                <FilterCell kind="Date" />
                                <FilterCell kind="Number" value="Text" />
                                <FilterCell kind="Number" value="#" />
                            </TableRow>
                        )}
                    </TableThead>
                </GridHeaderTable>
            </div>
        </GridHeader>
    );
}

function ButtonLabel({ children }: { children: string }) {
    return (
        <>
            <span data-figma-name="Label" data-figma-text="Text" data-figma-bool="Show Label">
                {children}
            </span>
            <span
                data-figma-name="Number"
                data-figma-bool="Show Number"
                data-figma-hidden=""
                aria-hidden="true"
                style={{
                    display: 'inline-flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    minWidth: 16,
                    position: 'absolute',
                    visibility: 'hidden',
                }}
            >
                <span data-figma-name="Number" data-figma-text="Number Text">1</span>
            </span>
        </>
    );
}

function HiddenSource({ name, children }: { name: string; children: ReactNode }) {
    return (
        <div data-figma-name={name} data-figma-hidden="" aria-hidden="true" hidden>
            {children}
        </div>
    );
}

function TreeListToolbar({ treeId }: { treeId: string }) {
    return (
        <GridToolbar
            data-figma-instance="Grid Toolbar"
            data-figma-name="Grid Toolbar"
            data-figma-slot-inside="Grid Toolbar Slot"
            role="toolbar"
            aria-label="TreeList toolbar"
            aria-controls={treeId}
        >
            <HiddenSource name="Locale">
                <span data-figma-name="Label">Locale:</span>
                <DropdownList
                    data-figma-instance="DropDownList"
                    value="en-US"
                    size="small"
                    aria-label="Locale"
                />
            </HiddenSource>
            <Button
                data-figma-instance="Add New"
                themeColor="primary"
                icon="star"
            >
                <ButtonLabel>Add New</ButtonLabel>
            </Button>
            <HiddenSource name="Export">
                <Button data-figma-instance="Export" icon="star">
                    <ButtonLabel>Export</ButtonLabel>
                </Button>
            </HiddenSource>
            <HiddenSource name="Search">
                <Searchbox
                    data-figma-instance="Search"
                    placeholder="Input Value"
                    aria-label="Search"
                />
            </HiddenSource>
        </GridToolbar>
    );
}

function HiddenFilterOptions({ label }: { label: string }) {
    return (
        <HiddenSource name="Filter Operators">
            <DropdownList
                data-figma-instance="DropDownList"
                className="k-dropdown-operator"
                arrowIconName="filter"
                value="Dropdown List"
                size="small"
                aria-label={`${label} operator`}
            />
            <DropdownList
                data-figma-instance="DropDownList"
                className="k-dropdown-operator"
                arrowIconName="filter"
                value="Dropdown List"
                size="small"
                aria-label={`${label} operator`}
            />
        </HiddenSource>
    );
}

function FilterCell({ kind, value }: { kind: FilterKind; value?: string }) {
    const label = kind === 'Text' ? 'Input' : kind === 'Date' ? 'Date' : value || 'Number';

    return (
        <TableTd
            data-figma-instance="Filter Cell"
            data-figma-instance-variant={`Type=${kind}`}
            role="gridcell"
            aria-label={`${label} filter`}
        >
            <div className="k-filtercell">
                <div className="k-filtercell-wrapper">
                    {kind === 'Text' && (
                        <Input data-figma-instance="Input" size="small" fillMode="solid">
                            <InputInnerInput aria-label="Input filter" value="Input" />
                            <InputClearValue value="Input" />
                        </Input>
                    )}
                    {kind === 'Date' && (
                        <DatePicker
                            data-figma-instance="DatePicker"
                            value="1/21/2021"
                            size="small"
                            aria-label="Date filter"
                        />
                    )}
                    {kind === 'Number' && (
                        <NumericTextbox
                            data-figma-instance="NumericTextBox"
                            value={value}
                            size="small"
                            aria-label={`${label} filter`}
                        />
                    )}
                    <div className="k-filtercell-operator">
                        <HiddenFilterOptions label={label} />
                        <Button
                            data-figma-instance="Clear Button"
                            disabled
                            icon="filter-clear"
                            aria-label={`Clear ${label} filter`}
                        />
                    </div>
                </div>
            </div>
        </TableTd>
    );
}

function TreeItemIcon({ mode, component }: { mode: TreeItemMode; component: TreeItemComponent }) {
    const icon = mode === 'Collapsed' ? 'chevron-right' : 'chevron-down';

    if (mode === 'Default' && component === 'Root Item') {
        return (
            <span data-figma-name="Icon Before" data-figma-hidden="" aria-hidden="true" hidden>
                <Icon className="k-treelist-toggle" icon={icon} data-figma-name="chevron-down" />
            </span>
        );
    }

    if (mode === 'Default') {
        return (
            <span
                data-figma-name="Icon Before"
                style={{
                    width: 24,
                    height: 24,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flex: 'none',
                }}
            >
                <Icon
                    className="k-treelist-toggle"
                    icon={icon}
                    data-figma-name="chevron-down"
                    data-figma-hidden=""
                    style={{ visibility: 'hidden' }}
                />
            </span>
        );
    }

    return (
        <span
            data-figma-name="Icon Before"
            style={{
                width: 24,
                height: 24,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flex: 'none',
            }}
        >
            <Icon className="k-treelist-toggle" icon={icon} data-figma-name="chevron-down" />
        </span>
    );
}

function TreeItemCell({
    component,
    variant,
    label,
    mode,
    state,
    level,
    instance = false,
}: {
    component: TreeItemComponent;
    variant: string;
    label: string;
    mode: TreeItemMode;
    state: TreeItemState;
    level?: TreeItemLevel;
    instance?: boolean;
}) {
    const identity = instance
        ? {
            'data-figma-instance': component,
            'data-figma-instance-variant': variant,
            'data-figma-name': component,
        }
        : {
            'data-figma-component': component,
            'data-figma-variant': variant,
        };
    const expanded = mode === 'Expanded' ? 'true' : mode === 'Collapsed' ? 'false' : undefined;

    return (
        <TableTd
            {...identity}
            className={state === 'Sorted' ? 'k-sorted' : undefined}
            role="gridcell"
            aria-expanded={expanded}
            style={level === undefined ? undefined : { paddingLeft: 36 + level * 18 }}
            focus={state === 'Focus'}
        >
            <TreeItemIcon mode={mode} component={component} />
            <span data-figma-name="TreeList Item">{label}</span>
        </TableTd>
    );
}

function itemVariant(
    component: TreeItemComponent,
    level: TreeItemLevel | undefined,
    mode: TreeItemMode,
    state: TreeItemState,
) {
    return [
        ...(level === undefined ? [] : [ `Level=${levels[level].label}` ]),
        `Mode=${mode}`,
        `State=${state}`,
    ].join(', ');
}

function ItemSample({
    component,
    level,
    mode,
    state,
}: {
    component: TreeItemComponent;
    level?: TreeItemLevel;
    mode: TreeItemMode;
    state: TreeItemState;
}) {
    const variant = itemVariant(component, level, mode, state);
    const label = component === 'Root Item' ? 'Root Item' : `Child Item Level${level}`;
    const treeId = nextId('tree-item');

    return (
        <TreeList
            id={nextId('tree-item-root')}
            _renderAriaRoot
            ariaRootId={treeId}
            ariaColCount={1}
            ariaRowCount={1}
            style={{ width: 'max-content' }}
        >
            <GridTable style={{ width: 'max-content' }}>
                <TableTbody>
                    <TableRow hover={state === 'Hover'} role="row">
                        <TreeItemCell
                            component={component}
                            variant={variant}
                            label={label}
                            mode={mode}
                            state={state}
                            level={level}
                        />
                    </TableRow>
                </TableTbody>
            </GridTable>
        </TreeList>
    );
}

function itemModeLabel(component: TreeItemComponent, level: TreeItemLevel | undefined, mode: TreeItemMode) {
    if (component === 'Root Item') {
        return mode === 'Default' ? 'Root Item' : `Root Item - ${mode}`;
    }

    const levelName = levels[level ?? 0].label;
    return mode === 'Default'
        ? `Child Item - ${levelName}`
        : `Child Item ${levelName} - ${mode}`;
}

function TreeItemExamples({ component, level }: { component: TreeItemComponent; level?: TreeItemLevel }) {
    return (
        <LayoutGrid
            name={`${component}${level === undefined ? '' : ` ${levels[level].label}`} modes`}
            columns={3}
            gap={32}
        >
            {modes.map((mode) => {
                const label = itemModeLabel(component, level, mode);
                return (
                    <Example key={mode} label={label} gap={16}>
                        <Column name={`${label} states`} gap={12}>
                            {states.map((state) => (
                                <Example
                                    key={state}
                                    label={state === 'Hover' ? 'HOVER (ONLY IN A ROW)' : state}
                                    gap={8}
                                >
                                    <ItemSample component={component} level={level} mode={mode} state={state} />
                                </Example>
                            ))}
                        </Column>
                    </Example>
                );
            })}
        </LayoutGrid>
    );
}

function DataCell({ children = 'Grid Cell', command = false }: { children?: ReactNode; command?: boolean }) {
    return (
        <TableTd
            data-figma-instance="Grid Cell"
            data-figma-name="Grid Cell"
            className={command ? 'k-command-cell' : undefined}
            role="gridcell"
            style={command ? { paddingInlineEnd: 7 } : undefined}
        >
            {typeof children === 'string'
                ? <span data-figma-name="Text">{children}</span>
                : children}
        </TableTd>
    );
}

function InputValue({ width }: { width?: number } = {}) {
    return (
        <Input
            data-figma-instance="Input"
            size="small"
            fillMode="solid"
            style={width ? { width } : undefined}
        >
            <InputInnerInput aria-label="Input Value" value="Input Value" />
            <InputClearValue value="Input Value" />
        </Input>
    );
}

function EditControls() {
    return (
        <span
            data-figma-instance="Control Buttons"
            data-figma-name="Control Buttons"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, whiteSpace: 'nowrap' }}
        >
            <Button
                data-figma-instance="Paste / Normal"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Primary, Content=Icon & Text, State=Normal"
                themeColor="primary"
                icon="star"
            >
                <ButtonLabel>Edit</ButtonLabel>
            </Button>
            <Button
                data-figma-instance="Paste / Normal"
                data-figma-instance-variant="Size=Medium, Fill Mode=Solid, Theme Color=Base, Content=Icon & Text, State=Normal"
                themeColor="base"
                icon="star"
            >
                <ButtonLabel>Remove</ButtonLabel>
            </Button>
        </span>
    );
}

function TreeDataRow({
    index,
    level,
    columns,
    type,
    variantState = 'Normal',
    actions = false,
}: {
    index: number;
    level?: TreeItemLevel;
    columns: number;
    type: TreeListType;
    variantState?: TreeItemState;
    actions?: boolean;
}) {
    const component: TreeItemComponent = level === undefined ? 'Root Item' : 'Child Item';
    const mode: TreeItemMode = 'Expanded';
    const variant = itemVariant(component, level, mode, variantState);
    const item = level === undefined ? 'Root Item' : type === 'Filtering'
        ? `Child Item Level ${level}`
        : type === 'In-Cell' && level === 0
            ? 'Child Item Level 0'
            : `Child Item Level${level}`;

    return (
        <TableRow
            key={`${component}-${index}`}
            alt={index % 2 === 1}
            role="row"
            aria-rowindex={index + 2}
            aria-expanded="true"
        >
            <TreeItemCell
                component={component}
                variant={variant}
                label={item}
                mode={mode}
                state={variantState}
                level={level}
                instance
            />
            {Array.from({ length: columns - 1 }, (_, column) => (
                <DataCell key={column} command={actions && column === columns - 2}>
                    {actions && column === columns - 2 ? <EditControls /> : 'Grid Cell'}
                </DataCell>
            ))}
        </TableRow>
    );
}

function RootAndChildren({ columns, type }: { columns: number; type: TreeListType }) {
    return (
        <>
            <TreeDataRow index={0} columns={columns} type={type} />
            <TreeDataRow index={1} level={0} columns={columns} type={type} />
            <TreeDataRow index={2} level={1} columns={columns} type={type} />
            <TreeDataRow index={3} level={2} columns={columns} type={type} />
        </>
    );
}

function EditableRows({ type, columns }: { type: TreeListType; columns: number }) {
    if (type === 'Basic Editing') {
        return (
            <>
                <TableRow role="row" aria-rowindex={2}>
                    <DataCell><InputValue /></DataCell>
                    {Array.from({ length: columns - 1 }, (_, index) => <DataCell key={index} />)}
                </TableRow>
                <TreeDataRow index={1} level={0} columns={columns} type={type} />
                <TreeDataRow index={2} level={1} columns={columns} type={type} />
                <TreeDataRow index={3} level={2} columns={columns} type={type} />
            </>
        );
    }

    if (type === 'Inline Editing' || type === 'Editing - External Form') {
        return (
            <>
                <TableRow role="row" aria-rowindex={2}>
                    <DataCell><InputValue /></DataCell>
                    <DataCell><InputValue /></DataCell>
                    <DataCell>
                        <LabeledCheckbox id={nextId('treelist-inline-checkbox')} />
                    </DataCell>
                    <DataCell command><EditControls /></DataCell>
                </TableRow>
                <TreeDataRow index={1} level={0} columns={columns} type={type} actions />
                <TreeDataRow index={2} level={1} columns={columns} type={type} actions />
                <TreeDataRow index={3} level={2} columns={columns} type={type} actions />
            </>
        );
    }

    return (
        <>
            <TableRow role="row" aria-rowindex={2}>
                <DataCell><InputValue /></DataCell>
                <DataCell><InputValue /></DataCell>
                <DataCell>
                    <DatePicker data-figma-instance="DatePicker" value="1/21/2021" size="small" />
                </DataCell>
                <DataCell>
                    <NumericTextbox data-figma-instance="NumericTextBox" value="Text" size="small" />
                </DataCell>
                <DataCell>
                    <LabeledCheckbox id={nextId('treelist-edit-checkbox')} />
                </DataCell>
            </TableRow>
            <TreeDataRow index={1} level={0} columns={columns} type={type} />
            <TreeDataRow index={2} level={1} columns={columns} type={type} />
            <TreeDataRow index={3} level={2} columns={columns} type={type} />
        </>
    );
}

function ExternalForm() {
    const actionButtons = (
        <>
            <Button
                data-figma-instance="Button"
                style={{ width: 140 }}
                themeColor="primary"
                icon="star"
            >
                <ButtonLabel>Save</ButtonLabel>
            </Button>
            <Button
                data-figma-instance="Button"
                style={{ width: 140 }}
                icon="star"
            >
                <ButtonLabel>Cancel</ButtonLabel>
            </Button>
        </>
    );

    return (
        <>
            <Overlay data-figma-name="Overlay" />
            <Dialog
                data-figma-instance="Dialog"
                data-figma-name="Dialog"
                title="Please confirm"
                modal={false}
                actionButtons={actionButtons}
                actionButtonsAlign="center"
                style={{ width: 320, height: 270 }}
            >
                <FormNormal size="small" formButtons={null} tag="div">
                    <FormField
                        label="Label"
                        editor={<InputValue width={172} />}
                    />
                    <FormField
                        label="Label"
                        editor={<InputValue width={172} />}
                    />
                    <LabeledCheckbox id={nextId('treelist-dialog-checkbox')} size="small" />
                </FormNormal>
            </Dialog>
        </>
    );
}

function TreeListVariant({ type }: { type: TreeListType }) {
    const widths = type === 'In-Cell' ? [ 258, 120, 120, 120, 120 ] : [ 258, 160, 160, 160 ];
    const treeId = nextId('treelist');
    const editable = [ 'Basic Editing', 'Inline Editing', 'In-Cell', 'Editing - External Form' ].includes(type);
    const toolbar = editable ? <TreeListToolbar treeId={treeId} /> : undefined;
    const sortedColumn = type === 'Sorting' ? 0 : type === 'Multiple Sorting' ? 1 : -1;
    const externalForm = type === 'Editing - External Form';

    return (
        <TreeList
            data-figma-component="TreeList"
            data-figma-variant={`Type=${type}`}
            data-figma-slot-inside="TreeList Slot"
            id={nextId('treelist-root')}
            _renderAriaRoot
            ariaRootId={treeId}
            ariaColCount={widths.length}
            ariaRowCount={type === 'Filtering' ? 6 : 5}
            toolbar={toolbar}
            style={{
                width: 740,
                ...(externalForm ? { minHeight: 270, transform: 'translate(0, 0)' } : {}),
            }}
        >
            <HeaderRow widths={widths} type={type} />
            <GridContainer>
                <GridContent>
                    <GridTable role="none">
                        <ColumnGroup widths={widths} sortedColumn={sortedColumn} />
                        <TableTbody role="rowgroup">
                            {type === 'Basic Editing'
                                || type === 'Inline Editing'
                                || type === 'In-Cell'
                                || externalForm
                                ? <EditableRows type={type} columns={widths.length} />
                                : <RootAndChildren columns={widths.length} type={type} />}
                        </TableTbody>
                    </GridTable>
                </GridContent>
            </GridContainer>
            {externalForm && <ExternalForm />}
        </TreeList>
    );
}

function TreeListSet() {
    return (
        <ComponentSet name="TreeList" layout="grid" columns={2} gap={64}>
            {treeListExamples.map(({ type, label }) => (
                <Example key={type} label={label} gap={16}>
                    <TreeListVariant type={type} />
                </Example>
            ))}
        </ComponentSet>
    );
}

function RootItemSet() {
    return (
        <ComponentSet name="Root Item">
            <TreeItemExamples component="Root Item" />
        </ComponentSet>
    );
}

function ChildItemSet() {
    return (
        <ComponentSet name="Child Item" gap={32}>
            {levels.map(({ label, index }) => (
                <Example key={label} label={`Child Item - ${label}`} gap={16}>
                    <TreeItemExamples component="Child Item" level={index} />
                </Example>
            ))}
        </ComponentSet>
    );
}

export default function TreeListFigmaPage() {
    return (
        <Page name="TreeList page" data-figma-page="treelist" gap={96}>
            <PageHeader name="Header" gap={64}>
                <Frame
                    name="Illustration placeholder"
                    aria-hidden="true"
                    style={{
                        width: 496.923,
                        height: 266,
                        borderRadius: 24,
                        background: 'var(--kendo-color-base)',
                    }}
                />
                <Column
                    name="Header text"
                    gap={24}
                    style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                >
                    <h1>TreeList</h1>
                    <HeaderDocumentation />
                    <p>
                        TreeLists allow users to view and manipulate large amounts of hierarchical data
                        presented as a table.
                    </p>
                </Column>
            </PageHeader>

            <Column name="TreeList component and base parts" gap={96}>
                <TreeListSet />
                <RootItemSet />
                <ChildItemSet />
            </Column>
        </Page>
    );
}
