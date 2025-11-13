import React from "react";
import { TextBlock as TextBlockType } from "../../types/BlockTypes";

interface TextBlockProps {
  block: TextBlockType;
  theme?: any;
}

export default function TextBlock({ block, theme }: TextBlockProps) {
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
            style={{ color: theme?.colors?.text || "#1f2937" }}
          >
            {content}
          </p>
        </div>
      </div>
    </section>
  );
}
