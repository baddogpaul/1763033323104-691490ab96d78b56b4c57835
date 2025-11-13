import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const galleryBlockSchema: Block = {
  slug: BlockType.GALLERY,
  labels: {
    singular: "Gallery Block",
    plural: "Gallery Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.GALLERY,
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
      name: "images",
      type: "array",
      required: true,
      minRows: 1,
      label: "Images",
      fields: [
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          required: true,
          label: "Image",
        },
        {
          name: "caption",
          type: "text",
          label: "Caption",
        },
        {
          name: "alt",
          type: "text",
          label: "Alt Text",
        },
      ],
    },
    {
      name: "columns",
      type: "number",
      defaultValue: 3,
      min: 1,
      max: 6,
      label: "Number of Columns",
    },
  ],
};
