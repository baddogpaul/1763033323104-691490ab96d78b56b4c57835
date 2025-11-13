import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const contactSectionBlockSchema: Block = {
  slug: BlockType.CONTACT_SECTION,
  labels: {
    singular: "Contact Section Block",
    plural: "Contact Section Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.CONTACT_SECTION,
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
      name: "address",
      type: "textarea",
      required: true,
      label: "Address",
    },
    {
      name: "phone",
      type: "text",
      required: true,
      label: "Phone Number",
    },
    {
      name: "email",
      type: "text",
      required: true,
      label: "Email Address",
    },
    {
      name: "mapEmbed",
      type: "textarea",
      label: "Map Embed Code",
      admin: {
        description: "Google Maps embed iframe code",
      },
    },
  ],
};
