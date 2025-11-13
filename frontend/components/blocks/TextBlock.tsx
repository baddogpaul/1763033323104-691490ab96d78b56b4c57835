import React from "react";
import { TextBlock as TextBlockType } from "../../shared/types/BlockTypes";
import { useTheme } from "../theme/ThemeProvider";

interface TextBlockProps {
  block: TextBlockType;
  theme?: any;
}

export default function TextBlock({ block, theme }: TextBlockProps) {
  const activeTheme = useTheme();
  const { content, alignment = "left" } = block;

  const alignmentClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[alignment];

  return (
    <section className="text-block py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <div className={`text-content ${alignmentClass}`}>
          <p 
            className="text-body text-lg leading-relaxed whitespace-pre-wrap"
            style={{ 
              color: activeTheme.colors.text,
              fontFamily: activeTheme.fonts.body,
            }}
          >
            {content}
          </p>
        </div>
      </div>
    </section>
  );
}