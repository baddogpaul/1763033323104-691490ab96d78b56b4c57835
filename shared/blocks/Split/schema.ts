import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const splitBlockSchema: Block = {
  slug: BlockType.SPLIT,
  labels: {
    singular: "Split Block",
    plural: "Split Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.SPLIT,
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
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Image",
    },
    {
      name: "headline",
      type: "text",
      required: true,
      label: "Headline",
    },
    {
      name: "body",
      type: "textarea",
      required: true,
      label: "Body Text",
    },
    {
      name: "imagePosition",
      type: "select",
      defaultValue: "left",
      options: [
        { label: "Left", value: "left" },
        { label: "Right", value: "right" },
      ],
      label: "Image Position",
    },
  ],
};
