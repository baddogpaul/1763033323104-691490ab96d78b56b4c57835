import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.HERO,
  label: "Hero Section",
  category: "Sections",
  media: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect fill="currentColor" height="8" width="20" x="2" y="8"/></svg>',
  content: {
    type: BlockType.HERO,
    tagName: "section",
    classes: ["hero-block"],
    components: [
      {
        tagName: "div",
        classes: ["hero-content"],
        components: [
          {
            type: "text",
            content: "Hero Heading",
            classes: ["hero-heading"],
          },
          {
            type: "text",
            content: "Hero Subheading",
            classes: ["hero-subheading"],
          },
          {
            tagName: "button",
            content: "Call to Action",
            classes: ["hero-cta"],
          },
        ],
      },
    ],
  },
  traits: [
    {
      type: "text",
      name: "heading",
      label: "Heading",
      changeProp: 1,
    },
    {
      type: "text",
      name: "subheading",
      label: "Subheading",
      changeProp: 1,
    },
    {
      type: "text",
      name: "ctaText",
      label: "CTA Text",
      changeProp: 1,
    },
    {
      type: "text",
      name: "ctaLink",
      label: "CTA Link",
      changeProp: 1,
    },
    {
      type: "text",
      name: "backgroundImage",
      label: "Background Image URL",
      changeProp: 1,
    },
  ],
};
