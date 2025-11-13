import { CollectionConfig } from "payload/types";
import { isAdmin } from "../access/isAdmin";

const Themes: CollectionConfig = {
  slug: "themes",
  admin: {
    useAsTitle: "name",
    group: "Configuration",
  },
  access: {
    read: () => true,
    create: isAdmin,
    update: isAdmin,
    delete: isAdmin,
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "Theme Name",
    },
    {
      name: "colors",
      type: "group",
      label: "Color Palette",
      fields: [
        {
          name: "primary",
          type: "text",
          required: true,
          label: "Primary Color",
          admin: {
            description: "Main brand color (hex format)",
          },
        },
        {
          name: "secondary",
          type: "text",
          required: true,
          label: "Secondary Color",
        },
        {
          name: "background",
          type: "text",
          required: true,
          label: "Background Color",
        },
        {
          name: "surface",
          type: "text",
          required: true,
          label: "Surface Color",
        },
        {
          name: "text",
          type: "text",
          required: true,
          label: "Text Color",
        },
      ],
    },
    {
      name: "fonts",
      type: "group",
      label: "Typography",
      fields: [
        {
          name: "heading",
          type: "text",
          required: true,
          label: "Heading Font",
          defaultValue: "Inter",
        },
        {
          name: "body",
          type: "text",
          required: true,
          label: "Body Font",
          defaultValue: "Inter",
        },
      ],
    },
    {
      name: "radius",
      type: "group",
      label: "Border Radius",
      fields: [
        {
          name: "small",
          type: "text",
          defaultValue: "4px",
          label: "Small Radius",
        },
        {
          name: "medium",
          type: "text",
          defaultValue: "8px",
          label: "Medium Radius",
        },
        {
          name: "large",
          type: "text",
          defaultValue: "16px",
          label: "Large Radius",
        },
      ],
    },
    {
      name: "spacing",
      type: "group",
      label: "Spacing Scale",
      fields: [
        {
          name: "xs",
          type: "text",
          defaultValue: "4px",
        },
        {
          name: "sm",
          type: "text",
          defaultValue: "8px",
        },
        {
          name: "md",
          type: "text",
          defaultValue: "16px",
        },
        {
          name: "lg",
          type: "text",
          defaultValue: "24px",
        },
        {
          name: "xl",
          type: "text",
          defaultValue: "32px",
        },
      ],
    },
    {
      name: "aaaCompliant",
      type: "checkbox",
      label: "WCAG AAA Compliant Mode",
      defaultValue: false,
      admin: {
        description: "Enable stricter contrast requirements (7:1 for normal text, 4.5:1 for large text)",
      },
    },
    {
      name: "school",
      type: "relationship",
      relationTo: "schools",
      label: "School",
      admin: {
        description: "Leave empty for global theme",
      },
    },
  ],
  timestamps: true,
};

export default Themes;
