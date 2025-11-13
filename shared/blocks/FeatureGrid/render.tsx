import React from "react";
import { FeatureGridBlock as FeatureGridBlockType } from "../../types/BlockTypes";
import { useTheme } from "../../../frontend/components/theme/ThemeProvider";

interface FeatureGridBlockProps {
  block: FeatureGridBlockType;
  theme?: any;
}

export default function FeatureGridBlock({ block }: FeatureGridBlockProps) {
  const theme = useTheme();
  // Parse items if it's a string (from editor JSON input)
  let items = block.items;
  if (typeof items === "string") {
    try {
      items = JSON.parse(items);
    } catch (error) {
      console.error("Failed to parse feature items:", error);
      items = [];
    }
  }

  if (!Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <section 
      className="feature-grid-block py-16 px-6"
      style={{ 
        backgroundColor: theme.colors.surface,
        padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
      }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div 
              key={index} 
              className="feature-item text-center"
              style={{
                backgroundColor: theme.colors.background,
                padding: theme.spacing.lg,
                borderRadius: theme.radius.large,
              }}
            >
              {item.icon && (
                <img
                  src={typeof item.icon === "string" ? item.icon : item.icon?.url}
                  alt={item.title}
                  className="w-16 h-16 mx-auto mb-4"
                />
              )}
              <h3 
                className="feature-title text-xl font-bold mb-3"
                style={{ 
                  fontFamily: theme.fonts.heading,
                  color: theme.colors.text,
                  marginBottom: theme.spacing.sm,
                }}
              >
                {item.title}
              </h3>
              <p 
                className="feature-description text-gray-600"
                style={{ 
                  fontFamily: theme.fonts.body,
                  color: theme.colors.text,
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
