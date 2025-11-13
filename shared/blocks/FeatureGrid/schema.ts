import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const featureGridBlockSchema: Block = {
  slug: BlockType.FEATURE_GRID,
  labels: {
    singular: "Feature Grid Block",
    plural: "Feature Grid Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.FEATURE_GRID,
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
      name: "items",
      type: "array",
      required: true,
      minRows: 1,
      label: "Feature Items",
      fields: [
        {
          name: "icon",
          type: "upload",
          relationTo: "media",
          label: "Icon/Image",
        },
        {
          name: "title",
          type: "text",
          required: true,
          label: "Title",
        },
        {
          name: "description",
          type: "textarea",
          required: true,
          label: "Description",
        },
      ],
    },
  ],
};
