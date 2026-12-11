import { Grid, GridHeader, GridHeaderTable, GridHeaderCell, GridContainer, GridContent, GridTable, GridDataRow, GridFilterRow, GridFilterCell } from '@specs/grid';
import { TableThead, TableTbody, TableRow, TableTd } from '@specs/table';
import { withBehavior } from '../runtime/withBehavior';
import { gridWithFilterRowBehavior } from '../behaviors/grid.behavior';
import { InteractiveDropdownList } from './InteractiveDropdownList';

export type Column = { field: string; title: string; width?: number };
export type Row = { id: number; [field: string]: unknown };

export type InteractiveGridProps = {
    columns: Column[];
    data: Row[];
    /** columns with a DropDownList in the filter row: field -> options */
    filterOptions?: Record<string, string[]>;
    filterDefault?: string;
    'aria-label'?: string;
    /** spec features (`Grid.features`, default off): keyboard navigation, row selection */
    navigation?: boolean;
    selection?: boolean;
};

const HEADER_ROWS = 2; // header row + filter row

export const InteractiveGrid = withBehavior<InteractiveGridProps>(Grid, gridWithFilterRowBehavior, {
    render: (View, { columns, data, filterOptions = {}, filterDefault, ...props }, api) => {
        // Roving tabindex only exists with keyboard navigation; without it cells are not focusable.
        const tabIndex = (row: number, col: number) => (api.features.navigation ? api.tabIndex(row, col) : undefined);

        const cols = (
            <colgroup>
                {columns.map(c => <col key={c.field} style={c.width ? { width: c.width } : undefined} />)}
            </colgroup>
        );

        return (
            <View
                {...props}
                {...api.rootProps}
                _renderAriaRoot
                ariaColCount={columns.length}
                ariaRowCount={data.length + HEADER_ROWS}
                children={(
                    <>
                        <GridHeader>
                            <div className="k-grid-header-wrap">
                                <GridHeaderTable role="none">
                                    {cols}
                                    <TableThead role="rowgroup">
                                        <TableRow role="row" data-key="header">
                                            {columns.map((c, ci) => (
                                                <GridHeaderCell key={c.field} columnTitle={c.title} role="columnheader"
                                                    focus={api.isFocused(0, ci)} tabIndex={tabIndex(0, ci)} />
                                            ))}
                                        </TableRow>
                                        <GridFilterRow role="row" data-key="filter">
                                            {columns.map((c, ci) => (
                                                <TableTd key={c.field} role="gridcell" aria-label={`${c.title} filter`} data-field={c.field}
                                                    focus={api.isFocused(1, ci)} tabIndex={tabIndex(1, ci)}>
                                                    {filterOptions[c.field] && (
                                                        <GridFilterCell>
                                                            <InteractiveDropdownList
                                                                data={filterOptions[c.field]}
                                                                defaultValue={filterDefault}
                                                                aria-label={`${c.title} filter`} />
                                                        </GridFilterCell>
                                                    )}
                                                </TableTd>
                                            ))}
                                        </GridFilterRow>
                                    </TableThead>
                                </GridHeaderTable>
                            </div>
                        </GridHeader>
                        <GridContainer>
                            <GridContent>
                                <GridTable role="none">
                                    {cols}
                                    <TableTbody role="rowgroup">
                                        {data.map((row, ri) => {
                                            const r = ri + HEADER_ROWS;
                                            const key = String(row.id);
                                            const selected = api.isSelected(key);
                                            return (
                                                <GridDataRow key={key} role="row" alt={ri % 2 === 1}
                                                    data-key={key} selected={selected} aria-selected={selected}>
                                                    {columns.map((c, ci) => (
                                                        <TableTd key={c.field} role="gridcell"
                                                            focus={api.isFocused(r, ci)} tabIndex={tabIndex(r, ci)}>
                                                            {String(row[c.field])}
                                                        </TableTd>
                                                    ))}
                                                </GridDataRow>
                                            );
                                        })}
                                        {!data.length && (
                                            <TableRow className="k-grid-norecords">
                                                <TableTd colspan={columns.length}>No records available.</TableTd>
                                            </TableRow>
                                        )}
                                    </TableTbody>
                                </GridTable>
                            </GridContent>
                        </GridContainer>
                    </>
                )}
            />
        );
    }
});
