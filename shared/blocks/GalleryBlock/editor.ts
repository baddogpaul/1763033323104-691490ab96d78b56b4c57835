import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.GALLERY,
  label: "Image Gallery",
  category: "Media",
  media: '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><rect fill="currentColor" height="6" width="6" x="3" y="3"/><rect fill="currentColor" height="6" width="6" x="10" y="3"/><rect fill="currentColor" height="6" width="6" x="17" y="3"/><rect fill="currentColor" height="6" width="6" x="3" y="10"/><rect fill="currentColor" height="6" width="6" x="10" y="10"/><rect fill="currentColor" height="6" width="6" x="17" y="10"/></svg>',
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
            attributes: { src: "https://via.placeholder.com/400", alt: "Gallery image 1" },
            classes: ["gallery-image"],
          },
          {
            tagName: "img",
            attributes: { src: "https://via.placeholder.com/400", alt: "Gallery image 2" },
            classes: ["gallery-image"],
          },
          {
            tagName: "img",
            attributes: { src: "https://via.placeholder.com/400", alt: "Gallery image 3" },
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
};
