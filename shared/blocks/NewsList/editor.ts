import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.NEWS_LIST,
  label: "News List",
  category: "Dynamic",
  media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>',
  content: {
    type: BlockType.NEWS_LIST,
    tagName: "section",
    classes: ["news-list-block"],
    components: [
      {
        tagName: "h2",
        content: "Latest News",
        classes: ["news-list-heading"],
      },
      {
        tagName: "div",
        classes: ["news-list-container"],
        content: "News items will be loaded dynamically",
      },
    ],
  },
  traits: [
    {
      type: "number",
      name: "limit",
      label: "Number of Items",
      min: 1,
      max: 12,
      changeProp: 1,
    },
    {
      type: "checkbox",
      name: "showExcerpt",
      label: "Show Excerpt",
      changeProp: 1,
    },
  ],
};
