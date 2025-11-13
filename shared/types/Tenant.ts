export interface School {
  id: string;
  name: string;
  slug: string;
  domain: string;
  theme: string | Theme;
  logo?: string;
  admins: string[] | User[];
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: "admin" | "school_admin" | "editor";
  school: string | School;
  createdAt: string;
  updatedAt: string;
}

export interface Theme {
  id: string;
  name: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    text: string;
  };
  fonts: {
    heading: string;
    body: string;
  };
  school?: string | School;
}
