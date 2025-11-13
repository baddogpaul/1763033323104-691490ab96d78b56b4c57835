import { heroBlockSchema } from "../../../shared/blocks/HeroBlock/schema";
import { textBlockSchema } from "../../../shared/blocks/TextBlock/schema";
import { galleryBlockSchema } from "../../../shared/blocks/GalleryBlock/schema";

export const blockRegistry = {
  hero: heroBlockSchema,
  text: textBlockSchema,
  gallery: galleryBlockSchema,
};

export function getBlockSchema(blockType: string) {
  return blockRegistry[blockType] || null;
}

export function getAllBlockSchemas() {
  return Object.values(blockRegistry);
}
