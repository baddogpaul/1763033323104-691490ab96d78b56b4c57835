"use client";

import React from "react";
import { createContext, useContext, ReactNode } from "react";
import { Theme } from "@shared/types/Theme";

// Create Theme Context with proper typing
const ThemeContext = createContext<Theme | null>(null);

interface ThemeProviderProps {
  theme: Theme;
  children: ReactNode;
}

// Default theme values from Global Theme Specification
const DEFAULT_THEME: Theme = {
  id: "default",
  name: "Default Theme",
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

export function ThemeProvider({ theme, children }: ThemeProviderProps) {
  const appliedTheme = theme || DEFAULT_THEME;

  return (
    <ThemeContext.Provider value={appliedTheme}>
      <div
        style={
          {
            "--color-primary": appliedTheme.colors.primary,
            "--color-secondary": appliedTheme.colors.secondary,
            "--color-background": appliedTheme.colors.background,
            "--color-surface": appliedTheme.colors.surface,
            "--color-text": appliedTheme.colors.text,
            "--font-heading": appliedTheme.fonts.heading,
            "--font-body": appliedTheme.fonts.body,
            "--radius-small": appliedTheme.radius.small,
            "--radius-medium": appliedTheme.radius.medium,
            "--radius-large": appliedTheme.radius.large,
            "--spacing-xs": appliedTheme.spacing.xs,
            "--spacing-sm": appliedTheme.spacing.sm,
            "--spacing-md": appliedTheme.spacing.md,
            "--spacing-lg": appliedTheme.spacing.lg,
            "--spacing-xl": appliedTheme.spacing.xl,
            fontFamily: appliedTheme.fonts.body,
            background: appliedTheme.colors.background,
            color: appliedTheme.colors.text,
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

// Custom hook to access theme in any component
export function useTheme(): Theme {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}

export default ThemeProvider;
