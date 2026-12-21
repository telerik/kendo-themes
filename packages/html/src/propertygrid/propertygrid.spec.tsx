import { classNames } from '../misc';
import { KendoGridProps } from '../grid';
import { TreeList } from '../treelist';

import { KendoComponent } from '../_types/component';
import { PROPERTYGRID_FOLDER_NAME, PROPERTYGRID_MODULE_NAME } from './constants';
const PROPERTYGRID_CLASSNAME = 'k-property-grid';

const states = [];

const options = {};

const defaultOptions = {};

/**
 * @aria {role="toolbar"} The toolbar is a collection of command buttons and inputs.
 * @aria {aria-label} Clarifies the purpose of the toolbar.
 * @aria {aria-controls=".k-grid-aria-root id"} Points to the id of the element with role=treegrid.
 * @aria {role="treegrid"} Sets the proper role for the PropertyGrid component.
 * @aria {aria-colcount} The total number of columns. In the vertical layout each row has a single cell, so the value is 1.
 * @aria {aria-rowcount} The total number of rows in the table.
 * @aria {role="none"} Negates the default semantic role of the <table> element.
 * @aria {role="rowgroup"} Required as the owner <table> element has its semantic role removed.
 * @aria {role="row"} Required as the owner <table> element has its semantic role removed.
 * @aria {aria-rowindex} Row number.
 * @aria {role="gridcell"} Required as the owner <table> element has its semantic role removed.
 * @aria {aria-colindex} Col number. In the vertical layout the single gridcell of each row has aria-colindex="1".
 * @aria {aria-level} The nesting level of the row. It matches the --kendo-treelist-level value of the row (root items are level 1).
 * @aria {aria-selected="true"} Set on the selected row, which also has the k-selected class. Selection is row-based.
 * @aria {aria-expanded} Set on the currently expanded row(s). In a grouping row (k-grouping-row) it is set on the gridcell that holds the group toggle and label, not on the row.
 * @aria {role="presentation"} The group cells (k-group-cell) that indent the rows under a grouping row have no semantic meaning.
 * @aria {aria-hidden="true"} Removes the expand/collapse icon and the grouping-row chevron from the accessibility tree.
 * @aria {aria-hidden="true"} The column resize handle (k-resize-handle) is pointer-only and is hidden from assistive technologies. The keyboard alternative is the "Resize Column" item of the context menu, which opens a dialog for setting the column size.
 * @aria {aria-pressed} The Categorize and Info toolbar toggle buttons render aria-pressed="true" when they are on (k-selected) and aria-pressed="false" when they are off.
 * @aria {role="img"} The modified marker (k-dirty) of a modified cell (k-dirty-cell) is exposed as an image.
 * @aria {aria-label="Modified"} Gives the modified marker a text alternative.
 * @aria {aria-labelledby} The input of an in-cell editor references the id of the property name: the name cell in the horizontal layout, the k-property-grid-name element in the vertical layout.
 * @ux {Property list} Displays properties and their current values in a two-column layout (horizontal) or with the value below the name (vertical).
 * @ux {Hierarchy indent} Each row sets the --kendo-treelist-level CSS variable (root items are level 1) and the cell that holds the tree has the k-treelist-hierarchy-cell class. The theme indents that cell by its level. Only rows with children render a toggle icon. Rows without the variable keep the blank-icon indent.
 * @ux {Vertical layout} Each row has a single gridcell. The k-property-grid-cell wrapper holds a k-property-grid-name block (with the toggle) above a k-property-grid-value block. The cell carries k-grid-edit-cell while its value is edited, and the column resize handle is not available.
 * @ux {Column resize} A handle (k-resize-handle) over the divider between the columns appears on hover (k-hover) and while dragging (k-active). A "Resize column" tooltip shows on hover. The handle is pointer-only; the "Resize Column" context-menu item opens a dialog with a numeric input and Cancel and Apply buttons.
 * @ux {Grouping} Properties are organized into collapsible category sections.
 * @ux {Inline editing} Values are edited using appropriate input controls inline.
 * @ux {Search} A search input matches property names and values (case-insensitive) and expands parent items to show nested matches.
 */
export const PropertyGrid: KendoComponent<KendoGridProps & React.HTMLAttributes<HTMLDivElement>> = (
    props: KendoGridProps &
        React.HTMLAttributes<HTMLDivElement>
) => (
    <TreeList
        {...props}
        className={classNames(
            PROPERTYGRID_CLASSNAME,
            props.className
        )}
    >
        {props.children}
    </TreeList>
);

PropertyGrid.states = states;
PropertyGrid.options = options;
PropertyGrid.className = PROPERTYGRID_CLASSNAME;
PropertyGrid.defaultOptions = defaultOptions;
PropertyGrid.moduleName = PROPERTYGRID_MODULE_NAME;
PropertyGrid.folderName = PROPERTYGRID_FOLDER_NAME;

/**
 * @keyboard {ArrowRight} Moves focus one cell to the right (if any).
 * @keyboard {ArrowLeft} Moves focus one cell to the left (if any).
 * @keyboard {ArrowDown} Moves focus one cell down (if any).
 * @keyboard {ArrowUp} Moves focus one cell up (if any).
 * @keyboard {Enter} When the grid is in InCell EditMode, then EditMode is activated. If the cell contains focusable elements, focus moves to the first focusable element inside.
 * @keyboard {Home} Moves focus to the first cell in the row that contains focus.
 * @keyboard {End} Moves focus to the last cell in the row that contains focus.
 * @keyboard {Control/Cmd(Mac) + Home} Moves focus to the first (top-left) data cell in the PropertyGrid.
 * @keyboard {Control/Cmd(Mac) + End} Moves focus to the last cell in the last row of the PropertyGrid.
 * @keyboard {Alt/Opt(Mac) + ArrowLeft} Collapses the currently focused item.
 * @keyboard {Alt/Opt(Mac) + ArrowRight} Expands the currently focused item.
 * @keyboard {Tab} Moves to the next editor in the row (closing current editor). If focus is already on the last editable cell on the row, focus is moved to the first editable cell on the next row, and it's editor is opened.
 * @keyboard {Shift + Tab} Moves to the previous editor in the row (closing current editor). If focus is already on the first editable cell on the row, focus is moved to the last editable cell on the previous row, and it's editor is opened.
 * @keyboard {Enter} Commits changes for the edited item, and moves focus back to the edited cell.
 * @keyboard {Escape} Cancels the edit. The focus goes to the current cell.
 * @keyboard {Alt + W} Focuses the component (access key).
 * @keyboard {Space} Selects the row holding the currently focused cell.
 * @keyboard {F2} Puts the focused cell in edit mode.
 * @keyboard {F10} Moves focus to the toolbar.
 *
 * @see https://www.w3.org/TR/wai-aria-1.2/#treegrid WAI-ARIA specification for tree grid
 */

export default PropertyGrid;
