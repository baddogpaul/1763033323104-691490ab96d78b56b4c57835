import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const textBlockSchema: Block = {
  slug: BlockType.TEXT,
  labels: {
    singular: "Text Block",
    plural: "Text Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.TEXT,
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
      name: "content",
      type: "textarea",
      required: true,
      label: "Content",
    },
    {
      name: "alignment",
      type: "select",
      defaultValue: "left",
      options: [
        { label: "Left", value: "left" },
        { label: "Center", value: "center" },
        { label: "Right", value: "right" },
      ],
      label: "Text Alignment",
    },
  ],
};
