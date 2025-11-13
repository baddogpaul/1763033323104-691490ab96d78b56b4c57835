import { Block } from "payload/types";
import { BlockType } from "../../types/BlockTypes";

export const eventsListBlockSchema: Block = {
  slug: BlockType.EVENTS_LIST,
  labels: {
    singular: "Events List Block",
    plural: "Events List Blocks",
  },
  fields: [
    {
      name: "blockType",
      type: "text",
      defaultValue: BlockType.EVENTS_LIST,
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
      defaultValue: 5,
      min: 1,
      max: 20,
      label: "Number of Events",
    },
    {
      name: "dateRange",
      type: "select",
      defaultValue: "upcoming",
      options: [
        { label: "Upcoming", value: "upcoming" },
        { label: "Past", value: "past" },
        { label: "All", value: "all" },
      ],
      label: "Date Range",
    },
  ],
};
