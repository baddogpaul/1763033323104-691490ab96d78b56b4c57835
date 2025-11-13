export enum BlockType {
  HERO = "hero",
  TEXT = "text",
  GALLERY = "gallery",
  FEATURE_GRID = "featureGrid",
  SPLIT = "split",
  CTA_BANNER = "ctaBanner",
  STAFF_LIST = "staffList",
  NEWS_LIST = "newsList",
  EVENTS_LIST = "eventsList",
  CONTACT_SECTION = "contactSection",
}

export interface BaseBlock {
  id: string;
  blockType: BlockType;
  blockName?: string;
}

export interface HeroBlock extends BaseBlock {
  blockType: BlockType.HERO;
  heading: string;
  subheading?: string;
  ctaText?: string;
  ctaLink?: string;
  backgroundImage?: string;
}

export interface TextBlock extends BaseBlock {
  blockType: BlockType.TEXT;
  content: string;
  alignment?: "left" | "center" | "right";
}

export interface GalleryBlock extends BaseBlock {
  blockType: BlockType.GALLERY;
  images: Array<{
    image: string | { url: string };
    caption?: string;
    alt?: string;
  }>;
  columns?: number;
}

export interface FeatureGridBlock extends BaseBlock {
  blockType: BlockType.FEATURE_GRID;
  items: Array<{
    icon?: string | { url: string };
    title: string;
    description: string;
  }>;
}

export interface SplitBlock extends BaseBlock {
  blockType: BlockType.SPLIT;
  image?: string | { url: string };
  headline: string;
  body: string;
  imagePosition: "left" | "right";
}

export interface CTABannerBlock extends BaseBlock {
  blockType: BlockType.CTA_BANNER;
  text: string;
  buttonText: string;
  buttonLink: string;
}

export interface StaffListBlock extends BaseBlock {
  blockType: BlockType.STAFF_LIST;
  staff: Array<{
    name: string;
    role: string;
    image?: string | { url: string };
  }>;
}

export interface NewsListBlock extends BaseBlock {
  blockType: BlockType.NEWS_LIST;
  limit: number;
  showExcerpt: boolean;
}

export interface EventsListBlock extends BaseBlock {
  blockType: BlockType.EVENTS_LIST;
  limit: number;
  dateRange: "upcoming" | "past" | "all";
}

export interface ContactSectionBlock extends BaseBlock {
  blockType: BlockType.CONTACT_SECTION;
  address: string;
  phone: string;
  email: string;
  mapEmbed?: string;
}

export type Block =
  | HeroBlock
  | TextBlock
  | GalleryBlock
  | FeatureGridBlock
  | SplitBlock
  | CTABannerBlock
  | StaffListBlock
  | NewsListBlock
  | EventsListBlock
  | ContactSectionBlock;
