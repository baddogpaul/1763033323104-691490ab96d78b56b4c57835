import React from "react";
import HeroBlock from "@/components/blocks/HeroBlock";
import TextBlock from "@/components/blocks/TextBlock";
import GalleryBlock from "@/components/blocks/GalleryBlock";
import FeatureGridBlock from "@/components/blocks/FeatureGridBlock";
import SplitBlock from "@/components/blocks/SplitBlock";
import CTABannerBlock from "@/components/blocks/CTABannerBlock";
import StaffListBlock from "@/components/blocks/StaffListBlock";
import NewsListBlock from "@/components/blocks/NewsListBlock";
import EventsListBlock from "@/components/blocks/EventsListBlock";
import ContactSectionBlock from "@/components/blocks/ContactSectionBlock";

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
