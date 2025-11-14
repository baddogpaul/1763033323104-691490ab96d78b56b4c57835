import React from "react";
import dynamic from "next/dynamic";

// Dynamic imports with loading states
const HeroBlock = dynamic(() => import("@/components/blocks/HeroBlock"), {
  loading: () => <div className="min-h-[400px] bg-gray-50 animate-pulse" />,
});

const TextBlock = dynamic(() => import("@/components/blocks/TextBlock"), {
  loading: () => <div className="min-h-[200px] bg-gray-50 animate-pulse" />,
});

const GalleryBlock = dynamic(() => import("@/components/blocks/GalleryBlock"), {
  loading: () => <div className="min-h-[300px] bg-gray-50 animate-pulse" />,
});

const FeatureGridBlock = dynamic(() => import("@/components/blocks/FeatureGridBlock"), {
  loading: () => <div className="min-h-[400px] bg-gray-50 animate-pulse" />,
});

const SplitBlock = dynamic(() => import("@/components/blocks/SplitBlock"), {
  loading: () => <div className="min-h-[300px] bg-gray-50 animate-pulse" />,
});

const CTABannerBlock = dynamic(() => import("@/components/blocks/CTABannerBlock"), {
  loading: () => <div className="min-h-[200px] bg-gray-50 animate-pulse" />,
});

const StaffListBlock = dynamic(() => import("@/components/blocks/StaffListBlock"), {
  loading: () => <div className="min-h-[400px] bg-gray-50 animate-pulse" />,
});

const NewsListBlock = dynamic(() => import("@/components/blocks/NewsListBlock"), {
  loading: () => <div className="min-h-[400px] bg-gray-50 animate-pulse" />,
});

const EventsListBlock = dynamic(() => import("@/components/blocks/EventsListBlock"), {
  loading: () => <div className="min-h-[400px] bg-gray-50 animate-pulse" />,
});

const ContactSectionBlock = dynamic(() => import("@/components/blocks/ContactSectionBlock"), {
  loading: () => <div className="min-h-[400px] bg-gray-50 animate-pulse" />,
});

const registry: Record<string, React.ComponentType<any>> = {
  hero: HeroBlock,
  text: TextBlock,
  gallery: GalleryBlock,
  featureGrid: FeatureGridBlock,
  split: SplitBlock,
  ctaBanner: CTABannerBlock,
  staffList: StaffListBlock,
  newsList: NewsListBlock,
  eventsList: EventsListBlock,
  contactSection: ContactSectionBlock,
};

export default function renderBlocks(blocks: any[], theme?: any) {
  if (!blocks || !Array.isArray(blocks)) {
    return null;
  }

  return blocks.map((block, i) => {
    if (!block || !block.blockType) {
      console.warn("Invalid block at index", i);
      return null;
    }

    const Component = registry[block.blockType];
    if (!Component) {
      console.warn(`No component found for block type: ${block.blockType}`);
      return null;
    }

    return <Component key={i} block={block} theme={theme} />;
  });
}
