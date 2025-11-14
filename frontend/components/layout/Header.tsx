"use client";

import React, { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import MobileNav from "./MobileNav";

interface NavigationItem {
  title: string;
  type: "page" | "external" | "file" | "anchor";
  page?: { slug: string; title: string };
  url?: string;
  file?: { url: string };
  children?: NavigationItem[];
  openInNewTab?: boolean;
}

interface HeaderProps {
  schoolName: string;
  logo?: string | { url: string };
  navigation: NavigationItem[];
  theme: any;
}

export default function Header({ schoolName, logo, navigation, theme }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);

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

  const logoUrl = typeof logo === "string" ? logo : logo?.url;

  return (
    <>
      <header
        className="sticky top-0 z-50 border-b"
        style={{
          backgroundColor: theme.colors.background,
          borderColor: theme.colors.surface,
        }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              {logoUrl && (
                <img
                  src={logoUrl}
                  alt={schoolName}
                  className="h-10 w-auto"
                />
              )}
              <h1
                className="text-xl font-bold"
                style={{
                  fontFamily: theme.fonts.heading,
                  color: theme.colors.text,
                }}
              >
                {schoolName}
              </h1>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              {navigation.map((item, index) => (
                <div
                  key={index}
                  className="relative"
                  onMouseEnter={() => item.children && setOpenDropdown(index)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <a
                    href={getNavigationUrl(item)}
                    target={item.openInNewTab ? "_blank" : undefined}
                    rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-1 font-medium hover:opacity-70 transition-opacity"
                    style={{
                      fontFamily: theme.fonts.body,
                      color: theme.colors.text,
                    }}
                  >
                    {item.title}
                    {item.children && item.children.length > 0 && (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </a>

                  {item.children && item.children.length > 0 && openDropdown === index && (
                    <div
                      className="absolute top-full left-0 mt-2 min-w-48 shadow-lg rounded-lg overflow-hidden"
                      style={{
                        backgroundColor: theme.colors.background,
                        borderRadius: theme.radius.medium,
                      }}
                    >
                      {item.children.map((child, childIndex) => (
                        <a
                          key={childIndex}
                          href={getNavigationUrl(child)}
                          target={child.openInNewTab ? "_blank" : undefined}
                          rel={child.openInNewTab ? "noopener noreferrer" : undefined}
                          className="block px-4 py-3 hover:bg-opacity-50 transition-colors"
                          style={{
                            fontFamily: theme.fonts.body,
                            color: theme.colors.text,
                            backgroundColor: "transparent",
                          }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = theme.colors.surface;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = "transparent";
                          }}
                        >
                          {child.title}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            <button
              className="md:hidden p-2"
              onClick={() => setMobileMenuOpen(true)}
              style={{ color: theme.colors.text }}
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <MobileNav
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navigation={navigation}
        theme={theme}
      />
    </>
  );
}