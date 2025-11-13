/**
 * Accessibility Issue Highlighter for Editor Canvas
 * 
 * Visually highlights accessibility violations in GrapesJS
 */

import { A11yIssue } from "./scan";

/**
 * Highlight accessibility issues on canvas
 */
export function highlightIssues(issues: A11yIssue[]): void {
  clearHighlights();

  issues.forEach((issue, index) => {
    const overlay = document.createElement("div");
    overlay.className = `a11y-issue-highlight a11y-${issue.severity}`;
    overlay.setAttribute("data-issue-index", index.toString());
    overlay.setAttribute("title", issue.message);

    const rect = issue.element.getBoundingClientRect();
    overlay.style.cssText = `
      position: absolute;
      top: ${rect.top + window.scrollY}px;
      left: ${rect.left + window.scrollX}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
      pointer-events: none;
      z-index: 9999;
      border: 2px dashed ${issue.severity === "error" ? "#ef4444" : "#f59e0b"};
      background: ${issue.severity === "error" ? "rgba(239, 68, 68, 0.1)" : "rgba(245, 158, 11, 0.1)"};
    `;

    const badge = document.createElement("div");
    badge.className = "a11y-issue-badge";
    badge.textContent = issue.severity === "error" ? "!" : "⚠";
    badge.style.cssText = `
      position: absolute;
      top: -10px;
      right: -10px;
      width: 20px;
      height: 20px;
      border-radius: 50%;
      background: ${issue.severity === "error" ? "#ef4444" : "#f59e0b"};
      color: white;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      font-weight: bold;
    `;

    overlay.appendChild(badge);
    document.body.appendChild(overlay);
  });
}

/**
 * Clear all issue highlights
 */
export function clearHighlights(): void {
  document.querySelectorAll(".a11y-issue-highlight").forEach((el) => el.remove());
}

/**
 * Highlight specific issue on hover
 */
export function highlightIssue(issueIndex: number): void {
  const highlight = document.querySelector(`[data-issue-index="${issueIndex}"]`);
  if (highlight) {
    (highlight as HTMLElement).style.opacity = "1";
    (highlight as HTMLElement).style.zIndex = "10000";
  }
}

/**
 * Remove highlight from specific issue
 */
export function unhighlightIssue(issueIndex: number): void {
  const highlight = document.querySelector(`[data-issue-index="${issueIndex}"]`);
  if (highlight) {
    (highlight as HTMLElement).style.opacity = "0.5";
    (highlight as HTMLElement).style.zIndex = "9999";
  }
}
