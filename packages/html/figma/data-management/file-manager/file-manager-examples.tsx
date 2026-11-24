import type { ReactNode } from 'react';
import { BreadcrumbContainer, BreadcrumbItem, BreadcrumbItemText, BreadcrumbLink } from '../../../src/breadcrumb';
import { Button } from '../../../src/button';
import { ButtonGroup } from '../../../src/button-group';
import { Checkbox } from '../../../src/checkbox';
import { FileInfo, FileManager, FileManagerBreadcrumb, FileManagerListView, FileManagerToolbar, FileManagerTreeview, FilePreview } from '../../../src/filemanager';
import { Grid, GridContainer, GridContent, GridHeader, GridHeaderCell, GridHeaderTable, GridTable } from '../../../src/grid';
import { Icon } from '../../../src/icon';
import { Label } from '../../../src/label';
import { ListViewItem } from '../../../src/listview';
import { Menu, MenuItem } from '../../../src/menu';
import { Popup } from '../../../src/popup';
import { Searchbox } from '../../../src/searchbox';
import { SplitButton } from '../../../src/split-button';
import { Splitter, SplitterPane } from '../../../src/splitter';
import { Switch } from '../../../src/switch';
import { TableTbody, TableTd, TableThead, TableRow } from '../../../src/table';
import { TreeviewItem } from '../../../src/treeview';

export type FileManagerViewName = 'List' | 'Grid';
export type FileManagerListItemState = 'Normal' | 'Selected' | 'Focus';

const fileDetails = {
    name: 'File Name',
    icon: 'file-image',
    fileType: 'Folder',
    fileSize: '0 Byte',
    fileDateCreated: 'MM/DD/YYYY  XX:XX:XX AM',
    fileDateModified: 'MM/DD/YYYY  XX:XX:XX AM',
};

const subfolderBreadcrumbPath = [
    { text: 'Folder' },
    { text: 'Sub-Folder' },
];

function RootBreadcrumb({ separatorAfter = false }: { separatorAfter?: boolean }) {
    return (
        <BreadcrumbItem root>
            <BreadcrumbLink root icon aria-label="Item">
                <Icon icon="home" />
            </BreadcrumbLink>
            {separatorAfter && <Icon className="k-breadcrumb-delimiter-icon" icon="chevron-right" size="xsmall" />}
        </BreadcrumbItem>
    );
}

export function BreadcrumbPath({ path = [] }: { path?: { text: string }[] }) {
    return (
        <BreadcrumbContainer collapsing="none">
            <RootBreadcrumb separatorAfter={path.length > 0} />
            {path.map(({ text }, index) => {
                const last = index === path.length - 1;
                return (
                    <BreadcrumbItem key={text} last={last}>
                        <BreadcrumbLink icontext last={last}>
                            <BreadcrumbItemText text={text} />
                        </BreadcrumbLink>
                        {!last && <Icon className="k-breadcrumb-delimiter-icon" icon="chevron-right" size="xsmall" />}
                    </BreadcrumbItem>
                );
            })}
        </BreadcrumbContainer>
    );
}

export function SubfolderBreadcrumbPath() {
    return <BreadcrumbPath path={subfolderBreadcrumbPath} />;
}

export function ToolbarContents({
    view = 'List',
    checked = true,
    compact = false,
}: {
    view?: FileManagerViewName;
    checked?: boolean;
    compact?: boolean;
}) {
    const size = compact ? 'small' : undefined;
    return (
        <>
            <Button size={size}>New Folder</Button>
            <Button size={size}>Upload</Button>
            <ButtonGroup>
                <Button className="k-group-start" icon="arrow-up" selected aria-label="Sort ascending" size={size} />
                <Button className="k-group-end" icon="arrow-down" aria-label="Sort descending" size={size} />
            </ButtonGroup>
            <SplitButton text="Split Button" size={size} />
            <ButtonGroup>
                <Button className="k-group-start" icon="grid-layout" selected={view === 'List'} aria-label="List view" size={size} />
                <Button className="k-group-end" icon="grid" selected={view === 'Grid'} aria-label="Grid view" size={size} />
            </ButtonGroup>
            {!compact && <div className="k-spacer" />}
            <div className="k-filemanager-details-toggle">
                <Label>View Details</Label>
                <Switch checked={checked} onLabel="ON" offLabel="OFF" aria-label="View Details" size={size} />
            </div>
            <Searchbox
                className="k-filemanager-search-tool"
                placeholder="Placeholder"
                aria-label="Search files"
                size={size}
                style={{ width: 174 }}
            />
        </>
    );
}

