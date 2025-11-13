import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { addTenantHook } from "../hooks/addTenant";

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
    beforeChange: [addTenantHook],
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
      blocks: [],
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
