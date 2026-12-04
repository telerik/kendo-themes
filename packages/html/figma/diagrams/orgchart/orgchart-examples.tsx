import type { HTMLAttributes, ReactNode } from 'react';
import { Avatar } from '../../../src/avatar';
import { Button } from '../../../src/button';
import { Dialog } from '../../../src/dialog';
import { DropdownList } from '../../../src/dropdownlist';
import { Icon } from '../../../src/icon';
import { Input, InputClearValue, InputInnerInput } from '../../../src/input';
import { Menu, MenuItem } from '../../../src/menu';
import { Orgchart, OrgchartGroup, OrgchartNode, OrgchartNodeGroup } from '../../../src/orgchart';
import type { KendoOrgchartNodeProps } from '../../../src/orgchart/orgchart-node';
import { Popup } from '../../../src/popup';
import { Upload } from '../../../src/upload';

const avatarUrl = new URL('./orgchart-avatar.jpg', import.meta.url).href;
const nodeColor = '#126CA0';

const person: Pick<
    KendoOrgchartNodeProps,
    'title' | 'subtitle' | 'details' | 'color' | 'avatar' | 'avatarType' | 'menuButton'
> = {
    title: 'Name',
    subtitle: 'Position',
    details: true,
    color: nodeColor,
    avatar: avatarUrl,
    avatarType: 'image',
    menuButton: true,
};

type FigmaIdentity = HTMLAttributes<HTMLDivElement> & {
    'data-figma-component': string;
    'data-figma-variant': string;
    'data-figma-name': string;
};

type NodeAttributes = Partial<KendoOrgchartNodeProps> & HTMLAttributes<HTMLDivElement> & Partial<FigmaIdentity>;

function node(id: string, attributes: NodeAttributes = {}) {
    return <OrgchartNode key={id} {...person} {...attributes} />;
}

function orgchartStyle(width: number, height: number) {
    return { width, height, overflow: 'visible' as const };
}

function identity(type: string): FigmaIdentity {
    return {
        'data-figma-component': 'OrgChart',
        'data-figma-variant': `Type=${type}`,
        'data-figma-name': `Type=${type}`,
    };
}

function fullBleed(children: ReactNode, width: number, height: number) {
    return (
        <div
            style={{
                width,
                height,
                marginLeft: -24,
                marginTop: -24,
            }}
        >
            {children}
        </div>
    );
}

function optional(name: string) {
    return (
        <span
            data-figma-name="(Optional)"
            data-figma-text={name}
            data-figma-hidden=""
            data-fk-preserve-hidden=""
            aria-hidden="true"
            hidden
        >
            (Optional)
        </span>
    );
}

function menuShortcut(key: string) {
    return (
        <span
            key={key}
            data-figma-name="Shortcut"
            data-figma-hidden=""
            data-fk-preserve-hidden=""
            aria-hidden="true"
            hidden
        >
            ⌘C
        </span>
    );
}

export function renderOrgchartItem(view: 'Node' | 'Context Menu') {
    const height = view === 'Context Menu' ? 220 : 140;
    return (
        <Orgchart
            width="100%"
            height={`${height}px`}
            style={orgchartStyle(451, height)}
            data-orgchart-context={view === 'Context Menu' ? '' : undefined}
        >
            <OrgchartGroup level={1} orientation="vertical" justifyContent="center">
                {node(`item-${view}`, {
                    'data-figma-component': 'OrgChart Item',
                    'data-figma-variant': `View=${view}`,
                    'data-figma-name': 'OrgChart Item',
                })}
            </OrgchartGroup>
            {view === 'Context Menu' && (
                <Popup style={{ width: 140, zIndex: 1 }} aria-label="OrgChart item actions">
                    <Menu
                        orientation="vertical"
                        contextMenu
                        header={false}
                        style={{ width: 140 }}
                    >
                        <MenuItem text="Edit">{[ menuShortcut('edit') ]}</MenuItem>
                        <MenuItem text="Add NnewIitem">{[ menuShortcut('add') ]}</MenuItem>
                        <MenuItem text="Delete">{[ menuShortcut('delete') ]}</MenuItem>
                    </Menu>
                </Popup>
            )}
        </Orgchart>
    );
}

export function renderOrgchartColumn() {
    return (
        <Orgchart width="100%" height="426px" style={orgchartStyle(348, 426)}>
            <OrgchartGroup level={1} orientation="vertical" justifyContent="center">
                {fullBleed(
                    <OrgchartNodeGroup
                        title="Team"
                        subtitle="Brief Description"
                        orientation="vertical"
                        data-figma-name="OrgChart Column"
                    >
                        {node('column-1')}
                        {node('column-2')}
                        {node('column-3')}
                    </OrgchartNodeGroup>,
                    348,
                    426,
                )}
            </OrgchartGroup>
        </Orgchart>
    );
}

export function renderOrgchartRow() {
    return (
        <Orgchart width="100%" height="210px" style={orgchartStyle(996, 210)}>
            <OrgchartGroup level={1} orientation="vertical" justifyContent="center">
                {fullBleed(
                    <OrgchartNodeGroup
                        title="Team"
                        subtitle="Brief Description"
                        orientation="horizontal"
                        data-figma-name="OrgChart Row"
                    >
                        {node('row-1')}
                        {node('row-2')}
                        {node('row-3')}
                    </OrgchartNodeGroup>,
                    996,
                    210,
                )}
            </OrgchartGroup>
        </Orgchart>
    );
}

