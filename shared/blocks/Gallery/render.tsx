import React from "react";
import { GalleryBlock as GalleryBlockType } from "../../types/BlockTypes";
import { useTheme } from "../../../frontend/components/theme/ThemeProvider";

interface GalleryBlockProps {
  block: GalleryBlockType;
  theme?: any;
}

export default function GalleryBlock({ block }: GalleryBlockProps) {
  const theme = useTheme();
  // Parse images if it's a string (from editor JSON input)
  let images = block.images;
  if (typeof images === "string") {
    try {
      images = JSON.parse(images);
    } catch (error) {
      console.error("Failed to parse gallery images:", error);
      images = [];
    }
  }

  if (!Array.isArray(images) || images.length === 0) {
    return null;
  }

  const columns = block.columns || 3;
  const gridCols = {
    1: "grid-cols-1",
    2: "grid-cols-1 md:grid-cols-2",
    3: "grid-cols-1 md:grid-cols-2 lg:grid-cols-3",
    4: "grid-cols-1 md:grid-cols-2 lg:grid-cols-4",
    5: "grid-cols-1 md:grid-cols-3 lg:grid-cols-5",
    6: "grid-cols-1 md:grid-cols-3 lg:grid-cols-6",
  };

  return (
    <section 
      className="gallery-block py-16 px-6"
      style={{ padding: `${theme.spacing.xl} ${theme.spacing.lg}` }}
    >
      <div className="max-w-7xl mx-auto">
        <div className={`grid ${gridCols[columns]} gap-6`}>
          {images.map((item, index) => (
            <div 
              key={index} 
              className="gallery-item"
              style={{ borderRadius: theme.radius.medium }}
            >
              <img
                src={typeof item.image === "string" ? item.image : item.image?.url}
                alt={item.alt || item.caption || `Gallery image ${index + 1}`}
                className="w-full h-full object-cover"
                style={{ borderRadius: theme.radius.medium }}
              />
              {item.caption && (
                <p 
                  className="mt-2 text-sm text-center"
                  style={{ 
                    fontFamily: theme.fonts.body,
                    color: theme.colors.text,
                  }}
                >
                  {item.caption}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
