import React from "react";
import { NewsListBlock as NewsListBlockType } from "../../types/BlockTypes";
import { useTheme } from "../../../frontend/components/theme/ThemeProvider";

interface NewsListBlockProps {
  block: NewsListBlockType;
  theme?: any;
}

export default function NewsListBlock({ block }: NewsListBlockProps) {
  const theme = useTheme();
  const { limit, showExcerpt } = block;

  // TODO: Fetch news items from backend based on limit
  const newsItems = [
    { id: 1, title: "Sample News 1", excerpt: "This is a sample news excerpt", date: "2024-01-15" },
    { id: 2, title: "Sample News 2", excerpt: "Another news excerpt here", date: "2024-01-14" },
    { id: 3, title: "Sample News 3", excerpt: "Third news item excerpt", date: "2024-01-13" },
  ].slice(0, limit);

  return (
    <section 
      className="news-list-block py-16 px-6"
      style={{ padding: `${theme.spacing.xl} ${theme.spacing.lg}` }}
    >
      <div className="max-w-7xl mx-auto">
        <h2 
          className="text-3xl font-bold mb-8"
          style={{ 
            fontFamily: theme.fonts.heading,
            color: theme.colors.text,
            marginBottom: theme.spacing.lg,
          }}
        >
          Latest News
        </h2>
        <div className="space-y-6">
          {newsItems.map((item) => (
            <div 
              key={item.id}
              className="news-item"
              style={{
                backgroundColor: theme.colors.surface,
                padding: theme.spacing.md,
                borderRadius: theme.radius.medium,
              }}
            >
              <h3 
                className="text-xl font-bold mb-2"
                style={{ 
                  fontFamily: theme.fonts.heading,
                  color: theme.colors.text,
                  marginBottom: theme.spacing.xs,
                }}
              >
                {item.title}
              </h3>
              <p 
                className="text-sm mb-2"
                style={{ 
                  fontFamily: theme.fonts.body,
                  color: theme.colors.text,
                  opacity: 0.6,
                  marginBottom: theme.spacing.xs,
                }}
              >
                {new Date(item.date).toLocaleDateString()}
              </p>
              {showExcerpt && (
                <p 
                  className="text-base"
                  style={{ 
                    fontFamily: theme.fonts.body,
                    color: theme.colors.text,
                  }}
                >
                  {item.excerpt}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
