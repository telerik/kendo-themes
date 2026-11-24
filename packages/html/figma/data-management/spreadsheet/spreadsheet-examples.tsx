import { Children, cloneElement, isValidElement, type ComponentProps } from 'react';
import { ActionButtons } from '../../../src/action-buttons';
import { Button } from '../../../src/button';
import {
    ColumnMenu,
    ColumnMenuItem,
    ColumnMenuItemContent,
    ColumnMenuItemWrapper,
} from '../../../src/column-menu';
import { DropdownList } from '../../../src/dropdownlist';
import { Icon } from '../../../src/icon';
import { MenuButton } from '../../../src/menu-button';
import { Searchbox } from '../../../src/searchbox';
import { AnimationContainer } from '../../../src/animation-container';
import { Treeview, TreeviewGroup, TreeviewItem } from '../../../src/treeview';
import { TabStripItem } from '../../../src/tabstrip';
import { Frame } from '../../shared/layout';
import {
    data as spreadsheetData,
    Spreadsheet,
    SpreadsheetActionBar,
    SpreadsheetHeader,
    SpreadsheetSheetsBar,
    SpreadsheetView,
} from '../../../src/spreadsheet';

type SourceCell = {
    index: number;
    left: string;
    top: string;
    width: number;
    height: number;
};

function sourceCellAt(left: string, top: string): SourceCell {
    const index = spreadsheetData.findIndex((cell) =>
        cell.props.style?.left === left &&
        cell.props.style?.top === top &&
        cell.props.className?.includes('k-spreadsheet-cell'),
    );
    if (index < 0) {
        throw new Error(`Spreadsheet source cell not found at ${left}, ${top}`);
    }

    const style = spreadsheetData[index].props.style;
    const width = Number.parseFloat(String(style.width));
    const height = Number.parseFloat(String(style.height));
    if (!Number.isFinite(width) || !Number.isFinite(height)) {
        throw new Error(`Spreadsheet source cell at ${left}, ${top} has invalid dimensions`);
    }

    return { index, left, top, width, height };
}

function cellSelector(cell: SourceCell) {
    return `.k-spreadsheet-data > .k-spreadsheet-cell[style*="left: ${cell.left}"][style*="top: ${cell.top}"]`;
}

function selectionForCells(cells: SourceCell[]) {
    const firstLeft = Math.min(...cells.map((cell) => Number.parseFloat(cell.left)));
    const firstTop = Math.min(...cells.map((cell) => Number.parseFloat(cell.top)));
    const right = Math.max(...cells.map((cell) => Number.parseFloat(cell.left) + cell.width));
    const bottom = Math.max(...cells.map((cell) => Number.parseFloat(cell.top) + cell.height));
    return (
        <div
            className="k-spreadsheet-selection k-single-selection"
            style={{
                left: `${29 + firstLeft}px`,
                top: `${29 + firstTop}px`,
                width: `${right - firstLeft + 2}px`,
                height: `${bottom - firstTop + 2}px`,
            }}
        />
    );
}

const rowCells = [
    sourceCellAt('1px', '96px'),
    sourceCellAt('101px', '96px'),
    sourceCellAt('316px', '96px'),
];
const columnCells = [ '96px', '126px', '156px', '186px', '216px', '246px' ]
    .map((top) => sourceCellAt('661px', top));

const spreadsheetRootStyle = {
    position: 'absolute' as const,
    width: 1200,
    height: 600,
};

function SpreadsheetCrop({
    name,
    selector,
    x,
    y,
    width,
    height,
    viewProps,
}: {
    name: string;
    selector: string;
    x: number;
    y: number;
    width: number;
    height: number;
    viewProps?: ComponentProps<typeof SpreadsheetView>;
}) {
    return (
        <Frame
            name={name}
            data-figma-component-part={selector}
            style={{
                position: 'relative',
                overflow: 'hidden',
                width,
                height,
                flex: 'none',
            }}
        >
            <Spreadsheet style={{ ...spreadsheetRootStyle, left: -1 - x, top: -1 - y }}>
                <SpreadsheetView {...viewProps} />
            </Spreadsheet>
        </Frame>
    );
}

