export const typographyVariableGroups = [
  {
    "name": "font size",
    "entries": [
      "--kendo-font-size: 16px",
      "--kendo-font-size-xs: 12px",
      "--kendo-font-size-sm: 14px",
      "--kendo-font-size-md: --kendo-font-size",
      "--kendo-font-size-lg: 18px",
      "--kendo-font-size-xl: 20px"
    ],
    "usage": [
      "/// The base font size across all components.",
      "/// The extra small font size across all components.",
      "/// The small font size across all components.",
      "/// The medium font size across all components.",
      "/// The large font size across all components.",
      "/// The extra large font size across all components."
    ]
  },
  {
    "name": "line height",
    "entries": [
      "--kendo-line-height: --kendo-line-height-md",
      "--kendo-line-height-1: 1",
      "--kendo-line-height-xs: 1.2",
      "--kendo-line-height-sm: 1.42",
      "--kendo-line-height-md: 1.5",
      "--kendo-line-height-lg: 1.55"
    ],
    "usage": [
      "/// The base line height across all components.",
      "/// The line height used across single-line components.",
      "/// The extra small line height across all components.",
      "/// The small line height across all components.",
      "/// The medium line height across all components.",
      "/// The large line height across all components."
    ]
  },
  {
    "name": "font weight",
    "entries": [
      "--kendo-font-weight-light: 300",
      "--kendo-font-weight-normal: 400",
      "--kendo-font-weight-medium: 500",
      "--kendo-font-weight-semibold: 600",
      "--kendo-font-weight-bold: 700"
    ],
    "usage": [
      "/// The light font weight across all components.",
      "/// The base font weight across all components.",
      "/// The medium font weight across all components.",
      "/// The semibold font weight across all components.",
      "/// The bold font weight across all components."
    ]
  },
  {
    "name": "letter spacing",
    "entries": [
      "--kendo-letter-spacing: null"
    ]
  }
] as const;

