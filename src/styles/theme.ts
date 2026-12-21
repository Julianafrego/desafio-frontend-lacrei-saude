export const theme = {
  colors: {
    background: "#ffffff",
    foreground: "#171717",

    green: {
      100: "#22a194",
      200: "#009990",
      300: "#00877e",
      400: "#00766e",
      500: "#005e58",
    },
  },

  typography: {
    fontFamily: "var(--font-nunito), sans-serif",

    weight: {
      regular: 400,
      medium: 500,
      semiBold: 600,
      bold: 700,
      extraBold: 800,
      black: 900,
    },

    sizes: {
      xs: "0.75rem",
      sm: "0.875rem",
      md: "1rem",
      lg: "1.25rem",
      xl: "1.5rem",
      heading: "3rem",
      display: "6rem",
    },
  },

  spacing: {
    xs: "0.5rem",
    sm: "1rem",
    md: "1.5rem",
    lg: "2rem",
    xl: "3rem",
    "2xl": "4rem",
    "3xl": "6rem",
  },

  radius: {
    sm: "0.5rem",
    md: "0.75rem",
    lg: "1rem",
    xl: "1.5rem",
    full: "9999px",
  },
} as const;

export type AppTheme = typeof theme;