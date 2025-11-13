import { heroBlockSchema } from "../../shared/blocks/Hero/schema";
import { textBlockSchema } from "../../shared/blocks/Text/schema";
import { galleryBlockSchema } from "../../shared/blocks/Gallery/schema";
import { featureGridBlockSchema } from "../../shared/blocks/FeatureGrid/schema";
import { splitBlockSchema } from "../../shared/blocks/Split/schema";
import { ctaBannerBlockSchema } from "../../shared/blocks/CTABanner/schema";
import { staffListBlockSchema } from "../../shared/blocks/StaffList/schema";
import { newsListBlockSchema } from "../../shared/blocks/NewsList/schema";
import { eventsListBlockSchema } from "../../shared/blocks/EventsList/schema";
import { contactSectionBlockSchema } from "../../shared/blocks/ContactSection/schema";

export const blockRegistry = {
  hero: heroBlockSchema,
  text: textBlockSchema,
  gallery: galleryBlockSchema,
  featureGrid: featureGridBlockSchema,
  split: splitBlockSchema,
  ctaBanner: ctaBannerBlockSchema,
  staffList: staffListBlockSchema,
  newsList: newsListBlockSchema,
  eventsList: eventsListBlockSchema,
  contactSection: contactSectionBlockSchema,
};

export function getBlockSchema(blockType: string) {
  return blockRegistry[blockType] || null;
}

export function getAllBlockSchemas() {
  return Object.values(blockRegistry);
}
