import React from "react";

interface GalleryImage {
  image: string | { url: string };
  alt?: string;
  caption?: string;
}

interface GalleryBlockProps {
  block: {
    blockType: string;
    images: GalleryImage[];
    columns?: number;
  };
  theme?: any;
}

export default function GalleryBlock({ block, theme }: GalleryBlockProps) {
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
          {images.map((item, index) => {
            const imageUrl = typeof item.image === "string" 
              ? item.image 
              : item.image?.url;

            return (
              <div key={index} className="gallery-item">
                <img
                  src={imageUrl}
                  alt={item.alt || `Gallery image ${index + 1}`}
                  className="gallery-image w-full h-64 object-cover rounded-lg"
                />
                {item.caption && (
                  <p className="mt-2 text-sm text-gray-600">{item.caption}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
