import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.TEXT,
  label: "Text Section",
  category: "Content",
  media: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="currentColor" d="M4 5h16v2H4V5zm0 4h16v2H4V9zm0 4h10v2H4v-2z"/></svg>',
  content: {
    type: BlockType.TEXT,
    tagName: "section",
    classes: ["text-block"],
    components: [
      {
        tagName: "div",
        classes: ["text-content"],
        components: [
          {
            type: "text",
            content: "Your text content here...",
            classes: ["text-body"],
          },
        ],
      },
    ],
  },
  traits: [
    {
      type: "textarea",
      name: "content",
      label: "Content",
      changeProp: 1,
    },
    {
      type: "select",
      name: "alignment",
      label: "Alignment",
      options: [
        { value: "left", name: "Left" },
        { value: "center", name: "Center" },
        { value: "right", name: "Right" },
      ],
      changeProp: 1,
    },
  ],
};
