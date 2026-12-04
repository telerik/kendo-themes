export const elevations = [
  {
    "level": 1,
    "height": 80,
    "lightValues": [
      "0 0px 4px 1px #384250, 5%",
      "0 4px 6px -2px #384250, 6%"
    ],
    "darkSurface": "oklch(0.195 0.024 272)",
    "usage": "/// Resting, slightly elevated surfaces (App Bar, Drawer, etc.)"
  },
  {
    "level": 2,
    "height": 104,
    "lightValues": [
      "0 -1px 2px 0 #384250, 3%",
      "0 4px 6px -2px #384250, 2%",
      "0 12px 16px -4px #384250, 8%"
    ],
    "darkSurface": "oklch(0.210 0.025 272)",
    "usage": "/// Raised above surfaces (Popup, Popover, FAB, etc.)"
  },
  {
    "level": 3,
    "height": 104,
    "lightValues": [
      "0 -1px 2px 0 #384250, 3%",
      "0 8px 10px -4px #384250, 4% ",
      "0 16px 20px -4px #384250, 8%"
    ],
    "darkSurface": "oklch(0.225 0.026 272)",
    "usage": "/// Floating, blocking surfaces (Dialog, Window)"
  },
  {
    "level": 4,
    "height": 104,
    "lightValues": [
      "0 -1px 2px 0 #384250, 3%",
      "0 12px 14px -4px #384250, 4%",
      "0 18px 24px -5px #384250, 8%"
    ],
    "darkSurface": "oklch(0.240 0.027 272)",
    "usage": "/// (not assigned as resting level)"
  },
  {
    "level": 5,
    "height": 104,
    "lightValues": [
      "0 -1px 2px 0 #384250, 3% ",
      "0 16px 18px -6px #384250, 6% ",
      "0 20px 28px -6px #384250, 8%"
    ],
    "darkSurface": "oklch(0.255 0.028 272)",
    "usage": "/// (not assigned as resting level)"
  }
] as const;

export const meridianDarkElevationShadows = {
    1: '0 0 4px 1px rgba(56, 66, 80, 0.05), 0 4px 6px -2px rgba(56, 66, 80, 0.06)',
    2: '0 -1px 2px 0 rgba(56, 66, 80, 0.03), 0 4px 6px -2px rgba(56, 66, 80, 0.02), 0 12px 16px -4px rgba(56, 66, 80, 0.08)',
    3: '0 -1px 2px 0 rgba(56, 66, 80, 0.03), 0 8px 10px -4px rgba(56, 66, 80, 0.04), 0 16px 20px -4px rgba(56, 66, 80, 0.08)',
    4: '0 -1px 2px 0 rgba(56, 66, 80, 0.03), 0 12px 14px -4px rgba(56, 66, 80, 0.04), 0 18px 24px -5px rgba(56, 66, 80, 0.08)',
    5: '0 -1px 2px 0 rgba(56, 66, 80, 0.03), 0 16px 18px -6px rgba(56, 66, 80, 0.06), 0 20px 28px -6px rgba(56, 66, 80, 0.08)',
} as const;
