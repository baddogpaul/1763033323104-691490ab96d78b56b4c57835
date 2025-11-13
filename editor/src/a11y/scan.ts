/**
 * Accessibility Scanner for Editor
 * 
 * Detects accessibility issues in the GrapesJS canvas:
 * - Missing alt text on images
 * - Heading hierarchy violations
 * - Low contrast issues
 * - Empty links and missing labels
 */

export interface A11yIssue {
  type: "alt-text" | "heading" | "contrast" | "link" | "label";
  severity: "error" | "warning";
  message: string;
  element: HTMLElement;
  suggestion?: string;
}

/**
 * Scan for missing alt text on images
 */
export function scanAltText(container: HTMLElement): A11yIssue[] {
  const issues: A11yIssue[] = [];
  const images = container.querySelectorAll("img");

  images.forEach((img) => {
    const alt = img.getAttribute("alt");
    const role = img.getAttribute("role");

    if (!alt && role !== "presentation" && role !== "none") {
      issues.push({
        type: "alt-text",
        severity: "error",
        message: "Image missing alt text",
        element: img,
        suggestion: "Add descriptive alt text or mark as decorative with role='presentation'",
      });
    }

    if (alt === "") {
      const parent = img.closest("[role]");
      if (!parent || (parent.getAttribute("role") !== "presentation" && parent.getAttribute("role") !== "none")) {
        issues.push({
          type: "alt-text",
          severity: "warning",
          message: "Image has empty alt text but is not marked decorative",
          element: img,
          suggestion: "If decorative, add role='presentation' to image or parent",
        });
      }
    }
  });

  return issues;
}

/**
 * Scan for heading hierarchy violations
 */
export function scanHeadingHierarchy(container: HTMLElement): A11yIssue[] {
  const issues: A11yIssue[] = [];
  const headings = container.querySelectorAll("h1, h2, h3, h4, h5, h6");
  const headingLevels: number[] = [];

  const h1Count = container.querySelectorAll("h1").length;
  if (h1Count === 0) {
    issues.push({
      type: "heading",
      severity: "error",
      message: "Page missing H1 heading",
      element: container,
      suggestion: "Add exactly one H1 heading to the page",
    });
  } else if (h1Count > 1) {
    container.querySelectorAll("h1").forEach((h1, index) => {
      if (index > 0) {
        issues.push({
          type: "heading",
          severity: "error",
          message: "Multiple H1 headings found (only one allowed per page)",
          element: h1 as HTMLElement,
          suggestion: "Use H2-H6 for subheadings",
        });
      }
    });
  }

  headings.forEach((heading) => {
    const level = parseInt(heading.tagName.substring(1));
    headingLevels.push(level);

    if (headingLevels.length > 1) {
      const prevLevel = headingLevels[headingLevels.length - 2];
      if (level > prevLevel + 1) {
        issues.push({
          type: "heading",
          severity: "warning",
          message: `Heading hierarchy skip: H${prevLevel} → H${level}`,
          element: heading as HTMLElement,
          suggestion: `Use H${prevLevel + 1} instead of H${level} to maintain hierarchy`,
        });
      }
    }
  });

  return issues;
}

/**
 * Scan for low contrast text
 */
export function scanContrast(container: HTMLElement): A11yIssue[] {
  const issues: A11yIssue[] = [];
  const textElements = container.querySelectorAll("p, span, a, button, h1, h2, h3, h4, h5, h6, li, td, th");

  textElements.forEach((element) => {
    const htmlElement = element as HTMLElement;
    const styles = window.getComputedStyle(htmlElement);
    const color = styles.color;
    const backgroundColor = styles.backgroundColor;

    if (!color || !backgroundColor || backgroundColor === "rgba(0, 0, 0, 0)") {
      return;
    }

    const ratio = calculateContrastRatio(color, backgroundColor);
    const fontSize = parseFloat(styles.fontSize);
    const fontWeight = parseInt(styles.fontWeight) || 400;
    const isLargeText = fontSize >= 18 || (fontSize >= 14 && fontWeight >= 700);

    const threshold = isLargeText ? 3 : 4.5;

    if (ratio < threshold) {
      issues.push({
        type: "contrast",
        severity: "error",
        message: `Low contrast ratio: ${ratio.toFixed(2)}:1 (needs ${threshold}:1)`,
        element: htmlElement,
        suggestion: `Increase contrast between text (${color}) and background (${backgroundColor})`,
      });
    }
  });

  return issues;
}

/**
 * Calculate contrast ratio (simplified for editor)
 */
function calculateContrastRatio(color1: string, color2: string): number {
  const rgb1 = parseRgb(color1);
  const rgb2 = parseRgb(color2);

  if (!rgb1 || !rgb2) return 21;

  const l1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const l2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);

  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
}

function parseRgb(color: string): { r: number; g: number; b: number } | null {
  const match = color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
  if (match) {
    return {
      r: parseInt(match[1]),
      g: parseInt(match[2]),
      b: parseInt(match[3]),
    };
  }
  return null;
}

function getLuminance(r: number, g: number, b: number): number {
  const [rs, gs, bs] = [r, g, b].map((c) => {
    const val = c / 255;
    return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
}

/**
 * Scan for empty links and missing labels
 */
export function scanLinksAndLabels(container: HTMLElement): A11yIssue[] {
  const issues: A11yIssue[] = [];

  const links = container.querySelectorAll("a");
  links.forEach((link) => {
    const text = link.textContent?.trim();
    const ariaLabel = link.getAttribute("aria-label");
    const title = link.getAttribute("title");

    if (!text && !ariaLabel && !title) {
      issues.push({
        type: "link",
        severity: "error",
        message: "Link has no accessible text",
        element: link,
        suggestion: "Add text content, aria-label, or title attribute",
      });
    }

    if (!link.getAttribute("href") || link.getAttribute("href") === "#") {
      issues.push({
        type: "link",
        severity: "warning",
        message: "Link has no valid destination",
        element: link,
        suggestion: "Add a valid href attribute or use a button instead",
      });
    }
  });

  const inputs = container.querySelectorAll("input, textarea, select");
  inputs.forEach((input) => {
    const id = input.getAttribute("id");
    const ariaLabel = input.getAttribute("aria-label");
    const ariaLabelledBy = input.getAttribute("aria-labelledby");
    const label = id ? container.querySelector(`label[for="${id}"]`) : null;

    if (!label && !ariaLabel && !ariaLabelledBy) {
      issues.push({
        type: "label",
        severity: "error",
        message: "Form field missing label",
        element: input as HTMLElement,
        suggestion: "Add a <label> element, aria-label, or aria-labelledby attribute",
      });
    }
  });

  return issues;
}

/**
 * Comprehensive accessibility scan
 */
export function scanAll(container: HTMLElement): A11yIssue[] {
  return [
    ...scanAltText(container),
    ...scanHeadingHierarchy(container),
    ...scanContrast(container),
    ...scanLinksAndLabels(container),
  ];
}
