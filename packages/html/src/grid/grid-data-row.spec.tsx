import { classNames } from "../misc";
import { TableRow, KendoTableRowProps, KendoTableRowState } from "../table/table-row";

import { KendoComponent } from '../_types/component';
import { GRID_FOLDER_NAME, GRID_MODULE_NAME } from './constants';
const GRIDDATAROW_CLASSNAME = `k-master-row`;

const states = TableRow.states;

export type KendoGridDataRowProps = KendoTableRowProps;

export type KendoGridDataRowState = KendoTableRowState;

/**
 * A data row of the Grid; detail, group and filter rows are separate parts.
 */
export const GridDataRow: KendoComponent<KendoGridDataRowProps & KendoGridDataRowState & React.HTMLAttributes<HTMLTableRowElement>> = (
    props: KendoGridDataRowProps &
        KendoGridDataRowState &
        React.HTMLAttributes<HTMLTableRowElement>
) => (
    <TableRow
        {...props}
        className={classNames(props.className, GRIDDATAROW_CLASSNAME)}
    />
);

GridDataRow.states = states;
GridDataRow.className = GRIDDATAROW_CLASSNAME;
GridDataRow.moduleName = GRID_MODULE_NAME;
GridDataRow.folderName = GRID_FOLDER_NAME;

export default GridDataRow;
