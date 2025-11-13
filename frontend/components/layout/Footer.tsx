import React from "react";

interface NavigationItem {
  title: string;
  type: "page" | "external" | "file" | "anchor";
  page?: { slug: string; title: string };
  url?: string;
  file?: { url: string };
  children?: NavigationItem[];
  openInNewTab?: boolean;
}

interface FooterProps {
  navigation: NavigationItem[];
  schoolName: string;
  theme: any;
}

export default function Footer({ navigation, schoolName, theme }: FooterProps) {
  const getNavigationUrl = (item: NavigationItem): string => {
    if (item.type === "page" && item.page) {
      return `/${item.page.slug}`;
    }
    if (item.type === "external" || item.type === "anchor") {
      return item.url || "#";
    }
    if (item.type === "file" && item.file) {
      return typeof item.file === "string" ? item.file : item.file.url;
    }
    return "#";
  };

  const parentItems = navigation.filter((item) => !item.children || item.children.length === 0);
  const columnsWithChildren = navigation.filter((item) => item.children && item.children.length > 0);

  return (
    <footer
      className="border-t py-12"
      style={{
        backgroundColor: theme.colors.surface,
        borderColor: theme.colors.background,
      }}
    >
      <div className="max-w-7xl mx-auto px-6">
        {columnsWithChildren.length > 0 ? (
          <div className={`grid grid-cols-1 md:grid-cols-${Math.min(columnsWithChildren.length, 4)} gap-8 mb-8`}>
            {columnsWithChildren.map((column, index) => (
              <div key={index}>
                <h3
                  className="font-bold mb-4"
                  style={{
                    fontFamily: theme.fonts.heading,
                    color: theme.colors.text,
                  }}
                >
                  {column.title}
                </h3>
                <ul className="space-y-2">
                  {column.children?.map((child, childIndex) => (
                    <li key={childIndex}>
                      <a
                        href={getNavigationUrl(child)}
                        target={child.openInNewTab ? "_blank" : undefined}
                        rel={child.openInNewTab ? "noopener noreferrer" : undefined}
                        className="hover:opacity-70 transition-opacity"
                        style={{
                          fontFamily: theme.fonts.body,
                          color: theme.colors.text,
                        }}
                      >
                        {child.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-wrap gap-6 mb-8">
            {parentItems.map((item, index) => (
              <a
                key={index}
                href={getNavigationUrl(item)}
                target={item.openInNewTab ? "_blank" : undefined}
                rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                className="hover:opacity-70 transition-opacity"
                style={{
                  fontFamily: theme.fonts.body,
                  color: theme.colors.text,
                }}
              >
                {item.title}
              </a>
            ))}
          </div>
        )}

        <div
          className="pt-8 border-t text-center text-sm"
          style={{
            borderColor: theme.colors.background,
            fontFamily: theme.fonts.body,
            color: theme.colors.text,
          }}
        >
          <p>
            © {new Date().getFullYear()} {schoolName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
