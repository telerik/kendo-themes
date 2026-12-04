# Scrollview Specification

## Accessibility Support

Out of the box, the Telerik and Kendo UI Scrollview provides extensive accessibility support and enables users with disabilities to acquire complete control over its features.

The Scrollview is compliant with the [Web Content Accessibility Guidelines (WCAG) 2.2 standards](https://www.w3.org/TR/WCAG22/) and [Section 508](https://www.section508.gov/) requirements, follows the [Web Accessibility Initiative - Accessible Rich Internet Applications (WAI-ARIA)](https://www.w3.org/WAI/ARIA/apg/) best practices and is tested against the most popular screen readers.

### ScrollView

#### ARIA Attributes

| Attribute | Description |
| --- | --- |
| `role="application"` | Specifies the role of the Carousel element. |
| `aria-roledescription="carousel"` | Clarifies the role of the Carousel element. |
| `tabindex="0"` | Carousel element must be focusable. |
| `role="list"` | Clarifies the scrollview wrap as a list of items (images). |
| `role="listitem"` | Specifies the role of each Carousel item. |
| `aria-roledescription="slide"` | Clarifies the role of the Carousel item. |
| `role="button"` | Specifies the role of the Previous/Next button. |
| `aria-label` | Specifies label for the Previous/Next button. |
| `aria-controls` | Points to the id of the items container element. |
| `aria-live="polite"` | Identifies a hidden element as a live region in the polite state. |

#### UX Behavior

| Feature | Description |
| --- | --- |
| Paged scrolling | Advances one item at a time on swipe or arrow-button click. |
| Navigation arrows | Previous and next buttons navigate between pages. |
| Pager dots | Indicator dots show the current page and total page count. |
| Auto-play | Cycles through items automatically at a configurable interval. |

### ScrollViewNavigationArrow

#### Component Style Options

| Option | Values | Default |
| --- | --- | --- |
| `direction` | `previous`, `next` | `previous` |

#### Component States

| State | CSS Class |
| --- | --- |
| `hover` | `k-hover` |

These CSS classes are applied to the `k-scrollview-prev` element.

#### ARIA Attributes

| Attribute | Description |
| --- | --- |
| `role="button"` | Identifies the native navigation control. |
| `aria-label` | Names the Previous or Next action. |
| `aria-controls` | Points to the controlled views container when supplied. |

#### UX Behavior

| Feature | Description |
| --- | --- |
| Navigation arrow | Renders within a positioned ScrollView or neutral host. |

### ScrollViewPagerItem

#### Component States

| State | CSS Class |
| --- | --- |
| `hover` | `k-hover` |
| `focus` | `k-focus` |
| `selected` | `k-selected` |

These CSS classes are applied to the `k-link` element.

#### UX Behavior

| Feature | Description |
| --- | --- |
| Pager item | Renders a native pager dot inside a k-scrollview-nav container. |
| Selected | Uses the ScrollView pager's k-primary class for the current view. |

### Testing

The Scrollview has been extensively tested automatically with [axe-core](https://github.com/dequelabs/axe-core) and manually with the most popular screen readers.

### Screen Readers

The Scrollview has been tested with the following screen readers and browsers combinations:

| Environment | Tool |
| --- | --- |
| Firefox | NVDA |
| Chrome | JAWS |
| Microsoft Edge | JAWS |

### Resources

- [ARIA Practices: Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)
- [ARIA Practices: Carousel Example with Buttons](https://www.w3.org/WAI/ARIA/apg/example-index/carousel/carousel-1-prev-next.html)
- [ARIA Practices: Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)
- [ARIA Practices: Carousel](https://www.w3.org/WAI/ARIA/apg/patterns/carousel/)

### Rendered HTML Examples

Full rendered HTML snapshots are available at [`tests/scrollview/`](https://github.com/telerik/kendo-themes/tree/develop/tests/scrollview/).
