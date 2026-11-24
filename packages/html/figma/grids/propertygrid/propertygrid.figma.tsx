import type { ReactNode } from 'react';
import { PropertyGrid } from '../../../src/propertygrid';
import { Button } from '../../../src/button';
import { DropdownList } from '../../../src/dropdownlist';
import { GridContainer, GridContent, GridFooter, GridTable, GridToolbar } from '../../../src/grid';
import { Icon } from '../../../src/icon';
import { InputClearValue } from '../../../src/input';
import { TableRow, TableTbody, TableTd } from '../../../src/table';
import { ToolbarSeparator } from '../../../src/toolbar';
import { Textbox } from '../../../src/textbox';
import { Column, Example, Frame, Page, PageHeader, Row } from '../../shared/layout';

const description = 'The PropertyGrid UI component provides a structured interface for displaying and editing the properties of objects in an application.';

type PropertyRowData = {
    name: string;
    level: number;
    expanded?: boolean;
    editor?: boolean;
    value?: string;
};

const properties: PropertyRowData[] = [
    { name: 'Root Item', level: 0, expanded: true, value: '{Object}' },
    { name: 'Child Item Level0', level: 1, expanded: true, value: '{Object}' },
    { name: 'Child Item Level2', level: 2, editor: true },
    { name: 'Child Item Level2', level: 2, value: 'Read-Only Value' },
    { name: 'Child Item Level1', level: 1, value: 'Value' },
    { name: 'Child Item Level1', level: 1, value: 'Value' },
];

function HiddenLayer({ name, children }: { name: string; children?: ReactNode }) {
    return (
        <div data-figma-name={name} data-figma-hidden="" aria-hidden="true">
            {children}
        </div>
    );
}

function SearchControl() {
    return (
        <div style={{ width: 178, height: 38, flex: '0 0 178px' }}>
            <Textbox
                style={{ width: 178 }}
                prefix={<Icon icon="search" />}
                placeholder="Search..."
                aria-label="Search properties"
            />
            <HiddenLayer name="Icons">
                <>
                    <span data-figma-name="Validation Icon">
                        <Icon icon="warning-circle" variant="solid" size="small" />
                    </span>
                    <span data-figma-name="Clear Button">
                        <InputClearValue value="Search..." />
                    </span>
                </>
            </HiddenLayer>
            <HiddenLayer name="Separator After" />
            <HiddenLayer name="Suffix">
                <span data-figma-name="icon-container">
                    <Icon data-figma-name="envelope" icon="envelope" size="small" />
                </span>
            </HiddenLayer>
        </div>
    );
}

function SortControl() {
    return (
        <div style={{ width: 140, height: 38, flex: '0 0 140px' }}>
            <DropdownList
                style={{ width: 140 }}
                value="Sort: A-Z"
                aria-label="Sort order"
            />
            <HiddenLayer name="Icon Before">
                <Icon icon="star" size="small" />
            </HiddenLayer>
            <HiddenLayer name="Number">
                <span
                    data-figma-name="Number"
                    style={{
                        fontFamily: 'Inter',
                        fontSize: 16,
                        fontWeight: 400,
                        lineHeight: '24px',
                        whiteSpace: 'nowrap',
                    }}
                >
                    1
                </span>
            </HiddenLayer>
            <HiddenLayer name="Validation Icon">
                <Icon icon="warning-circle" size="xsmall" />
            </HiddenLayer>
            <HiddenLayer name="Spin Button">
                <>
                    <span data-figma-name="Down">
                        <Icon icon="caret-alt-down" size="small" />
                    </span>
                    <span data-figma-name="Up">
                        <Icon icon="caret-alt-up" size="small" />
                    </span>
                </>
            </HiddenLayer>
        </div>
    );
}

function PropertyEditor() {
    return (
        <div style={{ display: 'inline-block', width: 167, height: 38, overflow: 'visible' }}>
            <Textbox style={{ width: 167 }} value="Value" aria-label="Child Item Level2" />
            <HiddenLayer name="Prefix">
                <span data-figma-name="icon-container">
                    <Icon data-figma-name="envelope" icon="envelope" size="small" />
                </span>
            </HiddenLayer>
            <HiddenLayer name="Separator Before" />
            <span data-figma-name="Icons">
                <HiddenLayer name="Validation Icon">
                    <Icon icon="warning-circle" variant="solid" size="small" />
                </HiddenLayer>
            </span>
            <HiddenLayer name="Separator After" />
            <HiddenLayer name="Suffix">
                <span data-figma-name="icon-container">
                    <Icon data-figma-name="envelope" icon="envelope" size="small" />
                </span>
            </HiddenLayer>
        </div>
    );
}

