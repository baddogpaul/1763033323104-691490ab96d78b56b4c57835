import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.SPLIT,
  label: "Split Section",
  category: "Content",
  media: '<svg viewBox="0 0 24 24"><rect fill="currentColor" x="2" y="4" width="9" height="16"/><rect fill="currentColor" x="13" y="4" width="9" height="16"/></svg>',
  content: {
    type: BlockType.SPLIT,
    tagName: "section",
    classes: ["split-block"],
    components: [
      {
        tagName: "div",
        classes: ["split-container"],
        components: [
          {
            tagName: "div",
            classes: ["split-image"],
          },
          {
            tagName: "div",
            classes: ["split-content"],
            components: [
              {
                tagName: "h2",
                content: "Headline",
                classes: ["split-headline"],
              },
              {
                tagName: "p",
                content: "Body text goes here",
                classes: ["split-body"],
              },
            ],
          },
        ],
      },
    ],
  },
  traits: [
    {
      type: "text",
      name: "headline",
      label: "Headline",
      changeProp: 1,
    },
    {
      type: "textarea",
      name: "body",
      label: "Body",
      changeProp: 1,
    },
    {
      type: "select",
      name: "imagePosition",
      label: "Image Position",
      options: [
        { value: "left", name: "Left" },
        { value: "right", name: "Right" },
      ],
      changeProp: 1,
    },
  ],
};
