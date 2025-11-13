export interface ThemeColors {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
}

export interface ThemeFonts {
  heading: string;
  body: string;
}

export interface ThemeRadius {
  small: string;
  medium: string;
  large: string;
}

export interface ThemeSpacing {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
}

export interface Theme {
  id: string;
  name: string;
  colors: ThemeColors;
  fonts: ThemeFonts;
  radius: ThemeRadius;
  spacing: ThemeSpacing;
  school?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface DefaultThemeValues {
  colors: ThemeColors;
  fonts: ThemeFonts;
  radius: ThemeRadius;
  spacing: ThemeSpacing;
}

export const DEFAULT_THEME: DefaultThemeValues = {
  colors: {
    primary: "#3b82f6",
    secondary: "#8b5cf6",
    background: "#ffffff",
    surface: "#f9fafb",
    text: "#1f2937",
  },
  fonts: {
    heading: "Inter",
    body: "Inter",
  },
  radius: {
    small: "0.25rem",
    medium: "0.5rem",
    large: "1rem",
  },
  spacing: {
    xs: "0.5rem",
    sm: "1rem",
    md: "1.5rem",
    lg: "2rem",
    xl: "3rem",
  },
};