export const typographyStyles = [
  {
    "id": "display-1",
    "category": "Displays",
    "frameName": "Display 1",
    "label": "Display 1",
    "height": 154,
    "nativeClass": "k-display-1",
    "properties": [
      "--kendo-display1-font-size: --kendo-font-size-md * 8 (128px)",
      "--kendo-display1-font-family: --kendo-font-family !default;",
      "--kendo-display1-line-height: 1.2 (154px)",
      "--kendo-display1-font-weight: --kendo-font-weight-light (300)",
      "--kendo-display1-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "display-2",
    "category": "Displays",
    "frameName": "Display 2",
    "label": "Display 2",
    "height": 152,
    "nativeClass": "k-display-2",
    "properties": [
      "--kendo-display2-font-size: --kendo-font-size-md * 7 (112px)",
      "--kendo-display2-font-family: --kendo-font-family !default;",
      "--kendo-display2-line-height: 1.2 (134px)",
      "--kendo-display2-font-weight: --kendo-font-weight-light (300)",
      "--kendo-display2-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "display-3",
    "category": "Displays",
    "frameName": "Display 3",
    "label": "Display 3",
    "height": 152,
    "nativeClass": "k-display-3",
    "properties": [
      "--kendo-display3-font-size: --kendo-font-size-md * 6 (96px)",
      "--kendo-display3-font-family: --kendo-font-family !default;",
      "--kendo-display3-line-height: 1.25 (120px) ",
      "--kendo-display3-font-weight: --kendo-font-weight-light (300)",
      "--kendo-display3-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "display-4",
    "category": "Displays",
    "frameName": "Display 4",
    "label": "Display 4",
    "height": 152,
    "nativeClass": "k-display-4",
    "properties": [
      "--kendo-display4-font-size: --kendo-font-size-md *5 (80px)",
      "--kendo-display4-font-family: --kendo-font-family !default;",
      "--kendo-display4-line-height: 1.2 (96px)",
      "--kendo-display4-font-weight: --kendo-font-weight-light (300)",
      "--kendo-display4-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "heading-1",
    "category": "Headings",
    "frameName": "Headline 1",
    "label": "Heading 1",
    "height": 152,
    "nativeClass": "k-h1",
    "properties": [
      "--kendo-h1-font-size: --kendo-font-size-md * 4 (64px)",
      "--kendo-h1-font-family: --kendo-font-family !default;",
      "--kendo-h1-line-height: 1.25 (80px)",
      "--kendo-h1-font-weight: --kendo-font-weight-semibold (600)",
      "--kendo-h1-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "heading-2",
    "category": "Headings",
    "frameName": "Headline 2",
    "label": "Heading 2",
    "height": 152,
    "nativeClass": "k-h2",
    "properties": [
      "--kendo-h2-font-size: --kendo-font-size-md * 3.25(52px)",
      "--kendo-h2-font-family: --kendo-font-family !default;",
      "--kendo-h2-line-height: 1.2 (62px)",
      "--kendo-h2-font-weight: --kendo-font-weight-semibold (600)",
      "--kendo-h2-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "heading-3",
    "category": "Headings",
    "frameName": "Headline 3",
    "label": "Heading 3",
    "height": 152,
    "nativeClass": "k-h3",
    "properties": [
      "--kendo-h3-font-size: --kendo-font-size-md * 2.5 (40px)",
      "--kendo-h3-font-family: --kendo-font-family !default;",
      "--kendo-h3-line-height: 1.2 (48px)",
      "--kendo-h3-font-weight: --kendo-font-weight-semibold (600)",
      "--kendo-h3-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "heading-4",
    "category": "Headings",
    "frameName": "Headline 4",
    "label": "Heading 4",
    "height": 152,
    "nativeClass": "k-h4",
    "properties": [
      "--kendo-h4-font-size: --kendo-font-size-md * 1.750 (28px)",
      "--kendo-h4-font-family: --kendo-font-family !default;",
      "--kendo-h4-line-height: 1.2 (34px)",
      "--kendo-h4-font-weight: --kendo-font-weight-semibold (600)",
      "--kendo-h4-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "heading-5",
    "category": "Headings",
    "frameName": "Headline 5",
    "label": "Heading 5",
    "height": 152,
    "nativeClass": "k-h5",
    "properties": [
      "--kendo-h5-font-size: --kendo-font-size-md * 1.375 (22px)",
      "--kendo-h5-font-family: --kendo-font-family !default;",
      "--kendo-h5-line-height: 1.2 (26px)",
      "--kendo-h5-font-weight: --kendo-font-weight-semibold (600)",
      "--kendo-h5-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "heading-6",
    "category": "Headings",
    "frameName": "Headline 6",
    "label": "Heading 6",
    "height": 152,
    "nativeClass": "k-h6",
    "properties": [
      "--kendo-h6-font-size: --kendo-font-size-md * 1.125 (18px)",
      "--kendo-h6-font-family: --kendo-font-family !default;",
      "--kendo-h6-line-height: 1.2 (22px)",
      "--kendo-h6-font-weight: --kendo-font-weight-semibold (600)",
      "--kendo-h6-letter-spacing: null !default;"
    ],
    "usage": "/// Not used across components."
  },
  {
    "id": "body-extra-large",
    "category": "Body sizes",
    "frameName": "Base / Extra Large",
    "label": "Body Text / Extra Large",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "var(--kendo-font-size-xl)",
      "--kendo-paragraph-line-height": "var(--kendo-line-height-md)",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-normal)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-xl (20px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-md: 1.5 (30px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-normal (400)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// The extra large font size across all components."
  },
  {
    "id": "body-large",
    "category": "Body sizes",
    "frameName": "Base / Large",
    "label": "Body Text / Large",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "var(--kendo-font-size-lg)",
      "--kendo-paragraph-line-height": "var(--kendo-line-height-lg)",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-normal)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-lg (18px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: -kendo-line-height-lg: 1.55 (28px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-normal (400)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// The large font size across all components."
  },
  {
    "id": "body-medium",
    "category": "Body sizes",
    "frameName": "Base ",
    "label": "Body Text",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "var(--kendo-font-size-md)",
      "--kendo-paragraph-line-height": "var(--kendo-line-height-md)",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-normal)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-md (16px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-md: 1.5 (24px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-normal (400)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// The medium font size across all components."
  },
  {
    "id": "body-small",
    "category": "Body sizes",
    "frameName": "Display 4",
    "label": "Body Text / Small",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "var(--kendo-font-size-sm)",
      "--kendo-paragraph-line-height": "var(--kendo-line-height-sm)",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-normal)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-sm (14px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-sm: 1.42 (20px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-normal (400)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// The small font size across all components."
  },
  {
    "id": "body-extra-small",
    "category": "Body sizes",
    "frameName": "Base / Extra Small",
    "label": "Body Text / Extra Small",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "var(--kendo-font-size-xs)",
      "--kendo-paragraph-line-height": "var(--kendo-line-height-md)",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-normal)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-xs (12px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-md: 1.5 (18px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-normal (400)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// The small font size across all components."
  },
  {
    "id": "title-large",
    "category": "Titles",
    "frameName": "Base / Extra Small",
    "label": "Title / Large",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "calc(var(--kendo-font-size-md) * 1.25)",
      "--kendo-paragraph-line-height": "var(--kendo-line-height-xs)",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-medium)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-md * 1.25 (20px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-xs: 1.2 (24px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-medium (500)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// Used for large titles across components such as Panes."
  },
  {
    "id": "title-medium",
    "category": "Titles",
    "frameName": "Base / Extra Small",
    "label": "Title / Medium",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "calc(var(--kendo-font-size-md) * 1.125)",
      "--kendo-paragraph-line-height": "var(--kendo-line-height-xs)",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-medium)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-md * 1.125) !default; (18px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-xs: 1.2 (22px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-medium (500)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// Used for medium titles across components such as Card, Dialog, ExpansionPanel."
  },
  {
    "id": "label-large",
    "category": "Labels",
    "frameName": "Base / Extra Small",
    "label": "Label / Large",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "var(--kendo-font-size-lg)",
      "--kendo-paragraph-line-height": "1",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-normal)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-lg (18px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-1: 1  (18px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-normal (400)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// Used for large single line components such as Avatar and Chip."
  },
  {
    "id": "label-medium",
    "category": "Labels",
    "frameName": "Base / Extra Small",
    "label": "Label / Medium",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "var(--kendo-font-size-md)",
      "--kendo-paragraph-line-height": "1",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-normal)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-md (16px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-1: 1 (16px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-normal (400)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// Used for medium single line components such as Avatar and Chip."
  },
  {
    "id": "label-small",
    "category": "Labels",
    "frameName": "Base / Extra Small",
    "label": "Label / Small",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "var(--kendo-font-size-sm)",
      "--kendo-paragraph-line-height": "1",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-normal)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-sm (14px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-1: 1  (14px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-normal (400)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// Used for small single line components such as Avatar and Chip."
  },
  {
    "id": "label-extra-small",
    "category": "Labels",
    "frameName": "Base / Extra Small",
    "label": "Label / Extra Small",
    "height": 152,
    "nativeClass": "k-paragraph",
    "paragraphProperties": {
      "--kendo-paragraph-font-size": "var(--kendo-font-size-xs)",
      "--kendo-paragraph-line-height": "1",
      "--kendo-paragraph-font-weight": "var(--kendo-font-weight-normal)"
    },
    "properties": [
      "--kendo-paragraph-font-size: --kendo-font-size-xs (12px)",
      "--kendo-paragraph-font-family: --kendo-font-family !default;",
      "--kendo-paragraph-line-height: --kendo-line-height-1: 1  (12px)",
      "--kendo-paragraph-font-weight: --kendo-font-weight-normal (400)",
      "--kendo-paragraph-letter-spacing: null !default;"
    ],
    "usage": "/// Used for extra small single line components such as Badge and Switch."
  }
] as const;
