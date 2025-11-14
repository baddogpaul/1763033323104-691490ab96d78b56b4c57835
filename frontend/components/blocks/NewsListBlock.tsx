import React from "react";

interface NewsItem {
  title: string;
  excerpt: string;
  date?: string;
  image?: string | { url: string };
}

interface NewsListBlockProps {
  block: {
    blockType: string;
    heading?: string;
    news?: NewsItem[];
    limit?: number;
    showExcerpt?: boolean;
  };
  theme?: any;
}

export default function NewsListBlock({ block, theme }: NewsListBlockProps) {
  const { heading, limit = 6 } = block;
  const news = block.news || [];

  return (
    <section className="news-list-block py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {heading && (
          <h2 className="text-3xl font-bold text-center mb-12" style={{ color: theme?.colors?.text }}>
            {heading}
          </h2>
        )}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {news.slice(0, limit).map((item, index) => {
            const imageUrl = typeof item.image === "string" ? item.image : item.image?.url;
            return (
              <div key={index} className="news-item bg-white rounded-lg shadow-md overflow-hidden">
                {imageUrl && (
                  <img src={imageUrl} alt={item.title} className="w-full h-48 object-cover" />
                )}
                <div className="p-6">
                  {item.date && (
                    <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                  )}
                  <h3 className="text-xl font-semibold mb-3" style={{ color: theme?.colors?.text }}>
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.excerpt}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
