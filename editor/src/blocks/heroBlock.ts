export default function heroBlock(editor: any) {
  editor.BlockManager.add("hero", {
    label: "Hero Section",
    category: "Sections",
    media: '<svg viewBox="0 0 24 24"><rect fill="currentColor" height="8" width="20" x="2" y="8"/></svg>',
    content: {
      type: "hero",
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
    ],
  });
}
