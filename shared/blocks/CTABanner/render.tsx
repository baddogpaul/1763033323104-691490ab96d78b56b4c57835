import React from "react";

interface CTABannerBlockProps {
  block: {
    blockType: string;
    heading: string;
    description?: string;
    ctaText: string;
    ctaLink?: string;
  };
  theme?: any;
}

export default function CTABannerBlock({ block, theme }: CTABannerBlockProps) {
  const { heading, description, ctaText, ctaLink } = block;

  return (
    <section 
      className="cta-banner-block py-20 px-6"
      style={{ backgroundColor: theme?.colors?.primary || "#3b82f6" }}
    >
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-white mb-4">{heading}</h2>
        {description && (
          <p className="text-xl text-white/90 mb-8">{description}</p>
        )}
        <a
          href={ctaLink || "#"}
          className="inline-block px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors"
        >
          {ctaText}
        </a>
      </div>
    </section>
  );
}
