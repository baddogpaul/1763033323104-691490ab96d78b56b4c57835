import React from "react";
import { SplitBlock as SplitBlockType } from "../../types/BlockTypes";
import { useTheme } from "../../../frontend/components/theme/ThemeProvider";

interface SplitBlockProps {
  block: SplitBlockType;
  theme?: any;
}

export default function SplitBlock({ block }: SplitBlockProps) {
  const theme = useTheme();
  const { image, headline, body, imagePosition } = block;

  // Determine flex direction based on imagePosition
  const flexDirection = imagePosition === "right" ? "md:flex-row-reverse" : "md:flex-row";

  return (
    <section 
      className="split-block py-16 px-6"
      style={{ padding: `${theme.spacing.xl} ${theme.spacing.lg}` }}
    >
      <div className="max-w-7xl mx-auto">
        <div className={`flex flex-col ${flexDirection} gap-8 items-center`}>
          <div className="flex-1">
            {image && (
              <img
                src={typeof image === "string" ? image : image?.url}
                alt={headline}
                className="w-full h-auto"
                style={{ borderRadius: theme.radius.large }}
              />
            )}
          </div>
          <div className="flex-1">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{ 
                fontFamily: theme.fonts.heading,
                color: theme.colors.text,
                marginBottom: theme.spacing.md,
              }}
            >
              {headline}
            </h2>
            <p 
              className="text-lg leading-relaxed"
              style={{ 
                fontFamily: theme.fonts.body,
                color: theme.colors.text,
              }}
            >
              {body}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
