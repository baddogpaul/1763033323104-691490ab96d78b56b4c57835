import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.STAFF_LIST,
  label: "Staff List",
  category: "Content",
  media: '<svg viewBox="0 0 24 24"><circle fill="currentColor" cx="8" cy="7" r="3"/><path fill="currentColor" d="M8 10c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/></svg>',
  content: {
    type: BlockType.STAFF_LIST,
    tagName: "section",
    classes: ["staff-list-block"],
    components: [
      {
        tagName: "div",
        classes: ["staff-grid"],
        components: [
          {
            tagName: "div",
            classes: ["staff-card"],
            components: [
              {
                tagName: "h4",
                content: "Staff Name",
                classes: ["staff-name"],
              },
              {
                tagName: "p",
                content: "Role",
                classes: ["staff-role"],
              },
            ],
          },
        ],
      },
    ],
  },
  traits: [
    {
      type: "textarea",
      name: "staff",
      label: "Staff Members (JSON Format)",
      placeholder: '[{"name":"John Doe","role":"Principal","image":"https://example.com/photo.jpg"}]',
      changeProp: 1,
    },
  ],
};
