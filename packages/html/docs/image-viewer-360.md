# ImageViewer-360 Specification

## Accessibility Support

Out of the box, the Telerik and Kendo UI ImageViewer-360 provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The ImageViewer-360 is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 standards](https://www.w3.org/TR/WCAG22/) and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the [keyboard navigation](#keyboard-navigation) and provides options for managing its focus and is tested against the most popular screen readers.

### ImageViewer360

#### ARIA Attributes

| Attribute | Description |
| --- | --- |
| `role="application"` | The root element captures pointer and keyboard interaction for rotating and zooming the panorama. |
| `aria-roledescription="360° image viewer"` | Announces the purpose of the application region. |
| `aria-label` | Provides an accessible name for the viewer. |
| `tabindex="0"` | The root element is focusable so that keyboard users can rotate and zoom the panorama. |
| `aria-label` | Every icon-only control button has an accessible name (Download image, Enter full screen, Directional controls, Zoom in, Zoom out, Pan up/left/right/down, Reset view). |
| `aria-expanded` | The directional controls toggle indicates whether the directional pad is expanded. |
| `aria-controls` | The expanded directional controls toggle references the directional pad. |
| `role="group"` | The directional pad and the zoom buttons are grouped and labelled. |
| `role="status"` | The empty and loading messages are announced as a polite live region. |
| `role="alert"` | The error message is announced as an assertive live region. |
| `aria-hidden="true"` | The bearing value and the decorative loader are hidden from assistive technologies. |
| `aria-label="Reset rotation"` | The bearing reset button, shown after the panorama has been rotated, has an accessible name. |

#### Keyboard Navigation

| Trigger | Behavior |
| --- | --- |
| `Tab` | Moves focus between the viewer and its control buttons. |
| `ArrowLeft / ArrowRight` | Rotates the panorama horizontally when the viewer is focused. |
| `ArrowUp / ArrowDown` | Tilts the panorama vertically when the viewer is focused. |
| `+ / -` | Zooms the panorama in and out when the viewer is focused. |
| `Home` | Resets the view to the initial direction and zoom. |
| `Enter or Space` | Activates the focused control button. |
| `Escape` | Exits full screen. |

#### UX Behavior

| Feature | Description |
| --- | --- |
| Rotate | Dragging the panorama rotates the view and updates the bearing indicator. Once rotated, a reset button next to the bearing restores the initial direction. |
| Zoom | The zoom buttons and the mouse wheel zoom the panorama in and out. When the minimum or maximum zoom level is reached, the zoom out or zoom in button is disabled. |
| Directional controls | The toggle reveals arrow buttons for precise adjustments and a Reset view button that restores the initial direction and zoom. Selecting the toggle again or dragging the panorama collapses them. |
| Fullscreen | The viewer expands to fill the viewport and hides its controls. A click or tap without dragging, or pressing Tab, reveals the controls; dragging the panorama keeps them hidden. Revealed controls hide again after about 2.4 seconds of inactivity unless a control has keyboard focus or is in use. In fullscreen, the full-screen button shows an exit icon; selecting it or pressing Escape exits fullscreen. |
| Status | Empty, loading, and error states show a centered message, and all controls are disabled. |

### Testing

The ImageViewer-360 has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

### Screen Readers

The ImageViewer-360 has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| --- | --- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Resources

- [WAI-ARIA `application` Role Specification](https://www.w3.org/TR/wai-aria-1.2/#application)
- [WAI-ARIA `aria-roledescription` Property](https://www.w3.org/TR/wai-aria-1.2/#aria-roledescription)
- [WAI-ARIA APG Disclosure Pattern](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/)

### Rendered HTML Examples

Full rendered HTML snapshots are available at [`tests/image-viewer-360/`](https://github.com/telerik/kendo-themes/tree/develop/tests/image-viewer-360/).
