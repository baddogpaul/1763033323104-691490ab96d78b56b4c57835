/**
 * Focus Trap Utility for Modal/Drawer Components
 * 
 * Prevents keyboard focus from leaving a container (e.g., mobile nav drawer)
 */

export class FocusTrap {
  private container: HTMLElement;
  private firstFocusableElement: HTMLElement | null = null;
  private lastFocusableElement: HTMLElement | null = null;
  private previouslyFocusedElement: HTMLElement | null = null;

  constructor(containerSelector: string) {
    const element = document.querySelector(containerSelector);
    if (!element) {
      throw new Error(`Focus trap container not found: ${containerSelector}`);
    }
    this.container = element as HTMLElement;
  }

  /**
   * Get all focusable elements within container
   */
  private getFocusableElements(): HTMLElement[] {
    const focusableSelectors = [
      'a[href]',
      'button:not([disabled])',
      'textarea:not([disabled])',
      'input:not([disabled])',
      'select:not([disabled])',
      '[tabindex]:not([tabindex="-1"])',
    ].join(', ');

    return Array.from(this.container.querySelectorAll(focusableSelectors)) as HTMLElement[];
  }

  /**
   * Handle tab key to trap focus
   */
  private handleTab = (event: KeyboardEvent) => {
    const focusableElements = this.getFocusableElements();
    if (focusableElements.length === 0) return;

    this.firstFocusableElement = focusableElements[0];
    this.lastFocusableElement = focusableElements[focusableElements.length - 1];

    if (event.shiftKey) {
      if (document.activeElement === this.firstFocusableElement) {
        event.preventDefault();
        this.lastFocusableElement?.focus();
      }
    } else {
      if (document.activeElement === this.lastFocusableElement) {
        event.preventDefault();
        this.firstFocusableElement?.focus();
      }
    }
  };

  /**
   * Handle escape key to exit trap
   */
  private handleEscape = (event: KeyboardEvent, onEscape?: () => void) => {
    if (event.key === "Escape" && onEscape) {
      onEscape();
    }
  };

  /**
   * Activate the focus trap
   */
  activate(onEscape?: () => void): void {
    this.previouslyFocusedElement = document.activeElement as HTMLElement;

    const focusableElements = this.getFocusableElements();
    if (focusableElements.length > 0) {
      focusableElements[0].focus();
    }

    const tabHandler = (event: KeyboardEvent) => {
      if (event.key === "Tab") {
        this.handleTab(event);
      }
      if (onEscape) {
        this.handleEscape(event, onEscape);
      }
    };

    this.container.addEventListener("keydown", tabHandler as EventListener);
    (this.container as any)._focusTrapHandler = tabHandler;
  }

  /**
   * Deactivate the focus trap and restore focus
   */
  deactivate(): void {
    const handler = (this.container as any)._focusTrapHandler;
    if (handler) {
      this.container.removeEventListener("keydown", handler);
      delete (this.container as any)._focusTrapHandler;
    }

    if (this.previouslyFocusedElement) {
      this.previouslyFocusedElement.focus();
    }
  }
}

/**
 * Hook-style wrapper for React components
 */
export function useFocusTrap(
  isActive: boolean,
  containerRef: React.RefObject<HTMLElement>,
  onEscape?: () => void
): void {
  if (typeof window === "undefined") return;

  React.useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const trap = new FocusTrap(`#${containerRef.current.id}`);
    trap.activate(onEscape);

    return () => {
      trap.deactivate();
    };
  }, [isActive, containerRef, onEscape]);
}
