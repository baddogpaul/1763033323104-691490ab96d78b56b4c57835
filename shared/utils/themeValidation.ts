import { Theme } from "../types/Theme";

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

const HEX_COLOR_REGEX = /^#[0-9A-Fa-f]{6}$/;
const CSS_LENGTH_REGEX = /^-?\d+(\.\d+)?(px|rem|em|%)$/;

export function validateTheme(theme: Theme): ValidationResult {
  const errors: string[] = [];

  // Validate name
  if (!theme.name || theme.name.trim() === "") {
    errors.push("Theme name is required");
  }

  // Validate colors
  if (!theme.colors) {
    errors.push("Colors object is required");
  } else {
    if (!HEX_COLOR_REGEX.test(theme.colors.primary)) {
      errors.push("Primary color must be a valid hex code (e.g., #3b82f6)");
    }
    if (!HEX_COLOR_REGEX.test(theme.colors.secondary)) {
      errors.push("Secondary color must be a valid hex code (e.g., #8b5cf6)");
    }
    if (!HEX_COLOR_REGEX.test(theme.colors.background)) {
      errors.push("Background color must be a valid hex code (e.g., #ffffff)");
    }
    if (!HEX_COLOR_REGEX.test(theme.colors.surface)) {
      errors.push("Surface color must be a valid hex code (e.g., #f9fafb)");
    }
    if (!HEX_COLOR_REGEX.test(theme.colors.text)) {
      errors.push("Text color must be a valid hex code (e.g., #1f2937)");
    }
  }

  // Validate fonts
  if (!theme.fonts) {
    errors.push("Fonts object is required");
  } else {
    if (!theme.fonts.heading || theme.fonts.heading.trim() === "") {
      errors.push("Heading font is required");
    }
    if (!theme.fonts.body || theme.fonts.body.trim() === "") {
      errors.push("Body font is required");
    }
  }

  // Validate radius
  if (!theme.radius) {
    errors.push("Radius object is required");
  } else {
    if (!CSS_LENGTH_REGEX.test(theme.radius.small)) {
      errors.push("Small radius must be a valid CSS length (e.g., 0.25rem)");
    }
    if (!CSS_LENGTH_REGEX.test(theme.radius.medium)) {
      errors.push("Medium radius must be a valid CSS length (e.g., 0.5rem)");
    }
    if (!CSS_LENGTH_REGEX.test(theme.radius.large)) {
      errors.push("Large radius must be a valid CSS length (e.g., 1rem)");
    }
  }

  // Validate spacing
  if (!theme.spacing) {
    errors.push("Spacing object is required");
  } else {
    if (!CSS_LENGTH_REGEX.test(theme.spacing.xs)) {
      errors.push("Extra small spacing must be a valid CSS length (e.g., 0.5rem)");
    }
    if (!CSS_LENGTH_REGEX.test(theme.spacing.sm)) {
      errors.push("Small spacing must be a valid CSS length (e.g., 1rem)");
    }
    if (!CSS_LENGTH_REGEX.test(theme.spacing.md)) {
      errors.push("Medium spacing must be a valid CSS length (e.g., 1.5rem)");
    }
    if (!CSS_LENGTH_REGEX.test(theme.spacing.lg)) {
      errors.push("Large spacing must be a valid CSS length (e.g., 2rem)");
    }
    if (!CSS_LENGTH_REGEX.test(theme.spacing.xl)) {
      errors.push("Extra large spacing must be a valid CSS length (e.g., 3rem)");
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

export function getContrastRatio(foreground: string, background: string): number {
  const getLuminance = (color: string): number => {
    const hex = color.replace("#", "");
    const r = parseInt(hex.substr(0, 2), 16) / 255;
    const g = parseInt(hex.substr(2, 2), 16) / 255;
    const b = parseInt(hex.substr(4, 2), 16) / 255;

    const [rs, gs, bs] = [r, g, b].map((c) => {
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
  };

  const l1 = getLuminance(foreground);
  const l2 = getLuminance(background);

  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
}

export function validateAccessibility(theme: Theme): ValidationResult {
  const errors: string[] = [];

  if (!theme.colors) {
    return { valid: false, errors: ["Colors object is required"] };
  }

  const textBackgroundRatio = getContrastRatio(
    theme.colors.text,
    theme.colors.background
  );

  if (textBackgroundRatio < 4.5) {
    errors.push(
      `Text color has insufficient contrast with background (${textBackgroundRatio.toFixed(2)}:1, minimum 4.5:1 required)`
    );
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}
