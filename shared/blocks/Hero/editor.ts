import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.HERO,
  label: "Hero Section",
  category: "Content",
  media: '<svg viewBox="0 0 24 24"><rect fill="currentColor" x="2" y="4" width="20" height="16" rx="2"/><rect fill="currentColor" x="6" y="8" width="12" height="2"/><rect fill="currentColor" x="6" y="12" width="8" height="1.5"/></svg>',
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
            tagName: "h1",
            content: "Welcome to Our School",
            classes: ["hero-heading"],
          },
          {
            tagName: "p",
            content: "Building futures through excellence in education",
            classes: ["hero-subheading"],
          },
          {
            tagName: "a",
            content: "Learn More",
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
      label: "CTA Button Text",
      changeProp: 1,
    },
    {
      type: "text",
      name: "ctaLink",
      label: "CTA Button Link",
      placeholder: "/contact",
      changeProp: 1,
    },
    {
      type: "text",
      name: "backgroundImage",
      label: "Background Image URL",
      placeholder: "https://images.unsplash.com/photo-...",
      changeProp: 1,
    },
  ],
};
