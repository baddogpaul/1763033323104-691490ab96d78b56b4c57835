import { CollectionConfig } from "payload/types";

export const Themes: CollectionConfig = {
  slug: "themes",
  admin: {
    useAsTitle: "name",
    group: "Configuration",
  },
  access: {
    // All users can read themes relevant to them
    read: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "admin") return true;

      // Users can see global themes (no school) or themes for their school
      const schoolId = req.user.school?.id || req.user.school;
      return {
        or: [
          {
            school: {
              exists: false,
            },
          },
          {
            school: {
              equals: schoolId,
            },
          },
        ],
      };
    },
    // Platform admins and school admins can create themes
    create: ({ req }) => {
      const userRole = req.user?.role;
      return userRole === "admin" || userRole === "school_admin";
    },
    // Platform admins can update all themes, school admins can update their school themes
    update: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "admin") return true;

      // School admins can only update themes for their school
      if (req.user.role === "school_admin") {
        const schoolId = req.user.school?.id || req.user.school;
        return {
          school: {
            equals: schoolId,
          },
        };
      }

      return false;
    },
    // Platform admins can delete all themes, school admins can delete their school themes
    delete: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "admin") return true;

      // School admins can only delete themes for their school
      if (req.user.role === "school_admin") {
        const schoolId = req.user.school?.id || req.user.school;
        return {
          school: {
            equals: schoolId,
          },
        };
      }

      return false;
    },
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
