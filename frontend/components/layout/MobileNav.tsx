"use client";

import React from "react";
import { X, ChevronDown } from "lucide-react";
import { useState } from "react";

interface NavigationItem {
  title: string;
  type: "page" | "external" | "file" | "anchor";
  page?: { slug: string; title: string };
  url?: string;
  file?: { url: string };
  children?: NavigationItem[];
  openInNewTab?: boolean;
}

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
  navigation: NavigationItem[];
  theme: any;
}

export default function MobileNav({ isOpen, onClose, navigation, theme }: MobileNavProps) {
  const [openSubmenu, setOpenSubmenu] = useState<number | null>(null);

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

  if (!isOpen) return null;

  return (
    <>
      <div
        className="fixed inset-0 bg-black/50 z-40 md:hidden"
        onClick={onClose}
      ></div>
      <div
        className="fixed right-0 top-0 bottom-0 w-4/5 max-w-sm z-50 md:hidden"
        style={{ backgroundColor: theme.colors.background }}
      >
        <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: theme.colors.surface }}>
          <h2
            className="text-lg font-bold"
            style={{
              fontFamily: theme.fonts.heading,
              color: theme.colors.text,
            }}
          >
            Menu
          </h2>
          <button onClick={onClose} style={{ color: theme.colors.text }}>
            <X className="w-6 h-6" />
          </button>
        </div>

        <nav className="p-6">
          <div className="space-y-4">
            {navigation.map((item, index) => (
              <div key={index}>
                {item.children && item.children.length > 0 ? (
                  <>
                    <button
                      onClick={() => setOpenSubmenu(openSubmenu === index ? null : index)}
                      className="flex items-center justify-between w-full font-medium"
                      style={{
                        fontFamily: theme.fonts.body,
                        color: theme.colors.text,
                      }}
                    >
                      {item.title}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          openSubmenu === index ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {openSubmenu === index && (
                      <div className="mt-2 ml-4 space-y-2">
                        {item.children.map((child, childIndex) => (
                          <a
                            key={childIndex}
                            href={getNavigationUrl(child)}
                            target={child.openInNewTab ? "_blank" : undefined}
                            rel={child.openInNewTab ? "noopener noreferrer" : undefined}
                            className="block py-2"
                            style={{
                              fontFamily: theme.fonts.body,
                              color: theme.colors.text,
                            }}
                            onClick={onClose}
                          >
                            {child.title}
                          </a>
                        ))}
                      </div>
                    )}
                  </>
                ) : (
                  <a
                    href={getNavigationUrl(item)}
                    target={item.openInNewTab ? "_blank" : undefined}
                    rel={item.openInNewTab ? "noopener noreferrer" : undefined}
                    className="block font-medium"
                    style={{
                      fontFamily: theme.fonts.body,
                      color: theme.colors.text,
                    }}
                    onClick={onClose}
                  >
                    {item.title}
                  </a>
                )}
              </div>
            ))}
          </div>
        </nav>
      </div>
    </>
  );
}
