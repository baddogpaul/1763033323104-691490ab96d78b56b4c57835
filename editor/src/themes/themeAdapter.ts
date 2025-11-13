export function applyTheme(editor: any, theme: any) {
  if (!theme) return;

  const cssVars = `
    :root {
      --color-primary: ${theme.colors?.primary || "#3b82f6"};
      --color-secondary: ${theme.colors?.secondary || "#8b5cf6"};
      --color-accent: ${theme.colors?.accent || "#10b981"};
      --color-background: ${theme.colors?.background || "#ffffff"};
      --color-text: ${theme.colors?.text || "#1f2937"};
    }
  `;

  editor.setStyle(cssVars);
}
