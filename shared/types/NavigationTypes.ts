export interface NavigationItem {
  id: string;
  title: string;
  type: "page" | "external" | "file" | "anchor";
  page?: string | { id: string; slug: string; title: string };
  url?: string;
  file?: string | { url: string; filename: string };
  children?: NavigationItem[];
  openInNewTab?: boolean;
  school: string | { id: string; name: string };
  location: "header" | "footer";
  createdAt?: string;
  updatedAt?: string;
}

export interface Navigation {
  id: string;
  name: string;
  items: NavigationItem[];
  school: string | { id: string; name: string };
  location: "header" | "footer";
  createdAt: string;
  updatedAt: string;
}

export interface NavigationResponse {
  items: NavigationItem[];
  location: "header" | "footer";
  schoolId: string;
}
