export interface Paint {
    binding: string | null;
    variableId: string | null;
    color: string | null;
    opacity: number;
    visible: boolean;
}

export interface SwatchCell {
    id: string;
    textId: string;
    label: string;
    width: number;
    height: number;
    padding: [number, number, number, number];
    fills: readonly Paint[];
    textFills: readonly Paint[];
    strokes: readonly Paint[];
    strokeWidths: [number, number, number, number];
}

export interface SwatchGroup {
    id: string;
    titleId: string;
    title: string;
    titleFills: readonly Paint[];
    tableId: string;
    layout: 'columns' | 'rows';
    columns?: readonly {
        cells: readonly SwatchCell[];
    }[];
    rows?: readonly {
        cells: readonly SwatchCell[];
    }[];
}

export interface SwatchMode {
    groups: readonly SwatchGroup[];
}

export interface SwatchData {
    rootFills: readonly Paint[];
    header: {
        fills: readonly Paint[];
        labels: readonly {
            id: string;
            text: string;
            fills: readonly Paint[];
        }[];
    };
    darkBackground: {
        fills: readonly Paint[];
    };
    light: SwatchMode;
    dark: SwatchMode;
}

export interface ResolvedPaint {
    color: string;
    provenance: 'figma-binding' | 'figma-binding-reference' | 'documentation-token' | 'reference-literal' | 'unpainted';
    binding: string | null;
    variableId: string | null;
    sourceToken: string | null;
    referenceColor: string | null;
}

