import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.GALLERY,
  label: "Image Gallery",
  category: "Media",
  media: '<svg viewBox="0 0 24 24"><rect fill="currentColor" height="6" width="6" x="3" y="3"/><rect fill="currentColor" height="6" width="6" x="10" y="3"/><rect fill="currentColor" height="6" width="6" x="17" y="3"/></svg>',
  content: {
    type: BlockType.GALLERY,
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
      type: "textarea",
      name: "images",
      label: "Images (JSON Format)",
      placeholder: '[{"image":"https://example.com/photo.jpg","caption":"Photo caption","alt":"Alt text"}]',
      changeProp: 1,
    },
    {
      type: "number",
      name: "columns",
      label: "Number of Columns",
      min: 1,
      max: 6,
      changeProp: 1,
    },
  ],
};
