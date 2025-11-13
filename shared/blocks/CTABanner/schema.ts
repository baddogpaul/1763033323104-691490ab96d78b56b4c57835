import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const ctaBannerBlockSchema: Block = {
  slug: BlockType.CTA_BANNER,
  labels: {
    singular: "CTA Banner Block",
    plural: "CTA Banner Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.CTA_BANNER,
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
      name: "text",
      type: "text",
      required: true,
      label: "Banner Text",
    },
    {
      name: "buttonText",
      type: "text",
      required: true,
      label: "Button Text",
    },
    {
      name: "buttonLink",
      type: "text",
      required: true,
      label: "Button Link",
    },
  ],
};
