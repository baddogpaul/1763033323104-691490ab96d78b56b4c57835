import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const staffListBlockSchema: Block = {
  slug: BlockType.STAFF_LIST,
  labels: {
    singular: "Staff List Block",
    plural: "Staff List Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.STAFF_LIST,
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
      name: "staff",
      type: "array",
      required: true,
      minRows: 1,
      label: "Staff Members",
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
          label: "Name",
        },
        {
          name: "role",
          type: "text",
          required: true,
          label: "Role/Title",
        },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          label: "Photo",
        },
      ],
    },
  ],
};
