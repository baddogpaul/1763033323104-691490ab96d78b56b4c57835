"use client";

import React, { useState } from "react";
import { X, ChevronDown, ChevronUp } from "lucide-react";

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
  const [expandedItems, setExpandedItems] = useState<number[]>([]);

  const toggleExpanded = (index: number) => {
    setExpandedItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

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
        className="fixed inset-0 bg-black bg-opacity-50 z-50"
        onClick={onClose}
      />
      <div
        className="fixed top-0 right-0 bottom-0 w-80 max-w-full z-50 shadow-2xl overflow-y-auto"
        style={{
          backgroundColor: theme.colors.background,
        }}
      >
        <div className="flex items-center justify-between p-6 border-b" style={{ borderColor: theme.colors.surface }}>
          <h2
            className="text-xl font-bold"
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
          {navigation.map((item, index) => (
            <div key={index} className="mb-4">
              {item.children && item.children.length > 0 ? (
                <>
                  <button
                    onClick={() => toggleExpanded(index)}
                    className="flex items-center justify-between w-full py-3 font-medium"
                    style={{
                      fontFamily: theme.fonts.body,
                      color: theme.colors.text,
                    }}
                  >
                    {item.title}
                    {expandedItems.includes(index) ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </button>
                  {expandedItems.includes(index) && (
                    <div className="ml-4 mt-2 space-y-2">
                      {item.children.map((child, childIndex) => (
                        <a
                          key={childIndex}
                          href={getNavigationUrl(child)}
                          target={child.openInNewTab ? "_blank" : undefined}
                          rel={child.openInNewTab ? "noopener noreferrer" : undefined}
                          onClick={onClose}
                          className="block py-2 hover:opacity-70 transition-opacity"
                          style={{
                            fontFamily: theme.fonts.body,
                            color: theme.colors.text,
                          }}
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
                  onClick={onClose}
                  className="block py-3 font-medium hover:opacity-70 transition-opacity"
                  style={{
                    fontFamily: theme.fonts.body,
                    color: theme.colors.text,
                  }}
                >
                  {item.title}
                </a>
              )}
            </div>
          ))}
        </nav>
      </div>
    </>
  );
}