export interface SpreadsheetCellVariant {
    type: 'Default' | 'Edit' | 'Filter';
    state: 'Normal' | 'Focus' | 'Selected' | 'Empty';
    cell: SourceCell;
    active?: boolean;
    selected?: boolean;
    filter?: boolean;
    edit?: boolean;
}

export const spreadsheetCellVariants: SpreadsheetCellVariant[] = [
    { type: 'Default', state: 'Normal', cell: sourceCellAt('1px', '96px') },
    { type: 'Default', state: 'Focus', cell: sourceCellAt('1px', '96px'), active: true },
    { type: 'Default', state: 'Selected', cell: sourceCellAt('316px', '96px'), selected: true },
    { type: 'Default', state: 'Empty', cell: sourceCellAt('816px', '366px') },
    { type: 'Edit', state: 'Normal', cell: sourceCellAt('546px', '126px'), active: true, edit: true },
    { type: 'Filter', state: 'Normal', cell: sourceCellAt('316px', '96px'), filter: true },
    { type: 'Filter', state: 'Focus', cell: sourceCellAt('316px', '96px'), active: true, filter: true },
    { type: 'Filter', state: 'Selected', cell: sourceCellAt('316px', '96px'), selected: true, filter: true },
];

export function SpreadsheetCellExample({ variant }: { variant: SpreadsheetCellVariant }) {
    const { cell, active, selected, filter, edit } = variant;
    const filterButton = filter ? (
        <Button
            size="small"
            fillMode="solid"
            themeColor="base"
            icon="caret-alt-down"
            style={{
                position: 'absolute',
                left: `${30 + Number.parseFloat(cell.left) + cell.width - 31}px`,
                top: `${34 + Number.parseFloat(cell.top)}px`,
            }}
        />
    ) : undefined;
    const cellEditor = edit ? (
        <div
            className="k-spreadsheet-cell-editor k-spreadsheet-formula-input"
            data-role="formulainput"
            style={{
                whiteSpace: 'pre',
                top: `${29 + Number.parseFloat(cell.top)}px`,
                left: `${30 + Number.parseFloat(cell.left)}px`,
                width: `${cell.width}px`,
                height: `${cell.height}px`,
                display: 'flex',
                alignItems: 'center',
            }}
        >
            Spreadsheet Cell
        </div>
    ) : undefined;
    const selection = selected ? selectionForCells([ cell ]) : undefined;

    return (
        <SpreadsheetCrop
            name="Native Spreadsheet cell"
            selector={cellSelector(cell)}
            x={30 + Number.parseFloat(cell.left)}
            y={30 + Number.parseFloat(cell.top)}
            width={cell.width}
            height={cell.height}
            viewProps={{
                activeCellIndex: active ? cell.index : undefined,
                selection,
                filter: filterButton,
                cellEditor,
            }}
        />
    );
}

export function RowHeaderCellExample({ selected }: { selected: boolean }) {
    return (
        <SpreadsheetCrop
            name="Native Spreadsheet row header cell"
            selector=".k-spreadsheet-row-header > div:nth-child(3)"
            x={0}
            y={125}
            width={30}
            height={30}
            viewProps={{ rowHeaderSelection: selected ? { 3: 'full' } : {} }}
        />
    );
}

export function ColumnHeaderCellExample({ selected }: { selected: boolean }) {
    return (
        <SpreadsheetCrop
            name="Native Spreadsheet column header cell"
            selector=".k-spreadsheet-column-header > div:nth-child(3)"
            x={345}
            y={0}
            width={115}
            height={30}
            viewProps={{ columnHeaderSelection: selected ? { C: 'partial' } : {} }}
        />
    );
}

