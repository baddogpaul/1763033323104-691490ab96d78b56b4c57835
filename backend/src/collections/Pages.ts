import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { addTenantHook } from "../hooks/addTenant";
import validateBlocks from "../hooks/validateBlocks";
import { getAllBlockSchemas } from "../../utils/blockRegistry";

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    group: "Content",
  },
  access: {
    read: tenantAccess,
    create: tenantAccess,
    update: tenantAccess,
    delete: tenantAccess,
  },
  hooks: {
    beforeChange: [addTenantHook, validateBlocks],
  },
  fields: [
    {
      name: "school",
      type: "relationship",
      relationTo: "schools",
      required: true,
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "title",
      type: "text",
      required: true,
      label: "Page Title",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      label: "URL Slug",
      admin: {
        description: "URL path for this page (e.g., 'about', 'contact')",
      },
    },
    {
      name: "blocks",
      type: "blocks",
      label: "Page Blocks",
      blocks: getAllBlockSchemas(),
    },
    {
      name: "html",
      type: "textarea",
      admin: {
        description: "Raw HTML saved by the visual editor (legacy/fallback renderer).",
      },
    },
    {
      name: "css",
      type: "textarea",
      admin: {
        description: "Raw CSS saved by the visual editor (legacy/fallback renderer).",
      },
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "publishedAt",
      type: "date",
      admin: {
        position: "sidebar",
        readOnly: true,
      },
    },
  ],
  timestamps: true,
};