export const swatchData: SwatchData = {
  "rootFills": [
    {
      "binding": "Swatch::kendo-color/app-surface",
      "variableId": "VariableID:23263:173448",
      "color": "#FFFFFF",
      "opacity": 1,
      "visible": true
    }
  ],
  "header": {
    "fills": [
      {
        "binding": "Swatch::kendo-color-primary/primary",
        "variableId": "VariableID:23192:11676",
        "color": "#334155",
        "opacity": 1,
        "visible": true
      }
    ],
    "labels": [
      {
        "id": "25401:482856",
        "text": "MAIN",
        "fills": [
          {
            "binding": "Swatch::kendo-color-primary/on-primary",
            "variableId": "VariableID:23192:11681",
            "color": "#FFFFFF",
            "opacity": 1,
            "visible": true
          }
        ]
      },
      {
        "id": "25401:482858",
        "text": "DARK MAIN",
        "fills": [
          {
            "binding": "Swatch::kendo-color-primary/on-primary",
            "variableId": "VariableID:23192:11681",
            "color": "#FFFFFF",
            "opacity": 1,
            "visible": true
          }
        ]
      }
    ]
  },
  "darkBackground": {
    "fills": [
      {
        "binding": "Swatch::kendo-color/app-surface",
        "variableId": "VariableID:23263:173448",
        "color": "#060813",
        "opacity": 1,
        "visible": true
      }
    ]
  },
  "light": {
    "groups": [
      {
        "id": "24902:12568",
        "titleId": "24892:7718",
        "title": "Main",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "23190:14202",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "23190:14204",
                "textId": "23190:14205",
                "label": "--kendo-color-app-surface (white) - #FFFFFF",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/surface-alt",
                    "variableId": "VariableID:23263:173444",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "23190:14206",
                "textId": "23190:14207",
                "label": "--kendo-color-surface (neutral-1) - #F9FAFB",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/surface",
                    "variableId": "VariableID:23263:173447",
                    "color": "#F9FAFB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "23190:14208",
                "textId": "23190:14209",
                "label": "--kendo-color-surface-alt (white) - #FFFFFF",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "23190:14213",
                "textId": "23190:14214",
                "label": "--kendo-color-on-app-surface (neutral-12) - #232A36",
                "width": 280,
                "height": 188,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "23190:14215",
                "textId": "23190:14216",
                "label": "--kendo-color-subtle (slate-10) - #64748B",
                "width": 280,
                "height": 188,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/subtle",
                    "variableId": "VariableID:23263:173446",
                    "color": "#64748B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "23190:14222",
                "textId": "23190:14223",
                "label": "--kendo-color-border \n(neutral-7) - #B4BDC9, 25%",
                "width": 280,
                "height": 188,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  },
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 0.24,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "23190:14224",
                "textId": "23190:14225",
                "label": "--kendo-color-border-alt (neutral-7) - #B4BDC9, 50%",
                "width": 280,
                "height": 188,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/border-alt",
                    "variableId": "VariableID:23263:173450",
                    "color": "#B4BDC9",
                    "opacity": 0.5,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 0.24,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12587",
        "titleId": "24902:12588",
        "title": "Base",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24902:12589",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "24902:12591",
                "textId": "24902:12592",
                "label": "--kendo-color-base-subtle (neutral-3) - #ECEFF3",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/subtle",
                    "variableId": "VariableID:23190:40665",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-subtle",
                    "variableId": "VariableID:23192:11190",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "24902:12593",
                "textId": "24902:12594",
                "label": "--kendo-color-base-subtle-hover (neutral-4) - #E4E8EE",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/subtle-hover",
                    "variableId": "VariableID:23192:11182",
                    "color": "#E4E8EE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-subtle",
                    "variableId": "VariableID:23192:11190",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:12595",
                "textId": "24902:12596",
                "label": "--kendo-color-base-subtle-acitve (neutral-5) - #DADFE6",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/subtle-active",
                    "variableId": "VariableID:23192:11183",
                    "color": "#DADFE6",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-subtle",
                    "variableId": "VariableID:23192:11190",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24902:12598",
                "textId": "24902:12599",
                "label": "--kendo-color-base (neutral-2) - #F3F5F7",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/base",
                    "variableId": "VariableID:23192:11184",
                    "color": "#F3F5F7",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:12600",
                "textId": "24902:12601",
                "label": "--kendo-color-base-hover (neutral-3) - #ECEFF3",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/hover",
                    "variableId": "VariableID:23192:11185",
                    "color": "#E4E8EE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:12602",
                "textId": "24902:12603",
                "label": "--kendo-color-base-active  (neutral-5) - #DADFE6",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/active",
                    "variableId": "VariableID:23192:11186",
                    "color": "#DADFE6",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24902:12605",
                "textId": "24902:12606",
                "label": "--kendo-color-base-emphasis (neutral-6) - #CFD5DD",
                "width": 280,
                "height": 94,
                "padding": [
                  8,
                  16,
                  8,
                  16
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/emphasis",
                    "variableId": "VariableID:23192:11187",
                    "color": "#CFD5DD",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:12607",
                "textId": "24902:12608",
                "label": "--kendo-color-on-base (neutral-12) - #232A36",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-base",
                    "variableId": "VariableID:23192:11188",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 0.24,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:12609",
                "textId": "24902:12610",
                "label": "--kendo-color-base-on-surface (neutral-12) - #232A36",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-surface",
                    "variableId": "VariableID:23192:11189",
                    "color": "#1F2021",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 0.24,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:12611",
                "textId": "24902:12612",
                "label": "--kendo-color-base-on-subtle (neutral-12) - #232A36 ",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-subtle",
                    "variableId": "VariableID:23192:11190",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 0.24,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12569",
        "titleId": "24892:7720",
        "title": "Primary - Default",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "23190:14226",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "23190:14228",
                "textId": "23190:14229",
                "label": "--kendo-color-primary-subtle (slate-2) - #F1F5F9",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/subtle",
                    "variableId": "VariableID:23192:11191",
                    "color": "#F1F5F9",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-subtle",
                    "variableId": "VariableID:23192:11683",
                    "color": "#020617",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "23190:14230",
                "textId": "23190:14231",
                "label": "--kendo-color-primary-subtle-hover (slate-3) - #EAEFF5",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/subtle-hover",
                    "variableId": "VariableID:23192:11674",
                    "color": "#EAEFF5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-subtle",
                    "variableId": "VariableID:23192:11683",
                    "color": "#020617",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "23190:14232",
                "textId": "23190:14233",
                "label": "--kendo-color-primary-subtle-acitve (slate-4) - #E2E8F0",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/subtle-active",
                    "variableId": "VariableID:23192:11675",
                    "color": "#E2E8F0",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-subtle",
                    "variableId": "VariableID:23192:11683",
                    "color": "#020617",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "23190:14235",
                "textId": "23190:14236",
                "label": "--kendo-color-primary (slate-12) - #334155",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/primary",
                    "variableId": "VariableID:23192:11676",
                    "color": "#334155",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-primary",
                    "variableId": "VariableID:23192:11681",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "23190:14237",
                "textId": "23190:14238",
                "label": "--kendo-color-primary-hover (slate-13) - #1E293B",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/hover",
                    "variableId": "VariableID:23192:11677",
                    "color": "#1E293B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-primary",
                    "variableId": "VariableID:23192:11681",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "23190:14239",
                "textId": "23190:14240",
                "label": "--kendo-color-primary-active  (slate-14) - #0F172A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/active",
                    "variableId": "VariableID:23192:11678",
                    "color": "#0F172A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-primary",
                    "variableId": "VariableID:23192:11681",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "23190:14242",
                "textId": "23190:14243",
                "label": "--kendo-color-primary-emphasis (slate-6) - #CBD5E1",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/emphasis",
                    "variableId": "VariableID:23192:11679",
                    "color": "#CBD5E1",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "23190:14244",
                "textId": "23190:14245",
                "label": "--kendo-color-on-primary (white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-primary",
                    "variableId": "VariableID:23192:11681",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24667:32556",
                "textId": "24667:32557",
                "label": "--kendo-color-primary-on-surface (slate-13) - #1E293B",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/primary",
                    "variableId": "VariableID:23192:11676",
                    "color": "#334155",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "23190:14248",
                "textId": "23190:14249",
                "label": "--kendo-color-primary-on-subtle (slate-15) - #020617",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-subtle",
                    "variableId": "VariableID:23192:11683",
                    "color": "#020617",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12571",
        "titleId": "24892:7722",
        "title": "Secondary",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "23190:14370",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "23190:14372",
                "textId": "23190:14373",
                "label": "--kendo-color-secondary-subtle (indigo blue-1) - #F5F6FF",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/subtle",
                    "variableId": "VariableID:23201:11231",
                    "color": "#EBECFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-subtle",
                    "variableId": "VariableID:23201:11240",
                    "color": "#1C1D5B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "23190:14374",
                "textId": "23190:14375",
                "label": "--kendo-color-secondary-subtle-hover (indigo blue-2) - #EBECFF",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/subtle-hover",
                    "variableId": "VariableID:23201:11232",
                    "color": "#E0E2FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-subtle",
                    "variableId": "VariableID:23201:11240",
                    "color": "#1C1D5B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "23190:14376",
                "textId": "23190:14377",
                "label": "--kendo-color-secondary-subtle-acitve (indigo blue-3) - #E0E2FF",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/subtle-active",
                    "variableId": "VariableID:23201:11233",
                    "color": "#D4D6FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-subtle",
                    "variableId": "VariableID:23201:11240",
                    "color": "#1C1D5B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "23190:14379",
                "textId": "23190:14380",
                "label": "--kendo-color-secondary (indigo blue-11) - #5558E8",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/secondary",
                    "variableId": "VariableID:23201:11234",
                    "color": "#5558E8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-secondary",
                    "variableId": "VariableID:23201:11238",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "23190:14381",
                "textId": "23190:14382",
                "label": "--kendo-color-secondary-hover (indigo blue-12) - #474ACB",
                "width": 280,
                "height": 125.333,
                "padding": [
                  8,
                  16,
                  8,
                  16
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/hover",
                    "variableId": "VariableID:23201:11235",
                    "color": "#474ACB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-secondary",
                    "variableId": "VariableID:23201:11238",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "23190:14383",
                "textId": "23190:14384",
                "label": "--kendo-color-secondary-active (indigo blue-13) - #383BA8",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/active",
                    "variableId": "VariableID:23201:11236",
                    "color": "#383BA8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-secondary",
                    "variableId": "VariableID:23201:11238",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "23190:14386",
                "textId": "23190:14387",
                "label": "--kendo-color-secondary-emphasis (indigo blue-2) - #EBECFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/emphasis",
                    "variableId": "VariableID:23201:11237",
                    "color": "#B1B5FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "23190:14388",
                "textId": "23190:14389",
                "label": "--kendo-color-on-secondary (white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-secondary",
                    "variableId": "VariableID:23201:11238",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "23190:14390",
                "textId": "23190:14391",
                "label": "--kendo-color-secondary-on-surface (indigo blue-13) - #383BA8",
                "width": 280,
                "height": 94,
                "padding": [
                  8,
                  16,
                  8,
                  16
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-surface",
                    "variableId": "VariableID:23201:11239",
                    "color": "#0F0051",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "23190:14392",
                "textId": "23190:14393",
                "label": "--kendo-color-secondary-on-subtle (indigo blue-15) - #1C1D5B",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-subtle",
                    "variableId": "VariableID:23201:11240",
                    "color": "#1C1D5B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12572",
        "titleId": "24892:7723",
        "title": "Tertiary",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40485:8",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40485:10",
                "textId": "40485:11",
                "label": "--kendo-color-tertiary-subtle (violet-2) - #F9EEFF",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/subtle",
                    "variableId": "VariableID:23201:11221",
                    "color": "#F9EEFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40485:12",
                "textId": "40485:13",
                "label": "--kendo-color-tertiary-subtle-hover (violet-3) - #F4E5FF",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/subtle-hover",
                    "variableId": "VariableID:23201:11222",
                    "color": "#F4E5FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40485:14",
                "textId": "40485:15",
                "label": "--kendo-color-tertiary-subtle-active (violet-4) - #EFD9FF",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/subtle-active",
                    "variableId": "VariableID:23201:11223",
                    "color": "#EFD9FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40485:17",
                "textId": "40485:18",
                "label": "--kendo-color-tertiary-tertiary (violet-6) - #DDB5FB",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/tertiary",
                    "variableId": "VariableID:23201:11224",
                    "color": "#DDB5FB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40485:19",
                "textId": "40485:20",
                "label": "--kendo-color-tertiary-hover (violet-7) - #D29CF8",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/hover",
                    "variableId": "VariableID:23201:11225",
                    "color": "#D29CF8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40485:21",
                "textId": "40485:22",
                "label": "--kendo-color-tertiary-active (violet-8) - #C883F5",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/active",
                    "variableId": "VariableID:23201:11226",
                    "color": "#C883F5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40485:24",
                "textId": "40485:25",
                "label": "--kendo-color-tertiary-emphasis (violet-8) - #C883F5",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/emphasis",
                    "variableId": "VariableID:23201:11227",
                    "color": "#C883F5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40485:26",
                "textId": "40485:27",
                "label": "--kendo-color-tertiary-on-tertiary (violet-14) - #37164B",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/on-tertiary",
                    "variableId": "VariableID:23201:11228",
                    "color": "#37164B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40485:28",
                "textId": "40485:29",
                "label": "--kendo-color-tertiary-on-surface (violet-13) - #572575",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/on-surface",
                    "variableId": "VariableID:23201:11229",
                    "color": "#3B1751",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40485:30",
                "textId": "40485:31",
                "label": "--kendo-color-tertiary-on-subtle (violet-13) - #572575",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-tertiary/on-subtle",
                    "variableId": "VariableID:23201:11230",
                    "color": "#572575",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12573",
        "titleId": "24892:7724",
        "title": "Success",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:550",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:552",
                "textId": "40488:553",
                "label": "--kendo-color-success-subtle (green-2) - #C9E4DB",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#C9E4DB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:554",
                "textId": "40488:555",
                "label": "--kendo-color-success-subtle-hover (green-3) - #A6D7C7",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#A6D7C7",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:556",
                "textId": "40488:557",
                "label": "--kendo-color-success-subtle-active (green-4) - #86CAB3",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#86CAB3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:559",
                "textId": "40488:560",
                "label": "--kendo-color-success-success (green-10) - #0E7A56",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#0E7A56",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:561",
                "textId": "40488:562",
                "label": "--kendo-color-success-hover (green-11) - #0A6E4D",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#0A6E4D",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:563",
                "textId": "40488:564",
                "label": "--kendo-color-success-active (green-12) - #076244",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#076244",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:566",
                "textId": "40488:567",
                "label": "--kendo-color-success-emphasis (green-6) - #4FAF8F",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#4FAF8F",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:568",
                "textId": "40488:569",
                "label": "--kendo-color-success-on-success (neutral-white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:570",
                "textId": "40488:571",
                "label": "--kendo-color-success-on-surface (green-12) - #076244",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#076244",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:572",
                "textId": "40488:573",
                "label": "--kendo-color-success-on-subtle (green-13) - #05563B",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#05563B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12574",
        "titleId": "24892:7725",
        "title": "Info",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:475",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:477",
                "textId": "40488:478",
                "label": "--kendo-color-info-subtle (blue-2) - #C2E1F0",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#C2E1F0",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:479",
                "textId": "40488:480",
                "label": "--kendo-color-info-subtle-hover (blue-3) - #A2D1E8",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#A2D1E8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:481",
                "textId": "40488:482",
                "label": "--kendo-color-info-subtle-active (blue-4) - #84C1E1",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#84C1E1",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:484",
                "textId": "40488:485",
                "label": "--kendo-color-info-info (blue-9) - #067DBB",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#067DBB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:486",
                "textId": "40488:487",
                "label": "--kendo-color-info-hover (blue-10) - #0472AB",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#0472AB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:488",
                "textId": "40488:489",
                "label": "--kendo-color-info-active (blue-11) - #03679A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#03679A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:491",
                "textId": "40488:492",
                "label": "--kendo-color-info-emphasis (blue-6) - #4CA5D2",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#4CA5D2",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:493",
                "textId": "40488:494",
                "label": "--kendo-color-info-on-info (neutral-white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:495",
                "textId": "40488:496",
                "label": "--kendo-color-info-on-surface (blue-12) - #025C8A",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#025C8A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:497",
                "textId": "40488:498",
                "label": "--kendo-color-info-on-subtle (blue-13) - #02517A",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#02517A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12575",
        "titleId": "24892:7726",
        "title": "Warning",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:425",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:427",
                "textId": "40488:428",
                "label": "--kendo-color-warning-subtle (yellow-2) - #FDF5BC",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FDF5BC",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:429",
                "textId": "40488:430",
                "label": "--kendo-color-warning-subtle-hover (yellow-3) - #FCF0A2",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FCF0A2",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:431",
                "textId": "40488:432",
                "label": "--kendo-color-warning-subtle-active (yellow-4) - #FCEC88",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FCEC88",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:434",
                "textId": "40488:435",
                "label": "--kendo-color-warning-warning (yellow-9) - #F7D90C",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#F7D90C",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:436",
                "textId": "40488:437",
                "label": "--kendo-color-warning-hover (yellow-10) - #EBCE0A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#EBCE0A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:438",
                "textId": "40488:439",
                "label": "--kendo-color-warning-active (yellow-11) - #DFC308",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#DFC308",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:441",
                "textId": "40488:442",
                "label": "--kendo-color-warning-emphasis (yellow-6) - #FAE456",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FAE456",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:443",
                "textId": "40488:444",
                "label": "--kendo-color-warning-on-warning (neutral-12) - #232A36",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:445",
                "textId": "40488:446",
                "label": "--kendo-color-warning-on-surface (neutral-12) - #232A36",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:447",
                "textId": "40488:448",
                "label": "--kendo-color-warning-on-subtle (neutral-12) - #232A36",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12576",
        "titleId": "24892:7727",
        "title": "Error",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:375",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:377",
                "textId": "40488:378",
                "label": "--kendo-color-error-subtle (red-2) - #F4D3DC",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#F4D3DC",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:379",
                "textId": "40488:380",
                "label": "--kendo-color-error-subtle-hover (red-3) - #EFB5C5",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#EFB5C5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:381",
                "textId": "40488:382",
                "label": "--kendo-color-error-subtle-active (red-4) - #EA98AF",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#EA98AF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:384",
                "textId": "40488:385",
                "label": "--kendo-color-error-error (red-10) - #BB1342",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#BB1342",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:386",
                "textId": "40488:387",
                "label": "--kendo-color-error-hover (red-11) - #A70F39",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#A70F39",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:388",
                "textId": "40488:389",
                "label": "--kendo-color-error-active (red-12) - #920C32",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#920C32",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:391",
                "textId": "40488:392",
                "label": "--kendo-color-error-emphasis (red-6) - #DF6184",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#DF6184",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:393",
                "textId": "40488:394",
                "label": "--kendo-color-error-on-error (neutral-white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:395",
                "textId": "40488:396",
                "label": "--kendo-color-error-on-surface (red-12) - #920C32",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#920C32",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:397",
                "textId": "40488:398",
                "label": "--kendo-color-error-on-subtle (red-13) - #7E092A",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#7E092A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12585",
        "titleId": "24897:8043",
        "title": "Inverse",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:600",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:602",
                "textId": "40488:603",
                "label": "--kendo-color-inverse-subtle (neutral-6) - #CFD5DD",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#CFD5DD",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:604",
                "textId": "40488:605",
                "label": "--kendo-color-inverse-subtle-hover (neutral-7) - #B4BDC9",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:606",
                "textId": "40488:607",
                "label": "--kendo-color-inverse-subtle-active (neutral-8) - #99A4B3",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#99A4B3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:609",
                "textId": "40488:610",
                "label": "--kendo-color-inverse-inverse (neutral-12) - #232A36",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:611",
                "textId": "40488:612",
                "label": "--kendo-color-inverse-hover (neutral-13) - #151924",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#151924",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:613",
                "textId": "40488:614",
                "label": "--kendo-color-inverse-active (neutral-14) - #060813",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:616",
                "textId": "40488:617",
                "label": "--kendo-color-inverse-emphasis (neutral-8) - #99A4B3",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#99A4B3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:618",
                "textId": "40488:619",
                "label": "--kendo-color-inverse-on-inverse (neutral-white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:620",
                "textId": "40488:621",
                "label": "--kendo-color-inverse-on-surface (neutral-14) - #060813",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:622",
                "textId": "40488:623",
                "label": "--kendo-color-inverse-on-subtle (neutral-14) - #060813",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12580",
        "titleId": "24892:7731",
        "title": "Series A",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:650",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "40488:652",
                "textId": "40488:653",
                "label": "--kendo-color-series-a-subtle (indigo blue-8) - #7D82FF",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#7D82FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:654",
                "textId": "40488:655",
                "label": "--kendo-color-series-a-subtler (indigo blue-6) - #B1B5FF",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B1B5FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:657",
                "textId": "40488:658",
                "label": "--kendo-color-series-a-series-a (indigo blue-11) - #5558E8",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#5558E8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:660",
                "textId": "40488:661",
                "label": "--kendo-color-series-a-bold (indigo blue-13) - #383BA8",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#383BA8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:662",
                "textId": "40488:663",
                "label": "--kendo-color-series-a-bolder (indigo blue-14) - #2A2C82",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#2A2C82",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12581",
        "titleId": "24892:7732",
        "title": "Series B ",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40486:217",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "40486:219",
                "textId": "40486:220",
                "label": "--kendo-color-series-b-subtle (violet-8) - #C883F5",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#C883F5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:221",
                "textId": "40486:222",
                "label": "--kendo-color-series-b-subtler (violet-6) - #DDB5FB",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#DDB5FB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40486:224",
                "textId": "40486:225",
                "label": "--kendo-color-series-b-series-b (violet-10) - #B454EC",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B454EC",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40486:227",
                "textId": "40486:228",
                "label": "--kendo-color-series-b-bold (violet-12) - #77339F",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#77339F",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:229",
                "textId": "40486:230",
                "label": "--kendo-color-series-b-bolder (violet-13) - #572575",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#572575",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12582",
        "titleId": "24892:7733",
        "title": "Series C ",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24892:7403",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "24892:7405",
                "textId": "24892:7406",
                "label": "--kendo-color-series-c-subtle (flamingopink-70) - #FF82AE",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/subtle",
                    "variableId": "VariableID:23208:11306",
                    "color": "#FF82AE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24892:7407",
                "textId": "24892:7408",
                "label": "--kendo-color-series-c-subtler (flamingopink-50) - #FFACC9",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/subtler",
                    "variableId": "VariableID:23208:11307",
                    "color": "#FFACC9",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24892:7410",
                "textId": "24892:7411",
                "label": "--kendo-color-series-c (flamingopink-90) - #FF5892",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/series-c",
                    "variableId": "VariableID:23208:11303",
                    "color": "#FF5892",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24892:7413",
                "textId": "24892:7414",
                "label": "--kendo-color-series-c-bold (flamingopink-120) - #BF426E",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/bold",
                    "variableId": "VariableID:23208:11304",
                    "color": "#BF426E",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24892:7415",
                "textId": "24892:7416",
                "label": "--kendo-color-series-c-bolder (flamingopink-140) - #802C49",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/bolder",
                    "variableId": "VariableID:23208:11305",
                    "color": "#802C49",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12579",
        "titleId": "24892:7730",
        "title": "Series D ",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24776:6767",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "24776:6769",
                "textId": "24776:6770",
                "label": "--kendo-color-series-d-subtle (springgreen-70) - #79DDA0",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/subtle",
                    "variableId": "VariableID:23208:11289",
                    "color": "#79DDA0",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24776:6771",
                "textId": "24776:6772",
                "label": "--kendo-color-series-d-subtler (springgreen-50) - #A6E8C0",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/subtler",
                    "variableId": "VariableID:23208:11290",
                    "color": "#A6E8C0",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24776:6774",
                "textId": "24776:6775",
                "label": "--kendo-color-series-d (springgreen-90) - #4CD180",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/series-d",
                    "variableId": "VariableID:23208:11286",
                    "color": "#4CD180",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24776:6777",
                "textId": "24776:6778",
                "label": "--kendo-color-series-d-bold (springgreen-120) - #399D60",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/bold",
                    "variableId": "VariableID:23208:11287",
                    "color": "#399D60",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24776:6779",
                "textId": "24776:6780",
                "label": "--kendo-color-series-d-bolder (springgreen-140) - #266940",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/bolder",
                    "variableId": "VariableID:23208:11288",
                    "color": "#266940",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12578",
        "titleId": "24892:7729",
        "title": "Series E ",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24776:6738",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "24776:6740",
                "textId": "24776:6741",
                "label": "--kendo-color-series-e-subtle (lemonyellow-70) - #FFE989",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/subtle",
                    "variableId": "VariableID:23208:11284",
                    "color": "#FFE989",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24776:6742",
                "textId": "24776:6743",
                "label": "--kendo-color-series-e-subtler (lemonyellow-50) - #FFF0B1",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/subtler",
                    "variableId": "VariableID:23219:34255",
                    "color": "#FFF0B1",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24776:6745",
                "textId": "24776:6746",
                "label": "--kendo-color-series-e (lemonyellow-90) - #FFE162",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/series-e",
                    "variableId": "VariableID:23208:11281",
                    "color": "#FFE162",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24776:6748",
                "textId": "24776:6749",
                "label": "--kendo-color-series-e-bold (lemonyellow-120) - #BFA94A",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/bold",
                    "variableId": "VariableID:23208:11282",
                    "color": "#BFA94A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24776:6750",
                "textId": "24776:6751",
                "label": "--kendo-color-series-e-bolder (lemonyellow-140) - #807131",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/bolder",
                    "variableId": "VariableID:23208:11283",
                    "color": "#807131",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:12577",
        "titleId": "24892:7728",
        "title": "Series F",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#232A36",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24755:47959",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "24755:47966",
                "textId": "24755:47967",
                "label": "--kendo-color-series-f-subtle (coral-20) - #FF8A82",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/subtle",
                    "variableId": "VariableID:23208:11279",
                    "color": "#FF8A82",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24755:47968",
                "textId": "24755:47969",
                "label": "--kendo-color-series-f-subtler (coral-50) - #FFB1AC",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/subtler",
                    "variableId": "VariableID:23208:11280",
                    "color": "#FFB1AC",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24755:47955",
                "textId": "24755:47956",
                "label": "--kendo-color-series-f (coral-90) - #FF6358",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/series-f",
                    "variableId": "VariableID:23208:11276",
                    "color": "#FF6358",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24755:47971",
                "textId": "24755:47972",
                "label": "--kendo-color-series-f-bold (coral-120) - #BF4A42",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/bold",
                    "variableId": "VariableID:23208:11277",
                    "color": "#A33F38",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24755:47973",
                "textId": "24755:47974",
                "label": "--kendo-color-series-f-bolder (coral-140) - #80322C",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/bolder",
                    "variableId": "VariableID:23208:11278",
                    "color": "#5C201C",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  "dark": {
    "groups": [
      {
        "id": "24902:20227",
        "titleId": "24902:20228",
        "title": "Main",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24902:20229",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "24902:20235",
                "textId": "24902:20236",
                "label": "--kendo-color-app-surface (neutral-1) - #060813",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:20233",
                "textId": "24902:20234",
                "label": "--kendo-color-surface (neutral-4) - #1A1D28",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/surface",
                    "variableId": "VariableID:23263:173447",
                    "color": "#1A1D28",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:20231",
                "textId": "24902:20232",
                "label": "--kendo-color-surface-alt (neutral-2) - #0E111C",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/surface-alt",
                    "variableId": "VariableID:23263:173444",
                    "color": "#0E111C",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24902:20238",
                "textId": "24902:20239",
                "label": "--kendo-color-on-app-surface (neutral-15) - #ECEFF3",
                "width": 280,
                "height": 188,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:20240",
                "textId": "24902:20241",
                "label": "--kendo-color-subtle (neutral-13) - #D8DDE5",
                "width": 280,
                "height": 188,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/subtle",
                    "variableId": "VariableID:23263:173446",
                    "color": "#D8DDE5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24902:20243",
                "textId": "24902:20244",
                "label": "--kendo-color-border (neutral-11) - #697586, 25%",
                "width": 280,
                "height": 188,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 0.24,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24902:20245",
                "textId": "24902:20246",
                "label": "--kendo-color-border-alt\n(neutral-11) - #697586, 50%",
                "width": 280,
                "height": 188,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color/border-alt",
                    "variableId": "VariableID:23263:173450",
                    "color": "#697586",
                    "opacity": 0.5,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 0.24,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20134",
        "titleId": "24892:7737",
        "title": "Base",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24642:341907",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "24642:341909",
                "textId": "24642:341910",
                "label": "--kendo-color-base-subtle (neutral-4) - #1A1D28",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/subtle",
                    "variableId": "VariableID:23190:40665",
                    "color": "#1A1D28",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-subtle",
                    "variableId": "VariableID:23192:11190",
                    "color": "#E4E8EE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:341911",
                "textId": "24642:341912",
                "label": "--kendo-color-base-subtle-hover (neutral-5) - #1C212D",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/subtle-hover",
                    "variableId": "VariableID:23192:11182",
                    "color": "#1C212D",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-subtle",
                    "variableId": "VariableID:23192:11190",
                    "color": "#E4E8EE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:341913",
                "textId": "24642:341914",
                "label": "--kendo-color-base-subtle-acitve (neutral-6) - #222835",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/subtle-active",
                    "variableId": "VariableID:23192:11183",
                    "color": "#222835",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-subtle",
                    "variableId": "VariableID:23192:11190",
                    "color": "#E4E8EE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24642:341916",
                "textId": "24642:341917",
                "label": "--kendo-color-base \n(neutral-8) - #2B3241",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/base",
                    "variableId": "VariableID:23192:11184",
                    "color": "#2B3241",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-base",
                    "variableId": "VariableID:23192:11188",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:341918",
                "textId": "24642:341919",
                "label": "--kendo-color-base-hover (neutral-9) - #313948",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/hover",
                    "variableId": "VariableID:23192:11185",
                    "color": "#313948",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-base",
                    "variableId": "VariableID:23192:11188",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:341920",
                "textId": "24642:341921",
                "label": "--kendo-color-base-active  (neutral-10) - #3E4857",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/active",
                    "variableId": "VariableID:23192:11186",
                    "color": "#3E4857",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-base",
                    "variableId": "VariableID:23192:11188",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24642:341923",
                "textId": "24642:341924",
                "label": "--kendo-color-base-emphasis (neutral-11) - #697586",
                "width": 280,
                "height": 94,
                "padding": [
                  8,
                  16,
                  8,
                  16
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/emphasis",
                    "variableId": "VariableID:23192:11187",
                    "color": "#697586",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:341925",
                "textId": "24642:341926",
                "label": "--kendo-color-on-base (neutral-15) - #ECEFF3",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-base",
                    "variableId": "VariableID:23192:11188",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#000000",
                    "opacity": 0.08,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:341927",
                "textId": "24642:341928",
                "label": "--kendo-color-base-on-surface (neutral-15) - #ECEFF3",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-surface",
                    "variableId": "VariableID:23192:11189",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#000000",
                    "opacity": 0.08,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:341929",
                "textId": "24642:341930",
                "label": "--kendo-color-base-on-subtle (neutral-14) - #E4E8EE",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-base/on-subtle",
                    "variableId": "VariableID:23192:11190",
                    "color": "#E4E8EE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#000000",
                    "opacity": 0.08,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20135",
        "titleId": "24892:7738",
        "title": "Primary - Default",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24642:342147",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "24642:342149",
                "textId": "24642:342150",
                "label": "--kendo-color-primary-subtle\n (slate-4) - #1E2638",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/subtle",
                    "variableId": "VariableID:23192:11191",
                    "color": "#1E2638",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-subtle",
                    "variableId": "VariableID:23192:11683",
                    "color": "#EAEFF5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "24642:342151",
                "textId": "24642:342152",
                "label": "--kendo-color-primary-subtle-hover (slate-5) - #252E40",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/subtle-hover",
                    "variableId": "VariableID:23192:11674",
                    "color": "#252E40",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-subtle",
                    "variableId": "VariableID:23192:11683",
                    "color": "#EAEFF5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "24642:342153",
                "textId": "24642:342154",
                "label": "--kendo-color-primary-subtle-acitve  (slate-6) - #2D3548",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/subtle-active",
                    "variableId": "VariableID:23192:11675",
                    "color": "#2D3548",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-subtle",
                    "variableId": "VariableID:23192:11683",
                    "color": "#EAEFF5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24642:342156",
                "textId": "24642:342157",
                "label": "--kendo-color-primary (slate-11) - #CBD5E1",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/primary",
                    "variableId": "VariableID:23192:11676",
                    "color": "#CBD5E1",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-primary",
                    "variableId": "VariableID:23192:11681",
                    "color": "#111828",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:342158",
                "textId": "24642:342159",
                "label": "--kendo-color-primary-hover (slate-12) - #D7DFE9",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/hover",
                    "variableId": "VariableID:23192:11677",
                    "color": "#D7DFE9",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-primary",
                    "variableId": "VariableID:23192:11681",
                    "color": "#111828",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:342160",
                "textId": "24642:342161",
                "label": "--kendo-color-primary-active  (slate-13) - #E2E8F0",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/active",
                    "variableId": "VariableID:23192:11678",
                    "color": "#E2E8F0",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-primary",
                    "variableId": "VariableID:23192:11681",
                    "color": "#111828",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24642:342163",
                "textId": "24642:342164",
                "label": "--kendo-color-primary-emphasis (slate-8) - #7D8CA2",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/emphasis",
                    "variableId": "VariableID:23192:11679",
                    "color": "#7D8CA2",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "24642:342165",
                "textId": "24642:342166",
                "label": "--kendo-color-on-primary (slate-2) - #111828",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-primary",
                    "variableId": "VariableID:23192:11681",
                    "color": "#111828",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:342167",
                "textId": "24642:342168",
                "label": "--kendo-color-primary-on-surface (slate-14) - #EAEFF5",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-surface",
                    "variableId": "VariableID:23192:11682",
                    "color": "#EAEFF5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24642:342169",
                "textId": "24642:342170",
                "label": "--kendo-color-primary-on-subtle (slate-14) - #EAEFF5",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-primary/on-subtle",
                    "variableId": "VariableID:23192:11683",
                    "color": "#EAEFF5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20137",
        "titleId": "24892:7740",
        "title": " Secondary",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24703:116699",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "24703:116701",
                "textId": "24703:116702",
                "label": "--kendo-color-secondary-subtle (indigo blue-2) - #27295B",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/subtle",
                    "variableId": "VariableID:23201:11231",
                    "color": "#27295B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-subtle",
                    "variableId": "VariableID:23201:11240",
                    "color": "#EBECFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "24703:116703",
                "textId": "24703:116704",
                "label": "--kendo-color-secondary-subtle-hover (indigo blue-3) - #2D3069",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/subtle-hover",
                    "variableId": "VariableID:23201:11232",
                    "color": "#2D3069",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-subtle",
                    "variableId": "VariableID:23201:11240",
                    "color": "#EBECFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "24703:116705",
                "textId": "24703:116706",
                "label": "--kendo-color-secondary-subtle-acitve (indigo blue-4) - #343677",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/subtle-active",
                    "variableId": "VariableID:23201:11233",
                    "color": "#343677",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-subtle",
                    "variableId": "VariableID:23201:11240",
                    "color": "#EBECFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24703:116708",
                "textId": "24703:116709",
                "label": "--kendo-color-secondary (indigo blue-7) - #5558E8",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/secondary",
                    "variableId": "VariableID:23201:11234",
                    "color": "#5558E8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-secondary",
                    "variableId": "VariableID:23201:11238",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              },
              {
                "id": "24703:116710",
                "textId": "24703:116711",
                "label": "--kendo-color-secondary-hover (indigo blue-6) - #474ACB",
                "width": 280,
                "height": 125.333,
                "padding": [
                  8,
                  16,
                  8,
                  16
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/hover",
                    "variableId": "VariableID:23201:11235",
                    "color": "#474ACB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-secondary",
                    "variableId": "VariableID:23201:11238",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24703:116712",
                "textId": "24703:116713",
                "label": "--kendo-color-secondary-active (indigo blue-5) - #383BA8",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/active",
                    "variableId": "VariableID:23201:11236",
                    "color": "#383BA8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-secondary",
                    "variableId": "VariableID:23201:11238",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  0,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24703:116715",
                "textId": "24703:116716",
                "label": "--kendo-color-secondary-emphasis (indigo blue-1) - #202152",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/emphasis",
                    "variableId": "VariableID:23201:11237",
                    "color": "#202152",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24703:116717",
                "textId": "24703:116718",
                "label": "--kendo-color-on-secondary (white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-secondary",
                    "variableId": "VariableID:23201:11238",
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24703:116719",
                "textId": "24703:116720",
                "label": "--kendo-color-secondary-on-surface (indigo blue-13) - #E0E2FF",
                "width": 280,
                "height": 94,
                "padding": [
                  8,
                  16,
                  8,
                  16
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-surface",
                    "variableId": "VariableID:23201:11239",
                    "color": "#E0E2FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24703:116721",
                "textId": "24703:116722",
                "label": "--kendo-color-secondary-on-subtle (indigo blue-14) - #EBECFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-secondary/on-subtle",
                    "variableId": "VariableID:23201:11240",
                    "color": "#EBECFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20138",
        "titleId": "24892:7741",
        "title": "Tertiary",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40486:33",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40486:35",
                "textId": "40486:36",
                "label": "--kendo-color-tertiary-subtle (violet-1) - #1B0824",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#1B0824",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:37",
                "textId": "40486:38",
                "label": "--kendo-color-tertiary-subtle-hover (violet-2) - #2A1137",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#2A1137",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:39",
                "textId": "40486:40",
                "label": "--kendo-color-tertiary-subtle-active (violet-3) - #3A1A4A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#3A1A4A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40486:42",
                "textId": "40486:43",
                "label": "--kendo-color-tertiary-tertiary (violet-5) - #5C2D71",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#5C2D71",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:44",
                "textId": "40486:45",
                "label": "--kendo-color-tertiary-hover (violet-6) - #6D3685",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#6D3685",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:46",
                "textId": "40486:47",
                "label": "--kendo-color-tertiary-active (violet-7) - #7F4099",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#7F4099",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40486:49",
                "textId": "40486:50",
                "label": "--kendo-color-tertiary-emphasis (violet-9) - #BE69F2",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#BE69F2",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:51",
                "textId": "40486:52",
                "label": "--kendo-color-tertiary-on-tertiary (violet-13) - #E8CDF6",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#E8CDF6",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:53",
                "textId": "40486:54",
                "label": "--kendo-color-tertiary-on-surface (violet-13) - #E8CDF6",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#E8CDF6",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:55",
                "textId": "40486:56",
                "label": "--kendo-color-tertiary-on-subtle (violet-15) - #FBF6FF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FBF6FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20139",
        "titleId": "24892:7742",
        "title": "Success",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:575",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:577",
                "textId": "40488:578",
                "label": "--kendo-color-success-subtle (green-2) - #034932",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#034932",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:579",
                "textId": "40488:580",
                "label": "--kendo-color-success-subtle-hover (green-3) - #05563B",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#05563B",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:581",
                "textId": "40488:582",
                "label": "--kendo-color-success-subtle-active (green-4) - #076244",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#076244",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:584",
                "textId": "40488:585",
                "label": "--kendo-color-success-success (green-6) - #0E7A56",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#0E7A56",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:586",
                "textId": "40488:587",
                "label": "--kendo-color-success-hover (green-5) - #0A6E4D",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#0A6E4D",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:588",
                "textId": "40488:589",
                "label": "--kendo-color-success-active (green-4) - #076244",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#076244",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:591",
                "textId": "40488:592",
                "label": "--kendo-color-success-emphasis (green-7) - #128760",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#128760",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:593",
                "textId": "40488:594",
                "label": "--kendo-color-success-on-success (neutral-white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:595",
                "textId": "40488:596",
                "label": "--kendo-color-success-on-surface (green-11) - #69BCA1",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#69BCA1",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:597",
                "textId": "40488:598",
                "label": "--kendo-color-success-on-subtle (green-14) - #C9E4DB",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#C9E4DB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20140",
        "titleId": "24892:7743",
        "title": "Info",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:500",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:502",
                "textId": "40488:503",
                "label": "--kendo-color-info-subtle (blue-2) - #014669",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#014669",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:504",
                "textId": "40488:505",
                "label": "--kendo-color-info-subtle-hover (blue-3) - #02517A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#02517A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:506",
                "textId": "40488:507",
                "label": "--kendo-color-info-subtle-active (blue-4) - #025C8A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#025C8A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:509",
                "textId": "40488:510",
                "label": "--kendo-color-info-info (blue-6) - #0472AB",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#0472AB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:511",
                "textId": "40488:512",
                "label": "--kendo-color-info-hover (blue-5) - #03679A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#03679A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:513",
                "textId": "40488:514",
                "label": "--kendo-color-info-active (blue-4) - #025C8A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#025C8A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:516",
                "textId": "40488:517",
                "label": "--kendo-color-info-emphasis (blue-6) - #0472AB",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#0472AB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:518",
                "textId": "40488:519",
                "label": "--kendo-color-info-on-info (neutral-white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:520",
                "textId": "40488:521",
                "label": "--kendo-color-info-on-surface (blue-11) - #67B3D9",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#67B3D9",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:522",
                "textId": "40488:523",
                "label": "--kendo-color-info-on-subtle (blue-14) - #C2E1F0",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#C2E1F0",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20141",
        "titleId": "24892:7744",
        "title": "Warning",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:450",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:452",
                "textId": "40488:453",
                "label": "--kendo-color-warning-subtle (yellow-2) - #9F8B02",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#9F8B02",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:454",
                "textId": "40488:455",
                "label": "--kendo-color-warning-subtle-hover (yellow-3) - #BBA204",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#BBA204",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:456",
                "textId": "40488:457",
                "label": "--kendo-color-warning-subtle-active (yellow-4) - #D0B506",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#D0B506",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:459",
                "textId": "40488:460",
                "label": "--kendo-color-warning-warning (yellow-6) - #EBCE0A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#EBCE0A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:461",
                "textId": "40488:462",
                "label": "--kendo-color-warning-hover (yellow-5) - #DFC308",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#DFC308",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:463",
                "textId": "40488:464",
                "label": "--kendo-color-warning-active (yellow-4) - #D0B506",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#D0B506",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:466",
                "textId": "40488:467",
                "label": "--kendo-color-warning-emphasis (yellow-8) - #F8DC24",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#F8DC24",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:468",
                "textId": "40488:469",
                "label": "--kendo-color-warning-on-warning (neutral-5) - #1C212D",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#1C212D",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:470",
                "textId": "40488:471",
                "label": "--kendo-color-warning-on-surface (yellow-9) - #F9E03D",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#F9E03D",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:472",
                "textId": "40488:473",
                "label": "--kendo-color-warning-on-subtle (neutral-1) - #060813",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20142",
        "titleId": "24892:7745",
        "title": "Error",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:400",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:402",
                "textId": "40488:403",
                "label": "--kendo-color-error-subtle (red-2) - #6A0622",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#6A0622",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:404",
                "textId": "40488:405",
                "label": "--kendo-color-error-subtle-hover (red-3) - #7E092A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#7E092A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:406",
                "textId": "40488:407",
                "label": "--kendo-color-error-subtle-active (red-4) - #920C32",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#920C32",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:409",
                "textId": "40488:410",
                "label": "--kendo-color-error-error (red-5) - #A70F39",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#A70F39",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:411",
                "textId": "40488:412",
                "label": "--kendo-color-error-hover (red-4) - #920C32",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#920C32",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:413",
                "textId": "40488:414",
                "label": "--kendo-color-error-active (red-3) - #7E092A",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#7E092A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:416",
                "textId": "40488:417",
                "label": "--kendo-color-error-emphasis (red-8) - #D42F5D",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#D42F5D",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:418",
                "textId": "40488:419",
                "label": "--kendo-color-error-on-error (neutral-white) - #FFFFFF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:420",
                "textId": "40488:421",
                "label": "--kendo-color-error-on-surface (red-12) - #EA98AF",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#EA98AF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:422",
                "textId": "40488:423",
                "label": "--kendo-color-error-on-subtle (red-14) - #F4D3DC",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#F4D3DC",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20201",
        "titleId": "24902:20202",
        "title": "Inverse",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:625",
        "layout": "columns",
        "columns": [
          {
            "cells": [
              {
                "id": "40488:627",
                "textId": "40488:628",
                "label": "--kendo-color-inverse-subtle (neutral-10) - #3E4857",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#3E4857",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:629",
                "textId": "40488:630",
                "label": "--kendo-color-inverse-subtle-hover (neutral-11) - #697586",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#697586",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:631",
                "textId": "40488:632",
                "label": "--kendo-color-inverse-subtle-active (neutral-12) - #828D9D",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#828D9D",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:634",
                "textId": "40488:635",
                "label": "--kendo-color-inverse-inverse (neutral-15) - #ECEFF3",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:636",
                "textId": "40488:637",
                "label": "--kendo-color-inverse-hover (neutral-14) - #E4E8EE",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#E4E8EE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:638",
                "textId": "40488:639",
                "label": "--kendo-color-inverse-active (neutral-13) - #D8DDE5",
                "width": 280,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#D8DDE5",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:641",
                "textId": "40488:642",
                "label": "--kendo-color-inverse-emphasis (neutral-10) - #3E4857",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#3E4857",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:643",
                "textId": "40488:644",
                "label": "--kendo-color-inverse-on-inverse (neutral-black) - #000000",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#000000",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:645",
                "textId": "40488:646",
                "label": "--kendo-color-inverse-on-surface (neutral-15) - #ECEFF3",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:647",
                "textId": "40488:648",
                "label": "--kendo-color-inverse-on-subtle (neutral-14) - #E4E8EE",
                "width": 280,
                "height": 94,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#E4E8EE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20146",
        "titleId": "24892:7749",
        "title": "Series A",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40488:665",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "40488:667",
                "textId": "40488:668",
                "label": "--kendo-color-series-a-subtle (indigo blue-6) - #474ACB",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#474ACB",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:669",
                "textId": "40488:670",
                "label": "--kendo-color-series-a-subtler (indigo blue-5) - #383BA8",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#383BA8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:672",
                "textId": "40488:673",
                "label": "--kendo-color-series-a-series-a (indigo blue-7) - #5558E8",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#5558E8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40488:675",
                "textId": "40488:676",
                "label": "--kendo-color-series-a-bold (indigo blue-9) - #7175FE",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#7175FE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40488:677",
                "textId": "40488:678",
                "label": "--kendo-color-series-a-bolder (indigo blue-10) - #B1B5FF",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B1B5FF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20147",
        "titleId": "24892:7750",
        "title": "Series B",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "40486:232",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "40486:234",
                "textId": "40486:235",
                "label": "--kendo-color-series-b-subtle (violet-7) - #7F4099",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#7F4099",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:236",
                "textId": "40486:237",
                "label": "--kendo-color-series-b-subtler (violet-5) - #5C2D71",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#5C2D71",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40486:239",
                "textId": "40486:240",
                "label": "--kendo-color-series-b-series-b (violet-9) - #BE69F2",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#BE69F2",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#FFFFFF",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "40486:242",
                "textId": "40486:243",
                "label": "--kendo-color-series-b-bold (violet-11) - #D79CF7",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#D79CF7",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "40486:244",
                "textId": "40486:245",
                "label": "--kendo-color-series-b-bolder (violet-12) - #E3B5FA",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#E3B5FA",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#232A36",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": null,
                    "variableId": null,
                    "color": "#B4BDC9",
                    "opacity": 0.35,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20148",
        "titleId": "24892:7751",
        "title": "Series C",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24892:7704",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "24892:7706",
                "textId": "24892:7707",
                "label": "--kendo-color-series-c-subtle (flamingopink-40) - #BF426E",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/subtle",
                    "variableId": "VariableID:23208:11306",
                    "color": "#BF426E",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24892:7708",
                "textId": "24892:7709",
                "label": "--kendo-color-series-c-subtler (flamingopink-20) - #802C49",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/subtler",
                    "variableId": "VariableID:23208:11307",
                    "color": "#802C49",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24892:7711",
                "textId": "24892:7712",
                "label": "--kendo-color-series-c (flamingopink-60) - #EA5186",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/series-c",
                    "variableId": "VariableID:23208:11303",
                    "color": "#EA5186",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24892:7714",
                "textId": "24892:7715",
                "label": "--kendo-color-series-c-bold (flamingopink-90) - #FF82AE",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/bold",
                    "variableId": "VariableID:23208:11304",
                    "color": "#FF82AE",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24892:7716",
                "textId": "24892:7717",
                "label": "--kendo-color-series-c-bolder (flamingopink-110) - #FFACC9",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-c/bolder",
                    "variableId": "VariableID:23208:11305",
                    "color": "#FFACC9",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20145",
        "titleId": "24892:7748",
        "title": "Series D",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24776:6781",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "24776:6783",
                "textId": "24776:6784",
                "label": "--kendo-color-series-d-subtle (springgreen-50) - #3FAE6A",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/subtle",
                    "variableId": "VariableID:23208:11289",
                    "color": "#3FAE6A",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24776:6785",
                "textId": "24776:6786",
                "label": "--kendo-color-series-d-subtler (springgreen-30) - #2F834F",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/subtler",
                    "variableId": "VariableID:23208:11290",
                    "color": "#2F834F",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24776:6788",
                "textId": "24776:6789",
                "label": "--kendo-color-series-d (springgreen-70) - #4CD180",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/series-d",
                    "variableId": "VariableID:23208:11286",
                    "color": "#4CD180",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24776:6791",
                "textId": "24776:6792",
                "label": "--kendo-color-series-d-bold (springgreen-90) - #79DDA0",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/bold",
                    "variableId": "VariableID:23208:11287",
                    "color": "#79DDA0",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24776:6793",
                "textId": "24776:6794",
                "label": "--kendo-color-series-d-bolder (springgreen-110) - #A6E8C0",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-d/bolder",
                    "variableId": "VariableID:23208:11288",
                    "color": "#A6E8C0",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20144",
        "titleId": "24892:7747",
        "title": "Series E",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24776:6753",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "24776:6755",
                "textId": "24776:6756",
                "label": "--kendo-color-series-e-subtle (lemonyellow-40) - #D4BC52",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/subtle",
                    "variableId": "VariableID:23208:11284",
                    "color": "#D4BC52",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24776:6757",
                "textId": "24776:6758",
                "label": "--kendo-color-series-e-subtler (lemonyellow-20) - #A3913F",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/subtler",
                    "variableId": "VariableID:23219:34255",
                    "color": "#A3913F",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24776:6760",
                "textId": "24776:6761",
                "label": "--kendo-color-series-e (lemonyellow-70) - #FFE162",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/series-e",
                    "variableId": "VariableID:23208:11281",
                    "color": "#FFE162",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24776:6763",
                "textId": "24776:6764",
                "label": "--kendo-color-series-e-bold (lemonyellow-90) - #FFED9D",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/bold",
                    "variableId": "VariableID:23208:11282",
                    "color": "#FFED9D",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24776:6765",
                "textId": "24776:6766",
                "label": "--kendo-color-series-e-bolder (lemonyellow-110) - #FFED9D",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-e/bolder",
                    "variableId": "VariableID:23208:11283",
                    "color": "#FFF7D4",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      },
      {
        "id": "24902:20143",
        "titleId": "24892:7746",
        "title": "Series F",
        "titleFills": [
          {
            "binding": "Swatch::kendo-color/on-app-surface",
            "variableId": "VariableID:23263:173445",
            "color": "#ECEFF3",
            "opacity": 1,
            "visible": true
          }
        ],
        "tableId": "24763:53987",
        "layout": "rows",
        "rows": [
          {
            "cells": [
              {
                "id": "24763:53989",
                "textId": "24763:53990",
                "label": "--kendo-color-series-f-subtle (coral-40) - #A43F39",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/subtle",
                    "variableId": "VariableID:23208:11279",
                    "color": "#BB4841",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24763:53991",
                "textId": "24763:53992",
                "label": "--kendo-color-series-f-subtler (coral-20) - #752D29",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/subtler",
                    "variableId": "VariableID:23208:11280",
                    "color": "#8C3631",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24763:53994",
                "textId": "24763:53995",
                "label": "--kendo-color-series-f (coral-70) - #EA5A51",
                "width": 840,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/series-f",
                    "variableId": "VariableID:23208:11276",
                    "color": "#EA5A51",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/on-app-surface",
                    "variableId": "VariableID:23263:173445",
                    "color": "#ECEFF3",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          },
          {
            "cells": [
              {
                "id": "24763:53997",
                "textId": "24763:53998",
                "label": "--kendo-color-series-f-bold (coral-90) - #F08C85",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/bold",
                    "variableId": "VariableID:23208:11277",
                    "color": "#F08C85",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              },
              {
                "id": "24763:53999",
                "textId": "24763:54000",
                "label": "--kendo-color-series-f-bolder (coral-110) - #F5ADA8",
                "width": 420,
                "height": 125.333,
                "padding": [
                  20,
                  20,
                  20,
                  20
                ],
                "fills": [
                  {
                    "binding": "Swatch::kendo-color-series-f/bolder",
                    "variableId": "VariableID:23208:11278",
                    "color": "#F5ADA8",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "textFills": [
                  {
                    "binding": "Swatch::kendo-color/app-surface",
                    "variableId": "VariableID:23263:173448",
                    "color": "#060813",
                    "opacity": 1,
                    "visible": true
                  }
                ],
                "strokes": [
                  {
                    "binding": "Swatch::kendo-color/border",
                    "variableId": "VariableID:23263:173449",
                    "color": "#697586",
                    "opacity": 0.25,
                    "visible": true
                  }
                ],
                "strokeWidths": [
                  1,
                  1,
                  1,
                  1
                ]
              }
            ]
          }
        ]
      }
    ]
  }
};
