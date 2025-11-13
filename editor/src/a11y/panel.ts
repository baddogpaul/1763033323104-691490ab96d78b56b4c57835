/**
 * Accessibility Panel for GrapesJS Editor
 * 
 * Adds an "Accessibility" panel showing warnings and suggestions
 */

import { A11yIssue, scanAll } from "./scan";
import { highlightIssues, highlightIssue, unhighlightIssue } from "./highlight";

export function initA11yPanel(editor: any): void {
  editor.Panels.addPanel({
    id: "a11y-panel",
    el: ".a11y-panel-container",
    buttons: [
      {
        id: "scan-a11y",
        className: "fa fa-universal-access",
        command: "scan-accessibility",
        attributes: { title: "Scan Accessibility" },
      },
    ],
  });

  editor.Commands.add("scan-accessibility", {
    run(editor: any) {
      const canvas = editor.Canvas.getBody();
      const issues = scanAll(canvas);

      highlightIssues(issues);

      const panelContent = createPanelContent(issues);
      showA11yResults(editor, panelContent, issues);
    },
  });
}

function createPanelContent(issues: A11yIssue[]): string {
  if (issues.length === 0) {
    return `
      <div style="padding: 20px; text-align: center; color: #10b981;">
        <div style="font-size: 48px; margin-bottom: 10px;">✓</div>
        <h3 style="margin: 0 0 8px 0;">No Accessibility Issues</h3>
        <p style="margin: 0; font-size: 14px; color: #6b7280;">
          All accessibility checks passed!
        </p>
      </div>
    `;
  }

  const errors = issues.filter((i) => i.severity === "error");
  const warnings = issues.filter((i) => i.severity === "warning");

  let html = `
    <div style="padding: 16px; background: #f9fafb; border-bottom: 1px solid #e5e7eb;">
      <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600;">
        Accessibility Report
      </h3>
      <div style="display: flex; gap: 16px; font-size: 14px;">
        ${
          errors.length > 0
            ? `<div style="color: #ef4444;">
          <strong>${errors.length}</strong> Error${errors.length !== 1 ? "s" : ""}
        </div>`
            : ""
        }
        ${
          warnings.length > 0
            ? `<div style="color: #f59e0b;">
          <strong>${warnings.length}</strong> Warning${warnings.length !== 1 ? "s" : ""}
        </div>`
            : ""
        }
      </div>
    </div>
    <div style="padding: 16px; max-height: 400px; overflow-y: auto;">
  `;

  issues.forEach((issue, index) => {
    html += `
      <div 
        class="a11y-issue-item" 
        data-issue-index="${index}"
        style="
          padding: 12px;
          margin-bottom: 12px;
          background: white;
          border-left: 3px solid ${issue.severity === "error" ? "#ef4444" : "#f59e0b"};
          border-radius: 4px;
          cursor: pointer;
        "
      >
        <div style="display: flex; align-items: start; gap: 8px;">
          <div style="
            flex-shrink: 0;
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
          ">
            ${issue.severity === "error" ? "!" : "⚠"}
          </div>
          <div style="flex: 1;">
            <div style="font-weight: 600; margin-bottom: 4px; font-size: 14px;">
              ${issue.message}
            </div>
            ${
              issue.suggestion
                ? `<div style="font-size: 13px; color: #6b7280; margin-top: 4px;">
              <strong>Suggestion:</strong> ${issue.suggestion}
            </div>`
                : ""
            }
            <div style="font-size: 12px; color: #9ca3af; margin-top: 4px;">
              Type: ${issue.type}
            </div>
          </div>
        </div>
      </div>
    `;
  });

  html += `</div>`;

  return html;
}

function showA11yResults(editor: any, content: string, issues: A11yIssue[]): void {
  const modal = editor.Modal;
  modal.setTitle("Accessibility Scan Results");
  modal.setContent(content);
  modal.open();

  setTimeout(() => {
    document.querySelectorAll(".a11y-issue-item").forEach((item) => {
      item.addEventListener("mouseenter", (e) => {
        const index = parseInt((e.currentTarget as HTMLElement).getAttribute("data-issue-index") || "0");
        highlightIssue(index);
      });

      item.addEventListener("mouseleave", (e) => {
        const index = parseInt((e.currentTarget as HTMLElement).getAttribute("data-issue-index") || "0");
        unhighlightIssue(index);
      });

      item.addEventListener("click", (e) => {
        const index = parseInt((e.currentTarget as HTMLElement).getAttribute("data-issue-index") || "0");
        const issue = issues[index];
        if (issue && issue.element) {
          issue.element.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      });
    });
  }, 100);
}