export function renderOrgchartBasic() {
    const horizontalLine = {
        position: 'absolute' as const,
        left: 150,
        top: 123,
        width: 648,
        height: 1,
    };
    const verticalLine = (left: number) => ({
        position: 'absolute' as const,
        left,
        top: 123,
        width: 1,
        height: 39,
    });

    return (
        <Orgchart
            width="100%"
            height="354px"
            style={orgchartStyle(948, 354)}
            {...identity('Basic')}
        >
            <OrgchartGroup level={1} orientation="vertical" justifyContent="center">
                {fullBleed(
                    <div style={{ position: 'relative', width: 948, height: 354 }}>
                        <div
                            className="k-orgchart-line k-orgchart-line-h"
                            aria-hidden="true"
                            style={horizontalLine}
                        />
                        {[ 150, 474, 798 ].map(left => (
                            <div
                                key={left}
                                className="k-orgchart-line k-orgchart-line-v"
                                aria-hidden="true"
                                style={verticalLine(left)}
                            />
                        ))}
                        {node('basic-root', {
                            lineBottom: true,
                            button: true,
                            buttonIcon: 'minus',
                            style: { position: 'absolute', left: 324, top: 0, width: 300 },
                        })}
                        <div
                            style={{
                                position: 'absolute',
                                left: 0,
                                top: 162,
                                display: 'flex',
                                gap: 24,
                            }}
                        >
                            {node('basic-left', { style: { width: 300, flex: 'none' } })}
                            {node('basic-middle', {
                                lineBottom: true,
                                style: { width: 300, flex: 'none' },
                            })}
                            {node('basic-right', { style: { width: 300, flex: 'none' } })}
                        </div>
                        {node('basic-leaf', {
                            style: { position: 'absolute', left: 324, top: 270, width: 300 },
                        })}
                    </div>,
                    948,
                    354,
                )}
            </OrgchartGroup>
        </Orgchart>
    );
}

export function renderOrgchartGrouping() {
    return (
        <Orgchart
            width="100%"
            height="902px"
            style={orgchartStyle(1000, 902)}
            {...identity('Grouping')}
        >
            <OrgchartGroup level={1} orientation="vertical" justifyContent="center">
                {fullBleed(
                    <>
                        <OrgchartNodeGroup
                            title="CEO Team"
                            subtitle="Brief Description"
                            orientation="horizontal"
                            lineBottom
                            button
                            buttonIcon="minus"
                        >
                            {node('ceo-1')}
                            {node('ceo-2')}
                            {node('ceo-3')}
                        </OrgchartNodeGroup>
                        <OrgchartNodeGroup
                            title="Managers"
                            subtitle="Brief Description"
                            orientation="horizontal"
                            lineBottom
                            button
                            buttonIcon="minus"
                        >
                            {node('manager-1')}
                            {node('manager-2')}
                        </OrgchartNodeGroup>
                        <OrgchartNodeGroup title="Engineering" subtitle="Brief Description" orientation="vertical">
                            {node('engineer-1')}
                            {node('engineer-2')}
                        </OrgchartNodeGroup>
                    </>,
                    1000,
                    902,
                )}
            </OrgchartGroup>
        </Orgchart>
    );
}

function uploadAvatar() {
    return (
        <div data-figma-name="Avatar" style={{ display: 'flex', alignItems: 'center', gap: 8, minHeight: 64 }}>
            <Avatar type="icon" size="large" themeColor="base" aria-hidden="true">
                <Icon icon="user" />
            </Avatar>
            <span data-figma-name="Image.jpg">Image.jpg</span>
            <Button icon="trash" fillMode="flat" size="small" aria-label="Remove avatar" data-figma-name="Remove avatar" />
        </div>
    );
}

export function renderOrgchartEditingDialog() {
    return (
        <div
            data-figma-component="OrgChart"
            data-figma-variant="Type=Editing Dialog"
            data-figma-name="Type=Editing Dialog"
            style={{
                position: 'relative',
                width: 634,
                height: 661,
                overflow: 'hidden',
                background: '#858f9e',
                transform: 'translateZ(0)',
            }}
        >
            <Dialog
                title="Edit"
                actions={[ 'x' ]}
                actionButtonsAlign="start"
                modal={false}
                actionButtons={
                    <>
                        <Button themeColor="primary">Save</Button>
                        <Button>Cancel</Button>
                    </>
                }
                style={{ position: 'absolute', left: 126, top: 64, width: 382, height: 534 }}
            >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label htmlFor="orgchart-parent">Parent {optional('Parent')}</label>
                        <DropdownList
                            id="orgchart-parent"
                            value="Stephanie Howell"
                            size="medium"
                            fillMode="solid"
                        />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label htmlFor="orgchart-name">Name {optional('Name')}</label>
                        <Input style={{ display: 'flex', alignItems: 'center' }}>
                            <InputInnerInput id="orgchart-name" value="Jane Miller" readOnly />
                            <InputClearValue value="Jane Miller" />
                        </Input>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label htmlFor="orgchart-title">Title {optional('Title')}</label>
                        <Input style={{ display: 'flex', alignItems: 'center' }}>
                            <InputInnerInput id="orgchart-title" value="UX Lead" readOnly />
                            <InputClearValue value="UX Lead" />
                        </Input>
                    </div>
                    {uploadAvatar()}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                        <label htmlFor="upload-input">Upload New Avatar {optional('Upload New Avatar')}</label>
                        <Upload
                            empty
                            buttonText="Select Files..."
                            aria-label="Upload New Avatar"
                        />
                    </div>
                </div>
            </Dialog>
        </div>
    );
}
