import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const Templates: CollectionConfig = {
  slug: "templates",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "type", "school", "tags"],
    group: "Content",
  },
  access: {
    read: (args) => {
      if (args.req.user) {
        return {
          or: [
            { school: { equals: null } },
            { school: { equals: args.req.user.school } },
          ],
        };
      }
      return { school: { equals: null } };
    },
    create: tenantAccess,
    update: tenantAccess,
    delete: tenantAccess,
  },
  fields: [
    {
      name: "school",
      type: "relationship",
      relationTo: "schools",
      admin: {
        position: "sidebar",
        description: "Leave empty for global Bad Dog templates",
      },
      label: "School (Optional)",
    },
    {
      name: "name",
      type: "text",
      required: true,
      label: "Template Name",
      admin: {
        description: "Descriptive name for this template",
      },
    },
    {
      name: "description",
      type: "textarea",
      label: "Description",
      admin: {
        description: "Brief explanation of what this template does",
      },
    },
    {
      name: "type",
      type: "select",
      required: true,
      defaultValue: "page",
      options: [
        { label: "Page Template", value: "page" },
        { label: "Block Preset", value: "block" },
      ],
      label: "Template Type",
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "previewImage",
      type: "upload",
      relationTo: "media",
      label: "Preview Image",
      admin: {
        description: "Screenshot or preview of this template",
      },
    },
    {
      name: "content",
      type: "json",
      required: true,
      label: "Template Content",
      admin: {
        description: "JSON representation of page blocks or single block",
      },
    },
    {
      name: "tags",
      type: "array",
      label: "Tags",
      admin: {
        description: "Keywords for categorizing templates",
      },
      fields: [
        {
          name: "tag",
          type: "text",
          required: true,
        },
      ],
    },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Home Page", value: "home" },
        { label: "About Page", value: "about" },
        { label: "Contact Page", value: "contact" },
        { label: "Events Page", value: "events" },
        { label: "News Page", value: "news" },
        { label: "Hero Blocks", value: "hero" },
        { label: "Feature Blocks", value: "features" },
        { label: "CTA Blocks", value: "cta" },
        { label: "Other", value: "other" },
      ],
      label: "Category",
      admin: {
        description: "Organize templates by category",
      },
    },
    {
      name: "isGlobal",
      type: "checkbox",
      defaultValue: false,
      label: "Global Template",
      admin: {
        description: "Bad Dog master templates (only for admins)",
        position: "sidebar",
      },
    },
  ],
  timestamps: true,
};

export default Templates;
