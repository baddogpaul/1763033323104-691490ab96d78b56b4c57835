/**
 * Keyboard Navigation Utilities
 * 
 * Utilities for skip links and keyboard focus management
 */

/**
 * Inject skip-to-content link at page start
 */
export function injectSkipLink(): void {
  if (typeof document === "undefined") return;
  const existingSkipLink = document.querySelector(".skip-to-content");
  if (existingSkipLink) return;

  const skipLink = document.createElement("a");
  skipLink.href = "#main-content";
  skipLink.className = "skip-to-content";
  skipLink.textContent = "Skip to main content";
  skipLink.style.cssText = `
    position: absolute;
    top: -40px;
    left: 0;
    background: #000;
    color: #fff;
    padding: 8px;
    text-decoration: none;
    z-index: 100;
  `;

  skipLink.addEventListener("focus", () => {
    skipLink.style.top = "0";
  });

  skipLink.addEventListener("blur", () => {
    skipLink.style.top = "-40px";
  });

  document.body.insertBefore(skipLink, document.body.firstChild);
}

/**
 * Enhance focus visibility
 */
export function enhanceFocusVisible(): void {
  if (typeof document === "undefined") return;

  const style = document.createElement("style");
  style.textContent = `
    *:focus-visible {
      outline: 2px solid #0066cc;
      outline-offset: 2px;
    }

    button:focus-visible,
    a:focus-visible,
    input:focus-visible,
    textarea:focus-visible,
    select:focus-visible {
      outline: 2px solid #0066cc;
      outline-offset: 2px;
    }
  `;
  document.head.appendChild(style);
}

/**
 * Keyboard event handlers for common patterns
 */
export const KeyboardHandlers = {
  /**
   * Handle arrow key navigation in menus
   */
  menuNavigation: (
    event: KeyboardEvent,
    items: HTMLElement[],
    currentIndex: number,
    onIndexChange: (newIndex: number) => void
  ) => {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        onIndexChange((currentIndex + 1) % items.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        onIndexChange(currentIndex === 0 ? items.length - 1 : currentIndex - 1);
        break;
      case "Home":
        event.preventDefault();
        onIndexChange(0);
        break;
      case "End":
        event.preventDefault();
        onIndexChange(items.length - 1);
        break;
      case "Escape":
        event.preventDefault();
        break;
    }
  },

  /**
   * Handle Enter and Space for button-like elements
   */
  activateOnEnterOrSpace: (event: KeyboardEvent, callback: () => void) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      callback();
    }
  },

  /**
   * Close on Escape key
   */
  closeOnEscape: (event: KeyboardEvent, callback: () => void) => {
    if (event.key === "Escape") {
      event.preventDefault();
      callback();
    }
  },
};
