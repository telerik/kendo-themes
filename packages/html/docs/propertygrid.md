# Propertygrid Specification

## Accessibility Support

Out of the box, the Telerik and Kendo UI Propertygrid provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Propertygrid is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 standards](https://www.w3.org/TR/WCAG22/) and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the [keyboard navigation](#keyboard-navigation) and provides options for managing its focus and is tested against the most popular screen readers.

### PropertyGrid

#### ARIA Attributes

| Attribute | Description |
| --- | --- |
| `role="toolbar"` | The toolbar is a collection of command buttons and inputs. |
| `aria-label` | Clarifies the purpose of the toolbar. |
| `aria-controls=".k-grid-aria-root id"` | Points to the id of the element with role=treegrid. |
| `role="treegrid"` | Sets the proper role for the PropertyGrid component. |
| `aria-colcount` | The total number of columns. In the vertical layout each row has a single cell, so the value is 1. |
| `aria-rowcount` | The total number of rows in the table. |
| `role="none"` | Negates the default semantic role of the `<table>` element. |
| `role="rowgroup"` | Required as the owner `<table>` element has its semantic role removed. |
| `role="row"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-rowindex` | Row number. |
| `role="gridcell"` | Required as the owner `<table>` element has its semantic role removed. |
| `aria-colindex` | Col number. In the vertical layout the single gridcell of each row has aria-colindex="1". |
| `aria-level` | The nesting level of the row. It matches the --kendo-treelist-level value of the row (root items are level 1). |
| `aria-selected="true"` | Set on the selected row, which also has the k-selected class. Selection is row-based. |
| `aria-expanded` | Set on the currently expanded row(s). In a grouping row (k-grouping-row) it is set on the gridcell that holds the group toggle and label, not on the row. |
| `role="presentation"` | The group cells (k-group-cell) that indent the rows under a grouping row have no semantic meaning. |
| `aria-hidden="true"` | Removes the expand/collapse icon and the grouping-row chevron from the accessibility tree. |
| `aria-hidden="true"` | The column resize handle (k-resize-handle) is pointer-only and is hidden from assistive technologies. The keyboard alternative is the "Resize Column" item of the context menu, which opens a dialog for setting the column size. |
| `aria-pressed` | The Categorize and Info toolbar toggle buttons render aria-pressed="true" when they are on (k-selected) and aria-pressed="false" when they are off. |
| `role="img"` | The modified marker (k-dirty) of a modified cell (k-dirty-cell) is exposed as an image. |
| `aria-label="Modified"` | Gives the modified marker a text alternative. |
| `aria-labelledby` | The input of an in-cell editor references the id of the property name: the name cell in the horizontal layout, the k-property-grid-name element in the vertical layout. |

#### Keyboard Navigation

| Trigger | Behavior |
| --- | --- |
| `ArrowRight` | Moves focus one cell to the right (if any). |
| `ArrowLeft` | Moves focus one cell to the left (if any). |
| `ArrowDown` | Moves focus one cell down (if any). |
| `ArrowUp` | Moves focus one cell up (if any). |
| `Enter` | When the grid is in InCell EditMode, then EditMode is activated. If the cell contains focusable elements, focus moves to the first focusable element inside. |
| `Home` | Moves focus to the first cell in the row that contains focus. |
| `End` | Moves focus to the last cell in the row that contains focus. |
| `Control/Cmd(Mac) + Home` | Moves focus to the first (top-left) data cell in the PropertyGrid. |
| `Control/Cmd(Mac) + End` | Moves focus to the last cell in the last row of the PropertyGrid. |
| `Alt/Opt(Mac) + ArrowLeft` | Collapses the currently focused item. |
| `Alt/Opt(Mac) + ArrowRight` | Expands the currently focused item. |
| `Tab` | Moves to the next editor in the row (closing current editor). If focus is already on the last editable cell on the row, focus is moved to the first editable cell on the next row, and it's editor is opened. |
| `Shift + Tab` | Moves to the previous editor in the row (closing current editor). If focus is already on the first editable cell on the row, focus is moved to the last editable cell on the previous row, and it's editor is opened. |
| `Enter` | Commits changes for the edited item, and moves focus back to the edited cell. |
| `Escape` | Cancels the edit. The focus goes to the current cell. |
| `Alt + W` | Focuses the component (access key). |
| `Space` | Selects the row holding the currently focused cell. |
| `F2` | Puts the focused cell in edit mode. |
| `F10` | Moves focus to the toolbar. |

#### UX Behavior

| Feature | Description |
| --- | --- |
| Property list | Displays properties and their current values in a two-column layout (horizontal) or with the value below the name (vertical). |
| Hierarchy indent | Each row sets the --kendo-treelist-level CSS variable (root items are level 1) and the cell that holds the tree has the k-treelist-hierarchy-cell class. The theme indents that cell by its level. Only rows with children render a toggle icon. Rows without the variable keep the blank-icon indent. |
| Vertical layout | Each row has a single gridcell. The k-property-grid-cell wrapper holds a k-property-grid-name block (with the toggle) above a k-property-grid-value block. The cell carries k-grid-edit-cell while its value is edited, and the column resize handle is not available. |
| Column resize | A handle (k-resize-handle) over the divider between the columns appears on hover (k-hover) and while dragging (k-active). A "Resize column" tooltip shows on hover. The handle is pointer-only; the "Resize Column" context-menu item opens a dialog with a numeric input and Cancel and Apply buttons. |
| Grouping | Properties are organized into collapsible category sections. |
| Inline editing | Values are edited using appropriate input controls inline. |
| Search | A search input matches property names and values (case-insensitive) and expands parent items to show nested matches. |

### Testing

The Propertygrid has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

### Screen Readers

The Propertygrid has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| --- | --- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Resources

- [WAI-ARIA specification for tree grid](https://www.w3.org/TR/wai-aria-1.2/#treegrid)

### Rendered HTML Examples

Full rendered HTML snapshots are available at [`tests/propertygrid/`](https://github.com/telerik/kendo-themes/tree/develop/tests/propertygrid/).
