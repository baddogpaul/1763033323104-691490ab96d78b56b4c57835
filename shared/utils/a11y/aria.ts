/**
 * ARIA Utilities for Accessible Components
 * 
 * Common ARIA helpers for blocks and navigation
 */

/**
 * Generate unique ARIA IDs
 */
export function generateAriaId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * ARIA props for navigation items
 */
export function getNavigationAriaProps(item: any, isExpanded?: boolean) {
  const props: any = {
    role: "menuitem",
  };

  if (item.children && item.children.length > 0) {
    props["aria-haspopup"] = "true";
    if (isExpanded !== undefined) {
      props["aria-expanded"] = isExpanded;
    }
  }

  if (item.type === "external") {
    props["aria-label"] = `${item.title} (opens in new window)`;
  }

  return props;
}

/**
 * ARIA props for buttons
 */
export function getButtonAriaProps(options: {
  label?: string;
  disabled?: boolean;
  pressed?: boolean;
  controls?: string;
}) {
  const props: any = {};

  if (options.label) {
    props["aria-label"] = options.label;
  }

  if (options.disabled) {
    props["aria-disabled"] = "true";
  }

  if (options.pressed !== undefined) {
    props["aria-pressed"] = options.pressed;
  }

  if (options.controls) {
    props["aria-controls"] = options.controls;
  }

  return props;
}

/**
 * ARIA props for form inputs
 */
export function getInputAriaProps(options: {
  label: string;
  required?: boolean;
  invalid?: boolean;
  describedBy?: string;
  errorMessage?: string;
}) {
  const props: any = {
    "aria-label": options.label,
  };

  if (options.required) {
    props["aria-required"] = "true";
  }

  if (options.invalid) {
    props["aria-invalid"] = "true";
  }

  if (options.describedBy) {
    props["aria-describedby"] = options.describedBy;
  }

  return props;
}

/**
 * ARIA props for live regions
 */
export function getLiveRegionProps(
  politeness: "polite" | "assertive" = "polite",
  atomic: boolean = true
) {
  return {
    "aria-live": politeness,
    "aria-atomic": atomic,
  };
}

/**
 * ARIA props for landmarks
 */
export function getLandmarkProps(role: string, label?: string) {
  const props: any = { role };
  if (label) {
    props["aria-label"] = label;
  }
  return props;
}

/**
 * ARIA props for modals/dialogs
 */
export function getDialogAriaProps(options: {
  labelledBy?: string;
  describedBy?: string;
  modal?: boolean;
}) {
  const props: any = {
    role: "dialog",
  };

  if (options.labelledBy) {
    props["aria-labelledby"] = options.labelledBy;
  }

  if (options.describedBy) {
    props["aria-describedby"] = options.describedBy;
  }

  if (options.modal) {
    props["aria-modal"] = "true";
  }

  return props;
}