export function FileManagerListItemVariant({ state }: { state: FileManagerListItemState }) {
    return (
        <FileManagerListView
            data-figma-component="FileManager - List View Item"
            data-figma-variant={`State=${state}`}
            data-figma-component-part=".k-listview-item"
            data-figma-name="FileManager - List View Item"
            style={{ width: 120, height: 120, padding: 0 }}
        >
            <ListViewItem
                itemRole="option"
                ariaSetSize={1}
                ariaPosInSet={1}
                tabIndex={0}
                selected={state === 'Selected'}
                focus={state === 'Focus'}
            >
                <FilePreview name="File Name" icon="file-image" size="xxxlarge" />
            </ListViewItem>
        </FileManagerListView>
    );
}

function TreeItems() {
    return (
        <FileManagerTreeview>
            <TreeviewItem text="Folder 1" hasChildren selected ariaSelected />
            <TreeviewItem text="Folder 2" hasChildren />
        </FileManagerTreeview>
    );
}

function FileManagerListItems() {
    return (
        <FileManagerListView>
            {[ 1, 2, 3, 4, 5 ].map(position => (
                <ListViewItem
                    key={position}
                    itemRole="option"
                    ariaSetSize={5}
                    ariaPosInSet={position}
                    tabIndex={position === 1 ? 0 : -1}
                    selected={position === 4}
                    data-figma-instance="FileManager - List View Item"
                    data-figma-instance-variant={`State=${position === 4 ? 'Selected' : 'Normal'}`}
                >
                    <FilePreview name="File Name" icon="file-image" size="xxxlarge" />
                </ListViewItem>
            ))}
        </FileManagerListView>
    );
}

function GridCell({ label = 'Label' }: { label?: string }) {
    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Checkbox checked aria-label={label} data-figma-instance="Checkbox" />
            <span>{label}</span>
        </span>
    );
}

function FileManagerGridView() {
    return (
        <Grid _renderAriaRoot className="k-filemanager-grid k-grid-display-block" ariaColCount={3} ariaRowCount={5}>
            <GridHeader>
                <div className="k-grid-header-wrap k-auto-scrollable">
                    <GridHeaderTable>
                        <colgroup>
                            <col style={{ width: '33.333%' }} />
                            <col style={{ width: '33.333%' }} />
                            <col style={{ width: '33.334%' }} />
                        </colgroup>
                        <TableThead>
                            <TableRow>
                                <GridHeaderCell sortable sorted columnTitle="Name" data-figma-instance="Header Cell" />
                                <GridHeaderCell columnTitle="Date Created" data-figma-instance="Header Cell" />
                                <GridHeaderCell columnTitle="File Size" data-figma-instance="Header Cell" />
                            </TableRow>
                        </TableThead>
                    </GridHeaderTable>
                </div>
            </GridHeader>
            <GridContainer>
                <GridContent className="k-auto-scrollable">
                    <GridTable className="k-selectable">
                        <colgroup>
                            <col className="k-sorted" style={{ width: '33.333%' }} />
                            <col style={{ width: '33.333%' }} />
                            <col style={{ width: '33.334%' }} />
                        </colgroup>
                        <TableTbody>
                            {[ 1, 2, 3, 4, 5 ].map(row => (
                                <TableRow key={row} className="k-master-row" alt={row % 2 === 0} selected={row === 3}>
                                    <TableTd data-figma-instance="Grid Cell"><GridCell /></TableTd>
                                    <TableTd data-figma-instance="Grid Cell"><GridCell /></TableTd>
                                    <TableTd data-figma-instance="Grid Cell"><GridCell /></TableTd>
                                </TableRow>
                            ))}
                        </TableTbody>
                    </GridTable>
                </GridContent>
            </GridContainer>
        </Grid>
    );
}

