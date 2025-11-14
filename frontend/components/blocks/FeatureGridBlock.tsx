import React from "react";

interface Feature {
  icon?: string;
  title: string;
  description: string;
}

interface FeatureGridBlockProps {
  block: {
    blockType: string;
    heading?: string;
    features?: Feature[];
    items?: Feature[];
    columns?: number;
  };
  theme?: any;
}

export default function FeatureGridBlock({ block, theme }: FeatureGridBlockProps) {
  const { heading, columns = 3 } = block;
  const features = block.features || block.items || [];

  return (
    <section className="feature-grid-block py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {heading && (
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: theme?.colors?.text }}>
            {heading}
          </h2>
        )}
        <div 
          className="grid gap-8"
          style={{
            gridTemplateColumns: `repeat(${columns}, 1fr)`,
          }}
        >
          {features.map((feature, index) => (
            <div key={index} className="feature-item text-center p-6">
              <h3 className="text-xl font-semibold mb-3" style={{ color: theme?.colors?.text }}>
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
