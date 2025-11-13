import { Theme } from "../../../shared/types/Theme";

/**
 * Apply Theme Preview in GrapesJS Editor
 * 
 * This service applies the active theme to the GrapesJS iframe canvas
 * so that blocks appear with the correct styling during editing.
 * 
 * @param editor - GrapesJS editor instance
 * @param theme - Active theme object
 */
export function applyThemeToEditor(editor: any, theme: Theme) {
  if (!editor || !theme) {
    console.warn("Editor or theme not provided to applyThemeToEditor");
    return;
  }

  const iframe = editor.Canvas.getFrameEl();
  if (!iframe || !iframe.contentDocument) {
    console.warn("Canvas iframe not accessible");
    return;
  }

  const iframeBody = iframe.contentDocument.body;
  const iframeHead = iframe.contentDocument.head;

  // Apply theme styles to iframe body
  iframeBody.style.background = theme.colors.background;
  iframeBody.style.color = theme.colors.text;
  iframeBody.style.fontFamily = theme.fonts.body;

  // Create style element with CSS custom properties
  let themeStyleElement = iframe.contentDocument.getElementById("gjs-theme-vars");
  if (!themeStyleElement) {
    themeStyleElement = iframe.contentDocument.createElement("style");
    themeStyleElement.id = "gjs-theme-vars";
    iframeHead.appendChild(themeStyleElement);
  }

  // Inject CSS custom properties matching frontend ThemeProvider
  themeStyleElement.textContent = `
    :root {
      --color-primary: ${theme.colors.primary};
      --color-secondary: ${theme.colors.secondary};
      --color-background: ${theme.colors.background};
      --color-surface: ${theme.colors.surface};
      --color-text: ${theme.colors.text};
      --font-heading: ${theme.fonts.heading};
      --font-body: ${theme.fonts.body};
      --radius-small: ${theme.radius.small};
      --radius-medium: ${theme.radius.medium};
      --radius-large: ${theme.radius.large};
      --spacing-xs: ${theme.spacing.xs};
      --spacing-sm: ${theme.spacing.sm};
      --spacing-md: ${theme.spacing.md};
      --spacing-lg: ${theme.spacing.lg};
      --spacing-xl: ${theme.spacing.xl};
    }

    body {
      background: ${theme.colors.background};
      color: ${theme.colors.text};
      font-family: ${theme.fonts.body};
    }
  `;
}

/**
 * Setup Theme Preview Listener
 * 
 * Listens to editor changes and ensures theme remains applied
 * 
 * @param editor - GrapesJS editor instance
 * @param theme - Active theme object
 */
export function setupThemePreviewListener(editor: any, theme: Theme) {
  // Apply theme on initial load
  editor.on("load", () => {
    applyThemeToEditor(editor, theme);
  });

  // Reapply theme on canvas changes to ensure consistency
  editor.on("canvas:frame:load", () => {
    applyThemeToEditor(editor, theme);
  });

  // Reapply theme when components are updated
  editor.on("component:update", () => {
    applyThemeToEditor(editor, theme);
  });
}

export default { applyThemeToEditor, setupThemePreviewListener };
