import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const newsListBlockSchema: Block = {
  slug: BlockType.NEWS_LIST,
  labels: {
    singular: "News List Block",
    plural: "News List Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.NEWS_LIST,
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
      name: "limit",
      type: "number",
      required: true,
      defaultValue: 3,
      min: 1,
      max: 12,
      label: "Number of News Items",
    },
    {
      name: "showExcerpt",
      type: "checkbox",
      defaultValue: true,
      label: "Show Excerpt",
    },
  ],
};
