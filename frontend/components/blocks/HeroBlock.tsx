import React from "react";
import { HeroBlock as HeroBlockType } from "../../shared/types/BlockTypes";
import { useTheme } from "../theme/ThemeProvider";

interface HeroBlockProps {
  block: HeroBlockType;
  theme?: any;
}

export default function HeroBlock({ block, theme }: HeroBlockProps) {
  const activeTheme = useTheme();
  const { heading, subheading, ctaText, ctaLink, backgroundImage } = block;

  return (
    <section
      className="hero-block relative min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundColor: activeTheme.colors.primary,
        padding: activeTheme.spacing.lg,
        borderRadius: activeTheme.radius.large,
      }}
    >
      <div className="absolute inset-0 bg-black/40"></div>
      <div className="hero-content relative z-10 text-center max-w-4xl mx-auto px-6">
        <h1 
          className="hero-heading text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          style={{ fontFamily: activeTheme.fonts.heading }}
        >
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
            style={{
              borderRadius: activeTheme.radius.medium,
              padding: `${activeTheme.spacing.sm} ${activeTheme.spacing.md}`,
            }}
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
}