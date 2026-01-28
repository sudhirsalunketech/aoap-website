export const COLORS = {
  // Brand colors
  brandOrange: "#F5A039",
  brandOrangeLight: "#F59A23",
  brandOrangeDark: "#F08A00",
  brandBlack: "#494745",
  brandOrange200: "#E48109",
  dARKMOSSGREEN: "#2D4635",

  // Basic colors
  white: "#FFFFFF",
  black: "#000000",
  creamWhite: "#FFF7E8",
  cream: "#f9f8ed",
  bgOrangeLight: "#FFF4E8",

  // Gray scale
  gray900: "#111827",
  gray700: "#4B5563",
  gray300: "#D1D5DB",
  gray200: "#E5E7EB",
  gray100: "#F3F4F6",
  textMain: "#2E2E2E",
  textMuted: "#6A6A6A",
  textMutedLight: "#6B6B6B",
  textDark: "#3F3F3F",

  // Accent colors
  accent2: "#8C6B57",
  accentGreen: "#2D4937",
  accentDark: "#585C60",

  // Light colors
  lightOrange100: "#FFF5EA",
  lightOrange200: "#FFEBD2",
  hoverMint: "#DDF2E5",
  surfaceBg1: "#FEFFF6",
  paleGray: "#E2E2E2",
  dividerGray: "#E6E6E6",

  // Table/Border colors
  tableHeaderBg: "#F5EBDD",
  borderOrange: "#F6B26B",

  // Status/Error colors
  errorRed: "#DC2626",
  successGreen: "#16A34A",
} as const;

export type ColorKey = keyof typeof COLORS;
