import React from "react";

interface HeroBlockProps {
  block: {
    blockType: string;
    heading: string;
    subheading?: string;
    ctaText?: string;
    ctaLink?: string;
    backgroundImage?: string | { url: string };
  };
  theme?: any;
}

export default function HeroBlock({ block, theme }: HeroBlockProps) {
  const { heading, subheading, ctaText, ctaLink, backgroundImage } = block;

  const bgImageUrl = typeof backgroundImage === "string" 
    ? backgroundImage 
    : backgroundImage?.url;

  return (
    <section
      className="hero-block relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: bgImageUrl ? `url(${bgImageUrl})` : undefined,
        backgroundColor: theme?.colors?.primary || "#1a1a1a",
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="hero-content relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 className="hero-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
          {heading}
        </h1>
        {subheading && (
          <p className="hero-subheading text-xl md:text-2xl text-white/90 mb-8">
            {subheading}
          </p>
        )}
        {ctaText && (
          <a
            href={ctaLink || "#"}
            className="hero-cta inline-block px-8 py-4 bg-white text-gray-900 font-semibold rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