export function SpreadsheetRowExample({ selected }: { selected: boolean }) {
    return (
        <SpreadsheetCrop
            name="Native Spreadsheet row"
            selector={[
                '.k-spreadsheet-row-header > div:nth-child(3)',
                ...rowCells.map(cellSelector),
                ...(selected ? [ '.k-spreadsheet-selection' ] : []),
            ].join(', ')}
            x={0}
            y={125}
            width={460}
            height={30}
            viewProps={{
                rowHeaderSelection: { 3: selected ? 'full' : null },
                selection: selected ? selectionForCells([ rowCells[1], rowCells[2] ]) : undefined,
            }}
        />
    );
}

export function SpreadsheetColumnExample({ selected }: { selected: boolean }) {
    return (
        <SpreadsheetCrop
            name="Native Spreadsheet column"
            selector={[
                ...columnCells.map(cellSelector),
                ...(selected ? [ '.k-spreadsheet-selection' ] : []),
            ].join(', ')}
            x={691}
            y={126}
            width={154}
            height={179}
            viewProps={{ selection: selected ? selectionForCells(columnCells) : undefined }}
        />
    );
}

const workbookToolbarItems = SpreadsheetHeader.defaultOptions.toolbarItems.map((item) => {
    if (item.key === 'fontname' || item.key === 'fontsize') {
        return cloneElement(item, { value: item.key === 'fontname' ? 'Arial' : '12' });
    }

    if (item.key === 'textcolor' || item.key === 'bgcolor') {
        const colorPicker = Children.only(item.props.children);
        if (!isValidElement<{ value?: string }>(colorPicker)) {
            throw new Error(`Spreadsheet toolbar item ${item.key} must contain a color picker`);
        }
        return cloneElement(item, {}, cloneElement(colorPicker, { value: '#5558e8' }));
    }

    return item;
});

const workbookTabStripItems = (
    <TabStripItem
        key="sheet"
        first
        last
        active
        value="Sheet"
        actions={
            <MenuButton
                showArrow={false}
                size="small"
                icon="chevron-down"
                fillMode="flat"
                aria-label="Sheet options"
            />
        }
    />
);

const spreadsheetFilter = (
    <>
        <div className="k-filter-range" style={{ width: 331, height: 271, top: 125, left: 130 }} />
        <span className="k-spreadsheet-filter" style={{ left: 318, top: 129 }}>
            <Icon icon="filter" />
        </span>
        <span className="k-spreadsheet-filter" style={{ left: 433, top: 129 }}>
            <Icon icon="filter-sort-asc" />
        </span>
    </>
);

export const workbookTypes = [ 'Basic', 'Sorting and Filtering', 'Comment', 'Validation' ] as const;
export type SpreadsheetWorkbookType = (typeof workbookTypes)[number];

export function SpreadsheetWorkbookExample({ type }: { type: SpreadsheetWorkbookType }) {
    const slotWidth = type === 'Sorting and Filtering' ? 1058 : 1060;
    const activeCell = type === 'Basic'
        ? sourceCellAt('101px', '96px')
        : type === 'Comment'
            ? sourceCellAt('1px', '126px')
            : type === 'Validation'
                ? sourceCellAt('316px', '126px')
                : undefined;
    const view = type === 'Sorting and Filtering'
        ? (
            <SpreadsheetView
                filter={spreadsheetFilter}
                columnHeaderSelection={{ C: 'partial' }}
                rowHeaderSelection={{ 3: 'partial' }}
            />
        )
        : (
            <SpreadsheetView
                activeCellIndex={activeCell?.index}
                selection={activeCell ? selectionForCells([ activeCell ]) : undefined}
                rowHeaderSelection={{ 3: 'partial' }}
                columnHeaderSelection={type === 'Basic' ? { B: 'partial' } : {}}
            />
        );

    return (
        <Frame
            name={`${type} workbook host`}
            data-fk-spreadsheet-host={type}
            style={{
                width: slotWidth + 2,
                height: 602,
                padding: 1,
                boxSizing: 'border-box',
            }}
        >
            <Spreadsheet
                data-figma-component="Spreadsheet"
                data-figma-variant={`Type=${type}`}
                style={{ width: slotWidth, height: 600 }}
            >
                <SpreadsheetHeader toolbarItems={workbookToolbarItems} />
                <SpreadsheetActionBar
                    cellName={type === 'Sorting and Filtering' ? 'A1:AX3' : 'B3'}
                    formula="Input Value"
                />
                {view}
                <SpreadsheetSheetsBar tabStripItems={workbookTabStripItems} />
            </Spreadsheet>
        </Frame>
    );
}

