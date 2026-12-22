export const globalCss = {
  extend: {
    "*": {
      "--global-color-border": "colors.border",
      "--global-color-placeholder": "colors.fg.subtle",
      "--global-color-selection": "colors.colorPalette.subtle.bg",
      "--global-color-focus-ring": "colors.colorPalette.solid.bg",
    },
    html: {
      colorPalette: "gray",
      colorScheme: "light",
    },
    // THEME_BOOT_SCRIPT sets .dark. This turns native controls and scrollbars dark.
    "html.dark": {
      colorScheme: "dark",
    },
    body: {
      background: "bg.default",
      color: "fg.default",
    },
  },
};
