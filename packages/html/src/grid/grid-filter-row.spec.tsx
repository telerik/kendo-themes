import { classNames } from "../misc";
import { TableRow, KendoTableRowProps } from "../table/table-row";

import { KendoComponent } from '../_types/component';
import { GRID_FOLDER_NAME, GRID_MODULE_NAME } from './constants';
const GRIDFILTERROW_CLASSNAME = `k-filter-row`;

export type KendoGridFilterRowProps = KendoTableRowProps;

/**
 * The header row holding one filter cell (`TableTd`) per column.
 */
export const GridFilterRow: KendoComponent<KendoGridFilterRowProps & React.HTMLAttributes<HTMLTableRowElement>> = (
    props: KendoGridFilterRowProps &
        React.HTMLAttributes<HTMLTableRowElement>
) => (
    <TableRow
        {...props}
        className={classNames(props.className, GRIDFILTERROW_CLASSNAME)}
    />
);

GridFilterRow.className = GRIDFILTERROW_CLASSNAME;
GridFilterRow.moduleName = GRID_MODULE_NAME;
GridFilterRow.folderName = GRID_FOLDER_NAME;

export default GridFilterRow;