export function FilterMenuExample({ mode }: { mode: 'Condition' | 'Value' }) {
    const rows = [
        {
            key: 'condition',
            text: 'Filter By Condition',
            expanded: mode === 'Condition',
            content: mode === 'Condition'
                ? <DropdownList value="Value" aria-label="Filter by condition" />
                : undefined,
        },
        {
            key: 'value',
            text: 'Filter By Value',
            expanded: mode === 'Value',
            content: mode === 'Value' ? (
                <>
                    <Searchbox placeholder="Search" />
                    <div className="k-spreadsheet-value-treeview-wrapper">
                        <Treeview>
                            <TreeviewItem text="Value" showCheckbox expanded>
                                <TreeviewGroup>
                                    <TreeviewItem text="Value" showCheckbox checked />
                                    <TreeviewItem text="Value" showCheckbox />
                                    <TreeviewItem text="Value" showCheckbox checked />
                                </TreeviewGroup>
                            </TreeviewItem>
                        </Treeview>
                    </div>
                </>
            ) : undefined,
        },
    ] as const;

    return (
        <AnimationContainer style={{ width: 'min-content', position: 'relative', overflow: 'visible' }}>
            <ColumnMenu
                className="k-spreadsheet-filter-menu k-popup k-group k-reset"
                data-figma-component="Filter Menu"
                data-figma-variant={`Filter By=${mode}`}
            >
                <ColumnMenuItemWrapper>
                    <ColumnMenuItem text="Sort Range A To Z" />
                    <ColumnMenuItem text="Sort Range Z To A" />
                </ColumnMenuItemWrapper>
                {rows.map(({ key, text, expanded, content }) => {
                    const contentId = `spreadsheet-filter-${mode.toLowerCase()}-${key}`;
                    return (
                        <ColumnMenuItemWrapper key={key}>
                            <div className="k-expander">
                                <ColumnMenuItem
                                    text={text}
                                    aria-expanded={expanded ? 'true' : 'false'}
                                    aria-controls={contentId}
                                >
                                    <span className="k-spacer" />
                                </ColumnMenuItem>
                                {expanded && <ColumnMenuItemContent id={contentId}>{content}</ColumnMenuItemContent>}
                            </div>
                        </ColumnMenuItemWrapper>
                    );
                })}
                <ActionButtons>
                    <Button themeColor="primary">Apply</Button>
                    <Button>Clear</Button>
                </ActionButtons>
            </ColumnMenu>
        </AnimationContainer>
    );
}

const baseSpreadsheetCell = sourceCellAt('316px', '96px');

export function BaseSpreadsheetCellExample() {
    return (
        <SpreadsheetCrop
            name="_Base Spreadsheet Cell native source"
            selector={cellSelector(baseSpreadsheetCell)}
            x={30 + Number.parseFloat(baseSpreadsheetCell.left)}
            y={30 + Number.parseFloat(baseSpreadsheetCell.top)}
            width={baseSpreadsheetCell.width}
            height={baseSpreadsheetCell.height}
            viewProps={{}}
        />
    );
}

export function BaseSelectionCellExample() {
    return (
        <SpreadsheetCrop
            name="_Base Selection Cell native source"
            selector=".k-spreadsheet-row-header > div:nth-child(3)"
            x={0}
            y={125}
            width={30}
            height={30}
            viewProps={{}}
        />
    );
}
