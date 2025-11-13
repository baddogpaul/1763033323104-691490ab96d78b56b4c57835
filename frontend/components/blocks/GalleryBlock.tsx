import React from "react";
import { GalleryBlock as GalleryBlockType } from "../../shared/types/BlockTypes";
import { useTheme } from "../theme/ThemeProvider";

interface GalleryBlockProps {
  block: GalleryBlockType;
  theme?: any;
}

export default function GalleryBlock({ block, theme }: GalleryBlockProps) {
  const activeTheme = useTheme();
  const { images, columns = 3 } = block;

  return (
    <section className="gallery-block py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div 
          className="gallery-grid grid gap-4"
          style={{
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
          }}
        >
          {images.map((item, index) => (
            <div key={index} className="gallery-item">
              <img
                src={typeof item.image === "string" ? item.image : item.image?.url}
                alt={item.alt || `Gallery image ${index + 1}`}
                className="gallery-image w-full h-64 object-cover"
                style={{ borderRadius: activeTheme.radius.large }}
              />
              {item.caption && (
                <p 
                  className="mt-2 text-sm text-gray-600"
                  style={{ 
                    marginTop: activeTheme.spacing.sm,
                    fontFamily: activeTheme.fonts.body,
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