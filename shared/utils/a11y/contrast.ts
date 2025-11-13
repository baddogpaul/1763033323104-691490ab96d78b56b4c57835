/**
 * Accessibility Contrast Utilities
 * 
 * Provides WCAG AA and AAA contrast checking and auto-correction
 */

/**
 * Convert hex color to RGB values
 */
export function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * Calculate relative luminance according to WCAG formula
 */
export function getLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const val = c / 255;
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Calculate contrast ratio between two colors
 * Returns a number between 1 and 21
 */
export function getContrastRatio(color1: string, color2: string): number {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);

  if (!rgb1 || !rgb2) return 1;

  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);

  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);

  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if contrast meets WCAG AA requirements
 * Normal text: 4.5:1
 * Large text: 3:1
 */
export function meetsWCAG_AA(
  foreground: string,
  background: string,
  isLargeText: boolean = false
): boolean {
  const ratio = getContrastRatio(foreground, background);
  const threshold = isLargeText ? 3 : 4.5;
  return ratio >= threshold;
}

/**
 * Check if contrast meets WCAG AAA requirements
 * Normal text: 7:1
 * Large text: 4.5:1
 */
export function meetsWCAG_AAA(
  foreground: string,
  background: string,
  isLargeText: boolean = false
): boolean {
  const ratio = getContrastRatio(foreground, background);
  const threshold = isLargeText ? 4.5 : 7;
  return ratio >= threshold;
}

/**
 * Auto-fix low contrast by adjusting text color
 * Returns adjusted color or original if already compliant
 */
export function autoFixContrast(
  textColor: string,
  backgroundColor: string,
  targetLevel: "AA" | "AAA" = "AA",
  isLargeText: boolean = false
): string {
  const currentRatio = getContrastRatio(textColor, backgroundColor);
  const threshold = targetLevel === "AAA" ? (isLargeText ? 4.5 : 7) : isLargeText ? 3 : 4.5;

  if (currentRatio >= threshold) {
    return textColor;
  }

  const bgRgb = hexToRgb(backgroundColor);
  if (!bgRgb) return textColor;

  const bgLum = getLuminance(bgRgb.r, bgRgb.g, bgRgb.b);
  return bgLum > 0.5 ? "#000000" : "#FFFFFF";
}

/**
 * Check all theme colors for contrast issues
 */
export function checkThemeContrast(theme: any): {
  valid: boolean;
  issues: string[];
} {
  const issues: string[] = [];

  const textOnBackground = getContrastRatio(theme.colors.text, theme.colors.background);
  if (textOnBackground < 4.5) {
    issues.push(
      `Text on background contrast is ${textOnBackground.toFixed(2)}:1 (needs 4.5:1 minimum)`
    );
  }

  const textOnSurface = getContrastRatio(theme.colors.text, theme.colors.surface);
  if (textOnSurface < 4.5) {
    issues.push(
      `Text on surface contrast is ${textOnSurface.toFixed(2)}:1 (needs 4.5:1 minimum)`
    );
  }

  const primaryOnBackground = getContrastRatio(theme.colors.primary, theme.colors.background);
  if (primaryOnBackground < 3) {
    issues.push(
      `Primary on background contrast is ${primaryOnBackground.toFixed(2)}:1 (needs 3:1 minimum for large text)`
    );
  }

  return {
    valid: issues.length === 0,
    issues,
  };
}
