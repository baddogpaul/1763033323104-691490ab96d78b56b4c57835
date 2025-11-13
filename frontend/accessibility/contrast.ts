/**
 * Frontend Contrast Checking Module
 * 
 * Re-export of shared contrast utilities for frontend use
 */

export {
  hexToRgb,
  getLuminance,
  getContrastRatio,
  meetsWCAG_AA,
  meetsWCAG_AAA,
  autoFixContrast,
  checkThemeContrast,
} from "../../shared/utils/a11y/contrast";
