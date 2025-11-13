import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.CTA_BANNER,
  label: "CTA Banner",
  category: "Marketing",
  media: '<svg viewBox="0 0 24 24"><rect fill="currentColor" x="2" y="8" width="20" height="8" rx="2"/></svg>',
  content: {
    type: BlockType.CTA_BANNER,
    tagName: "section",
    classes: ["cta-banner-block"],
    components: [
      {
        tagName: "div",
        classes: ["cta-banner-content"],
        components: [
          {
            tagName: "h3",
            content: "Call to Action Text",
            classes: ["cta-banner-text"],
          },
          {
            tagName: "button",
            content: "Button Text",
            classes: ["cta-banner-button"],
          },
        ],
      },
    ],
  },
  traits: [
    {
      type: "text",
      name: "text",
      label: "Banner Text",
      changeProp: 1,
    },
    {
      type: "text",
      name: "buttonText",
      label: "Button Text",
      changeProp: 1,
    },
    {
      type: "text",
      name: "buttonLink",
      label: "Button Link",
      changeProp: 1,
    },
  ],
};
