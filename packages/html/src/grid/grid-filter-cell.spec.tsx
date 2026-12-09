import { classNames } from "../misc";

import { KendoComponent } from '../_types/component';
import { GRID_FOLDER_NAME, GRID_MODULE_NAME } from './constants';
const GRIDFILTERCELL_CLASSNAME = `k-filtercell`;

/**
 * The content of a filter row cell: the filter editor, optionally followed by a `k-filtercell-operator` element.
 * Render it inside the filter row's `TableTd`; the `td` is what receives focus.
 */
export const GridFilterCell: KendoComponent<React.HTMLAttributes<HTMLDivElement>> = (
    props: React.HTMLAttributes<HTMLDivElement>
) => {
    const { children, ...other } = props;

    return (
        <div
            {...other}
            className={classNames(props.className, GRIDFILTERCELL_CLASSNAME)}
        >
            <div className="k-filtercell-wrapper">
                {children}
            </div>
        </div>
    );
};

GridFilterCell.className = GRIDFILTERCELL_CLASSNAME;
GridFilterCell.moduleName = GRID_MODULE_NAME;
GridFilterCell.folderName = GRID_FOLDER_NAME;

export default GridFilterCell;
