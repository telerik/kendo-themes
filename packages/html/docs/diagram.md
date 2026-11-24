# Diagram Specification

## Accessibility Support

Out of the box, the Telerik and Kendo UI Diagram provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Diagram is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 standards](https://www.w3.org/TR/WCAG22/) and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices for implementing the [keyboard navigation](#keyboard-navigation) and provides options for managing its focus and is tested against the most popular screen readers.

### Diagram

#### ARIA Attributes

| Attribute | Description |
| --- | --- |
| `role="graphics-document"` | Identifies the Diagram as a document containing related graphical objects. |
| `tabindex="0"` | Makes the Diagram surface keyboard focusable. |
| `aria-label|aria-labelledby` | Names the Diagram for assistive technology; provide a name when the context does not already supply one. |

#### Keyboard Navigation

| Trigger | Behavior |
| --- | --- |
| `Tab` | Moves focus to the Diagram surface. |

#### UX Behavior

| Feature | Description |
| --- | --- |
| Static content | Renders caller-authored content such as SVG shapes and connectors. This spec does not calculate layout or implement selection, editing, zoom, or pan. |

### Testing

The Diagram has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

### Screen Readers

The Diagram has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| --- | --- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Resources

- [WAI-ARIA Graphics Module — graphics-document role](https://www.w3.org/TR/graphics-aria-1.0/#graphics-document)

### Rendered HTML Examples

Full rendered HTML snapshots are available at [`tests/diagram/`](https://github.com/telerik/kendo-themes/tree/develop/tests/diagram/).