function PropertyRows({ groupIndex }: { groupIndex: number }) {
    const firstRowIndex = groupIndex * (properties.length + 1) + 2;

    return properties.map((property, index) => (
        <TableRow
            key={`${groupIndex}-${index}`}
            alt={index % 2 === 1}
            role="row"
            aria-rowindex={firstRowIndex + index}
            {...(property.expanded ? { 'aria-expanded': 'true' } : {})}
        >
            <TableTd
                className="k-table-group-td k-group-cell"
                role="presentation"
                style={property.level === 0 ? { paddingTop: 10.5, paddingBottom: 10.5 } : undefined}
            />
            <TableTd
                role="gridcell"
                aria-colindex={1}
                style={{
                    paddingRight: 8,
                    ...(property.level === 0 ? { paddingTop: 10.5, paddingBottom: 10.5 } : {}),
                }}
                {...(property.expanded ? { 'aria-expanded': 'true' } : {})}
            >
                {Array.from({ length: property.level + 1 }, (_, iconIndex) => (
                    <Icon
                        key={iconIndex}
                        className="k-treelist-toggle"
                        icon={iconIndex === property.level && property.expanded ? 'chevron-down' : 'none'}
                        aria-hidden="true"
                        {...(!property.expanded && iconIndex === 0
                            ? {
                                'data-figma-name': 'Icon Before',
                                style: { visibility: 'hidden' },
                            }
                            : {})}
                    />
                ))}
                <span style={{ whiteSpace: 'nowrap' }}>{property.name}</span>
            </TableTd>
            <TableTd
                role="gridcell"
                aria-colindex={2}
                style={{
                    ...(property.editor
                        ? { paddingTop: 4, paddingBottom: 4 }
                        : property.level === 0
                            ? { paddingTop: 10.5, paddingBottom: 10.5 }
                            : {}),
                }}
            >
                {property.editor
                    ? <PropertyEditor />
                    : <span style={{ whiteSpace: 'nowrap' }}>{property.value}</span>}
            </TableTd>
        </TableRow>
    ));
}

function GroupRow({ groupIndex }: { groupIndex: number }) {
    const rowIndex = groupIndex * (properties.length + 1) + 1;

    return (
        <TableRow className="k-grouping-row" role="row" aria-rowindex={rowIndex}>
            <TableTd colspan={3} role="gridcell" aria-expanded="true">
                <div className="k-grouping-row-content">
                    <Icon icon="chevron-down" aria-hidden="true" />
                    <span className="k-grouping-row-text">Group 1</span>
                </div>
            </TableTd>
        </TableRow>
    );
}

function PropertyGridExample() {
    return (
        <PropertyGrid
            data-figma-component="Property Grid"
            style={{ width: 434, height: 756 }}
            _renderAriaRoot
            ariaRootId="propertygrid-aria-root"
            ariaColCount={2}
            ariaRowCount={14}
            toolbar={(
                <GridToolbar resizable aria-label="PropertyGrid toolbar" aria-controls="propertygrid-aria-root">
                    <SearchControl />
                    <SortControl />
                    <ToolbarSeparator
                        style={{
                            alignSelf: 'center',
                            flex: '0 0 1px',
                            width: 1,
                            height: 20,
                            boxSizing: 'border-box',
                        }}
                    />
                    <Button icon="categorize" aria-label="Categorize" />
                    <Button icon="info-circle" aria-label="Info" />
                </GridToolbar>
            )}
        >
            <GridContainer>
                <GridContent className="k-auto-scrollable">
                    <GridTable role="none">
                        <colgroup>
                            <col style={{ width: 24 }} />
                            <col style={{ width: 221 }} />
                            <col style={{ width: 187 }} />
                        </colgroup>
                        <TableTbody role="rowgroup">
                            <GroupRow groupIndex={0} />
                            <PropertyRows groupIndex={0} />
                            <GroupRow groupIndex={1} />
                            <PropertyRows groupIndex={1} />
                        </TableTbody>
                    </GridTable>
                </GridContent>
            </GridContainer>
            <GridFooter style={{ height: 40, boxSizing: 'border-box', padding: '8px 12px' }}>
                <span
                    data-figma-color="--kendo-color-on-app-surface"
                    style={{ color: 'var(--kendo-color-on-app-surface)', whiteSpace: 'nowrap' }}
                >
                    Selected Property Details Info.
                </span>
            </GridFooter>
        </PropertyGrid>
    );
}

export default function PropertyGridPage() {
    return (
        <Page name="PropertyGrid page" gap={96}>
            <Column name="Header and separator" gap={32}>
                <PageHeader
                    name="Figma Header"
                    gap={64}
                    style={{ paddingBottom: 0, borderBottom: 0 }}
                >
                    <Column
                        name="Header Text"
                        gap={24}
                        style={{ width: 1050, fontFamily: 'Roboto, Inter, sans-serif' }}
                    >
                        <h1 data-figma-name="Title">PropertyGrid</h1>
                        <div
                            data-figma-name="Link"
                            data-figma-instance="Link"
                            data-figma-hidden=""
                            aria-hidden="true"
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
                        </div>
                        <p data-figma-name="Description">{description}</p>
                    </Column>
                </PageHeader>
                <Frame
                    name="Figma Separator"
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

            <Row name="Property Grid example" align="start">
                <Example label="Property Grid" data-figma-name="Property Grid">
                    <PropertyGridExample />
                </Example>
            </Row>
        </Page>
    );
}
