import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const heroBlockSchema: Block = {
  slug: BlockType.HERO,
  labels: {
    singular: "Hero Block",
    plural: "Hero Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.HERO,
      required: true,
      admin: {
        hidden: true,
      },
    },
    {
      name: "blockName",
      type: "text",
      label: "Block Name (Optional)",
      admin: {
        description: "Internal label for this block",
      },
    },
    {
      name: "heading",
      type: "text",
      required: true,
      label: "Heading",
    },
    {
      name: "subheading",
      type: "text",
      label: "Subheading",
    },
    {
      name: "ctaText",
      type: "text",
      label: "CTA Button Text",
    },
    {
      name: "ctaLink",
      type: "text",
      label: "CTA Button Link",
    },
    {
      name: "backgroundImage",
      type: "upload",
      relationTo: "media",
      label: "Background Image",
    },
  ],
};
