import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.FEATURE_GRID,
  label: "Feature Grid",
  category: "Content",
  media: '<svg viewBox="0 0 24 24"><rect fill="currentColor" x="3" y="3" width="7" height="7"/><rect fill="currentColor" x="13" y="3" width="7" height="7"/><rect fill="currentColor" x="3" y="13" width="7" height="7"/><rect fill="currentColor" x="13" y="13" width="7" height="7"/></svg>',
  content: {
    type: BlockType.FEATURE_GRID,
    tagName: "section",
    classes: ["feature-grid-block"],
    components: [
      {
        tagName: "div",
        classes: ["feature-grid"],
        components: [
          {
            tagName: "div",
            classes: ["feature-item"],
            components: [
              {
                tagName: "h3",
                content: "Feature Title",
                classes: ["feature-title"],
              },
              {
                tagName: "p",
                content: "Feature description goes here",
                classes: ["feature-description"],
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
      name: "items",
      label: "Feature Items (JSON Format)",
      placeholder: '[{"icon":"https://example.com/icon.png","title":"Feature 1","description":"Description here"}]',
      changeProp: 1,
    },
  ],
};
