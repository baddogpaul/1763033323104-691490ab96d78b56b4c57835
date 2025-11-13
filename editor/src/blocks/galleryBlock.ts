export default function galleryBlock(editor: any) {
  editor.BlockManager.add("gallery", {
    label: "Image Gallery",
    category: "Media",
    media: '<svg viewBox="0 0 24 24"><rect fill="currentColor" height="6" width="6" x="3" y="3"/><rect fill="currentColor" height="6" width="6" x="10" y="3"/><rect fill="currentColor" height="6" width="6" x="17" y="3"/></svg>',
    content: {
      type: "gallery",
      tagName: "section",
      classes: ["gallery-block"],
      components: [
        {
          tagName: "div",
          classes: ["gallery-grid"],
          components: [
            {
              tagName: "img",
              attributes: { src: "https://via.placeholder.com/400", alt: "Gallery image" },
              classes: ["gallery-image"],
            },
          ],
        },
      ],
    },
    traits: [
      {
        type: "number",
        name: "columns",
        label: "Columns",
        min: 1,
        max: 6,
        changeProp: 1,
      },
    ],
  });
}
