import { BlockType } from "../../types/BlockTypes";

export default {
  id: BlockType.CONTACT_SECTION,
  label: "Contact Section",
  category: "Content",
  media: '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>',
  content: {
    type: BlockType.CONTACT_SECTION,
    tagName: "section",
    classes: ["contact-section-block"],
    components: [
      {
        tagName: "div",
        classes: ["contact-info"],
        components: [
          {
            tagName: "h2",
            content: "Contact Us",
            classes: ["contact-heading"],
          },
          {
            tagName: "p",
            content: "Address goes here",
            classes: ["contact-address"],
          },
        ],
      },
    ],
  },
  traits: [
    {
      type: "textarea",
      name: "address",
      label: "Address",
      changeProp: 1,
    },
    {
      type: "text",
      name: "phone",
      label: "Phone",
      changeProp: 1,
    },
    {
      type: "text",
      name: "email",
      label: "Email",
      changeProp: 1,
    },
    {
      type: "textarea",
      name: "mapEmbed",
      label: "Map Embed Code",
      changeProp: 1,
    },
  ],
};
