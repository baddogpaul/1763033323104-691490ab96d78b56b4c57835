import { CollectionConfig } from "payload/types";

export const Themes: CollectionConfig = {
  slug: "themes",
  admin: {
    useAsTitle: "name",
    group: "Configuration",
  },
  access: {
    read: () => true,
    create: ({ req }) => req.user?.role === "admin",
    update: ({ req }) => req.user?.role === "admin",
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "Theme Name",
    },
    {
      name: "school",
      type: "relationship",
      relationTo: "schools",
      label: "School (Optional)",
      admin: {
        description: "Leave empty for global themes",
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "colors",
          type: "group",
          label: "Color Palette",
          fields: [
            {
              name: "primary",
              type: "text",
              required: true,
              defaultValue: "#3b82f6",
              label: "Primary Color",
              admin: {
                description: "Hex color code",
              },
            },
            {
              name: "secondary",
              type: "text",
              required: true,
              defaultValue: "#8b5cf6",
              label: "Secondary Color",
            },
            {
              name: "accent",
              type: "text",
              required: true,
              defaultValue: "#10b981",
              label: "Accent Color",
            },
            {
              name: "background",
              type: "text",
              required: true,
              defaultValue: "#ffffff",
              label: "Background Color",
            },
            {
              name: "text",
              type: "text",
              required: true,
              defaultValue: "#1f2937",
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
              defaultValue: "Inter",
              label: "Heading Font",
            },
            {
              name: "body",
              type: "text",
              required: true,
              defaultValue: "Inter",
              label: "Body Font",
            },
          ],
        },
      ],
    },
  ],
  timestamps: true,
};
