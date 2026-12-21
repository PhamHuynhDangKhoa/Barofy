export const THEME = {
  colors: {
    primary: "#1DB954", // Spotify Green
    primaryLight: "#1ed760",
    primaryDark: "#169c46",

    background: "#121212", // Pure Dark
    surface: "#181818",
    card: "#282828",
    cardHover: "#333333",

    text: "#FFFFFF",
    textSecondary: "#B3B3B3",
    textMuted: "#777777",

    border: "#282828",
    borderLight: "#383838",

    error: "#F44336",
    warning: "#FFA000",
    success: "#1DB954",
    info: "#2196F3",
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  borderRadius: {
    sm: 8,
    md: 12,
    lg: 16,
    full: 9999,
  },
} as const;