export function FileManagerView({ view }: { view: FileManagerViewName }) {
    const listView = view === 'List';
    const height = listView ? 462 : 450;
    const toolbar = (
        <FileManagerToolbar data-figma-instance="FileManager Toolbar">
            <ToolbarContents view={view} />
        </FileManagerToolbar>
    );
    return (
        <FileManager
            data-figma-component="FileManager"
            data-figma-variant={`View=${view}`}
            style={{ width: 1000, height }}
            toolbar={toolbar}
        >
            <Splitter className="k-filemanager-splitter" panes={[
                <SplitterPane className="k-filemanager-navigation" collapsible scrollable flexBasis="185px" key="navigation">
                    <TreeItems />
                </SplitterPane>,
                <SplitterPane className="k-filemanager-content" scrollable key="content">
                    <FileManagerBreadcrumb data-figma-instance="Breadcrumb Panel">
                        <BreadcrumbPath />
                    </FileManagerBreadcrumb>
                    {listView ? <FileManagerListItems /> : <FileManagerGridView />}
                </SplitterPane>,
                <SplitterPane className="k-filemanager-preview" collapsible scrollable flexBasis="215px" key="preview" tabIndex={0}>
                    <FileInfo
                        {...fileDetails}
                        selection="single"
                        data-figma-instance="File Details"
                        data-figma-instance-variant="File Selected=true"
                    />
                </SplitterPane>,
            ]} />
        </FileManager>
    );
}

const fileDetailsParts = '.k-file-info > .k-file-preview, .k-file-info > .k-file-name, .k-file-info > .k-file-meta';

export function FileDetailsVariant({ selected }: { selected: boolean }) {
    return (
        <FileManager
            data-figma-component="File Details"
            data-figma-variant={`File Selected=${selected}`}
            data-figma-component-parts={fileDetailsParts}
            style={{ width: 1000, height: 462, flex: 'none' }}
        >
            <Splitter className="k-filemanager-splitter" panes={[
                <SplitterPane className="k-filemanager-navigation" collapsible scrollable flexBasis="185px" key="navigation" />,
                <SplitterPane className="k-filemanager-content" scrollable key="content" />,
                <SplitterPane className="k-filemanager-preview" collapsible scrollable flexBasis="215px" key="preview">
                    <FileInfo
                        {...(selected ? fileDetails : { name: 'No File Selected' })}
                        selection={selected ? 'single' : 'none'}
                    />
                </SplitterPane>,
            ]} />
        </FileManager>
    );
}

export function FileManagerToolbarView({ checked = true }: { checked?: boolean }) {
    return (
        <FileManagerToolbar
            data-figma-component={checked ? 'FileManager Toolbar' : undefined}
            data-figma-instance={checked ? undefined : 'FileManager Toolbar'}
            style={{ width: 1000 }}
        >
            <ToolbarContents checked={checked} />
        </FileManagerToolbar>
    );
}

export function FileManagerBreadcrumbView({ children = <BreadcrumbPath /> }: { children?: ReactNode }) {
    return (
        <FileManagerBreadcrumb
            data-figma-instance="Breadcrumb Panel"
            style={{ width: 594 }}
        >
            {children}
        </FileManagerBreadcrumb>
    );
}

export function FileManagerGridCellsExample() {
    return (
        <div style={{ width: 480 }}>
            <GridHeaderTable>
                <colgroup>
                    <col style={{ width: 160 }} />
                    <col style={{ width: 160 }} />
                    <col style={{ width: 160 }} />
                </colgroup>
                <TableThead>
                    <TableRow>
                        {[ 1, 2, 3 ].map(column => (
                            <GridHeaderCell
                                key={column}
                                sortable={column === 1}
                                sorted={column === 1}
                                columnTitle="Header Cell"
                                data-figma-instance="Header Cell"
                            />
                        ))}
                    </TableRow>
                </TableThead>
            </GridHeaderTable>
            <GridTable>
                <colgroup>
                    <col style={{ width: 160 }} />
                    <col style={{ width: 160 }} />
                    <col style={{ width: 160 }} />
                </colgroup>
                <TableTbody>
                    <TableRow>
                        {[ 1, 2, 3 ].map(column => (
                            <TableTd key={column} data-figma-instance="Grid Cell">Grid Cell</TableTd>
                        ))}
                    </TableRow>
                </TableTbody>
            </GridTable>
        </div>
    );
}

export function MenuPopupExample({ width, height, children }: { width: number; height: number; children: React.JSX.Element[] }) {
    return (
        <div style={{ position: 'relative', width, height }}>
            <Popup className="k-menu-popup" style={{ width }}>
                <Menu contextMenu orientation="vertical" header={false}>
                    {children}
                </Menu>
            </Popup>
        </div>
    );
}

export function SortMenuItems() {
    return [ 'Name', 'Type', 'File Size', 'Date Created', 'Date Modified' ].map(text => (
        <MenuItem key={text} text={text} data-figma-instance="Menu Item" />
    ));
}

export function RenameDeleteMenuItems() {
    return [
        <MenuItem key="rename" text="Rename" data-figma-instance="Menu Item" />,
        <MenuItem key="delete" text="Delete" data-figma-instance="Menu Item" />,
    ];
}
