import React from "react";
import { CTABannerBlock as CTABannerBlockType } from "../../types/BlockTypes";
import { useTheme } from "../../../frontend/components/theme/ThemeProvider";

interface CTABannerBlockProps {
  block: CTABannerBlockType;
  theme?: any;
}

export default function CTABannerBlock({ block }: CTABannerBlockProps) {
  const theme = useTheme();
  const { text, buttonText, buttonLink } = block;

  return (
    <section 
      className="cta-banner-block py-12 px-6"
      style={{ 
        backgroundColor: theme.colors.primary,
        padding: `${theme.spacing.lg} ${theme.spacing.md}`,
      }}
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <h3 
          className="text-2xl md:text-3xl font-bold text-white"
          style={{ fontFamily: theme.fonts.heading }}
        >
          {text}
        </h3>
        <a
          href={buttonLink}
          className="inline-block px-8 py-3 bg-white font-semibold hover:opacity-90 transition-opacity"
          style={{
            color: theme.colors.primary,
            fontFamily: theme.fonts.body,
            borderRadius: theme.radius.medium,
            padding: `${theme.spacing.sm} ${theme.spacing.lg}`,
          }}
        >
          {buttonText}
        </a>
      </div>
    </section>
  );
}
