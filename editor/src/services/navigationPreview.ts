import { Theme } from "../../../shared/types/Theme";

const API_URL = "http://localhost:3000";

interface NavigationItem {
  title: string;
  type: "page" | "external" | "file" | "anchor";
  page?: { slug: string };
  url?: string;
  file?: { url: string };
  children?: NavigationItem[];
}

export async function fetchNavigationForPreview(
  schoolId: string,
  location: "header" | "footer"
) {
  try {
    const response = await fetch(
      `${API_URL}/api/navigation?schoolId=${schoolId}&location=${location}`
    );
    if (!response.ok) {
      return { items: [] };
    }
    return await response.json();
  } catch (error) {
    console.error("Failed to fetch navigation for preview:", error);
    return { items: [] };
  }
}

export function renderHeaderNavigation(
  navigation: NavigationItem[],
  theme: Theme,
  schoolName: string
): string {
  const navItems = navigation
    .map(
      (item) => `
      <a href="#" style="
        font-family: ${theme.fonts.body};
        color: ${theme.colors.text};
        text-decoration: none;
        padding: 0.5rem 1rem;
        display: inline-block;
      ">
        ${item.title}
      </a>
    `
    )
    .join("");

  return `
    <header style="
      background-color: ${theme.colors.background};
      border-bottom: 1px solid ${theme.colors.surface};
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    ">
      <h1 style="
        font-family: ${theme.fonts.heading};
        color: ${theme.colors.text};
        font-size: 1.25rem;
        margin: 0;
      ">${schoolName}</h1>
      <nav style="display: flex; gap: 1rem;">
        ${navItems}
      </nav>
    </header>
  `;
}

export function renderFooterNavigation(
  navigation: NavigationItem[],
  theme: Theme,
  schoolName: string
): string {
  const navItems = navigation
    .map(
      (item) => `
      <a href="#" style="
        font-family: ${theme.fonts.body};
        color: ${theme.colors.text};
        text-decoration: none;
        margin: 0 1rem;
      ">
        ${item.title}
      </a>
    `
    )
    .join("");

  return `
    <footer style="
      background-color: ${theme.colors.surface};
      border-top: 1px solid ${theme.colors.background};
      padding: 3rem 1.5rem;
      text-align: center;
    ">
      <div style="margin-bottom: 2rem;">
        ${navItems}
      </div>
      <p style="
        font-family: ${theme.fonts.body};
        color: ${theme.colors.text};
        font-size: 0.875rem;
      ">
        © ${new Date().getFullYear()} ${schoolName}. All rights reserved.
      </p>
    </footer>
  `;
}

export async function applyNavigationToEditor(
  editor: any,
  schoolId: string,
  theme: Theme,
  schoolName: string
) {
  const headerNav = await fetchNavigationForPreview(schoolId, "header");
  const footerNav = await fetchNavigationForPreview(schoolId, "footer");

  const iframe = editor.Canvas.getFrameEl();
  if (!iframe || !iframe.contentDocument) {
    return;
  }

  const iframeBody = iframe.contentDocument.body;

  let existingHeader = iframe.contentDocument.querySelector("[data-nav-header]");
  if (!existingHeader) {
    existingHeader = iframe.contentDocument.createElement("div");
    existingHeader.setAttribute("data-nav-header", "true");
    iframeBody.insertBefore(existingHeader, iframeBody.firstChild);
  }

  existingHeader.innerHTML = renderHeaderNavigation(
    headerNav.items || [],
    theme,
    schoolName
  );

  let existingFooter = iframe.contentDocument.querySelector("[data-nav-footer]");
  if (!existingFooter) {
    existingFooter = iframe.contentDocument.createElement("div");
    existingFooter.setAttribute("data-nav-footer", "true");
    iframeBody.appendChild(existingFooter);
  }

  existingFooter.innerHTML = renderFooterNavigation(
    footerNav.items || [],
    theme,
    schoolName
  );
}
