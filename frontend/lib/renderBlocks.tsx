import React from "react";
import HeroBlock from "@/components/blocks/HeroBlock";
import TextBlock from "@/components/blocks/TextBlock";
import GalleryBlock from "@/components/blocks/GalleryBlock";
import FeatureGridBlock from "../../shared/blocks/FeatureGrid/render";
import SplitBlock from "../../shared/blocks/Split/render";
import CTABannerBlock from "../../shared/blocks/CTABanner/render";
import StaffListBlock from "../../shared/blocks/StaffList/render";
import NewsListBlock from "../../shared/blocks/NewsList/render";
import EventsListBlock from "../../shared/blocks/EventsList/render";
import ContactSectionBlock from "../../shared/blocks/ContactSection/render";

const registry = {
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
  return blocks.map((block, i) => {
    const Component = registry[block.blockType];
    if (!Component) return null;
    return <Component key={i} block={block} theme={theme} />;
  });
}
