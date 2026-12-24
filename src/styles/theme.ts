export const theme = {
  colors: {
    background: "#FFFFFF",
    foreground: "#131313",

    focus: {
      indicator: "#B95113",
      assistant: "#FFFFFF",
    },

    brand: {
      emerald: {
        10: "#DFF2ED",
        20: "#B2DFD0",
        30: "#80CAB1",
        40: "#4FB494",
        50: "#29A480",
        60: "#018762",
        70: "#007756",
        80: "#014C37",
      },
    },

    system: {
      gray: {
        20: "#F0F0F0",
        30: "#CFCFCF",
        40: "#BFBFBF",
        50: "#737373",
        60: "#515151",
        70: "#2D2D2D",
        80: "#131313",
      },

      green: {
        10: "#EBF9F0",
        20: "#C4EED1",
        30: "#9CE2B2",
        40: "#75D693",
        50: "#4ECB74",
        60: "#00B15C",
        70: "#298A46",
      },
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