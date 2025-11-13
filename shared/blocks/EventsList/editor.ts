import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.EVENTS_LIST,
  label: "Events List",
  category: "Dynamic",
  media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 16H5V10h14v10z"/></svg>',
  content: {
    type: BlockType.EVENTS_LIST,
    tagName: "section",
    classes: ["events-list-block"],
    components: [
      {
        tagName: "h2",
        content: "Upcoming Events",
        classes: ["events-list-heading"],
      },
      {
        tagName: "div",
        classes: ["events-list-container"],
        content: "Events will be loaded dynamically",
      },
    ],
  },
  traits: [
    {
      type: "number",
      name: "limit",
      label: "Number of Events",
      min: 1,
      max: 20,
      changeProp: 1,
    },
    {
      type: "select",
      name: "dateRange",
      label: "Date Range",
      options: [
        { value: "upcoming", name: "Upcoming" },
        { value: "past", name: "Past" },
        { value: "all", name: "All" },
      ],
      changeProp: 1,
    },
  ],
};
