import React from "react";

interface SplitBlockProps {
  block: {
    blockType: string;
    heading?: string;
    headline?: string;
    content?: string;
    body?: string;
    image?: string | { url: string };
    imagePosition?: "left" | "right";
  };
  theme?: any;
}

export default function SplitBlock({ block, theme }: SplitBlockProps) {
  const heading = block.heading || block.headline || "";
  const content = block.content || block.body || "";
  const { image, imagePosition = "right" } = block;

  const imageUrl = typeof image === "string" ? image : image?.url;

  return (
    <section className="split-block py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className={`grid md:grid-cols-2 gap-12 items-center ${imagePosition === "left" ? "flex-row-reverse" : ""}`}>
          <div>
            <h2 className="text-3xl font-bold mb-4" style={{ color: theme?.colors?.text }}>
              {heading}
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">{content}</p>
          </div>
          {imageUrl && (
            <div>
              <img src={imageUrl} alt={heading} className="w-full rounded-lg shadow-lg" />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
