import React from "react";
import { HeroBlock as HeroBlockType } from "../../types/BlockTypes";
import { useTheme } from "../../../frontend/components/theme/ThemeProvider";

interface HeroBlockProps {
  block: HeroBlockType;
  theme?: any;
}

export default function HeroBlock({ block }: HeroBlockProps) {
  const theme = useTheme();
  const { heading, subheading, ctaText, ctaLink, backgroundImage } = block;

  return (
    <section 
      className="hero-block relative py-24 px-6"
      style={{
        backgroundImage: backgroundImage ? `url(${typeof backgroundImage === "string" ? backgroundImage : backgroundImage?.url})` : "none",
        backgroundSize: "cover",
        backgroundPosition: "center",
        padding: `${theme.spacing.xl} ${theme.spacing.lg}`,
      }}
    >
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-black opacity-40"
          style={{ zIndex: 0 }}
        />
      )}
      <div className="max-w-5xl mx-auto text-center relative" style={{ zIndex: 1 }}>
        <h1 
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6"
          style={{ 
            fontFamily: theme.fonts.heading,
            color: backgroundImage ? "#ffffff" : theme.colors.text,
            marginBottom: theme.spacing.md,
          }}
        >
          {heading}
        </h1>
        {subheading && (
          <p 
            className="text-xl md:text-2xl mb-8"
            style={{ 
              fontFamily: theme.fonts.body,
              color: backgroundImage ? "#ffffff" : theme.colors.text,
              marginBottom: theme.spacing.lg,
            }}
          >
            {subheading}
          </p>
        )}
        {ctaText && ctaLink && (
          <a
            href={ctaLink}
            className="inline-block px-8 py-4 font-semibold"
            style={{
              backgroundColor: theme.colors.primary,
              color: "#ffffff",
              fontFamily: theme.fonts.body,
              borderRadius: theme.radius.medium,
              padding: `${theme.spacing.md} ${theme.spacing.lg}`,
            }}
          >
            {ctaText}
          </a>
        )}
      </div>
    </section>
  );
}
