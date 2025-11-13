import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { assignTenant } from "../hooks/assignTenant";

const News: CollectionConfig = {
  slug: "news",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "publishedAt", "school", "status"],
    group: "Content",
  },
  access: {
    read: tenantAccess,
    create: tenantAccess,
    update: tenantAccess,
    delete: tenantAccess,
  },
  hooks: {
    beforeChange: [assignTenant],
  },
  fields: [
    {
      name: "school",
      type: "relationship",
      relationTo: "schools",
      required: true,
      admin: { position: "sidebar" },
      label: "School",
    },
    {
      name: "title",
      type: "text",
      required: true,
      label: "Article Title",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      label: "URL Slug",
    },
    {
      name: "excerpt",
      type: "textarea",
      label: "Excerpt",
      admin: {
        description: "Short summary for listings",
      },
    },
    {
      name: "content",
      type: "richText",
      required: true,
      label: "Article Content",
    },
    {
      name: "featuredImage",
      type: "upload",
      relationTo: "media",
      label: "Featured Image",
    },
    {
      name: "author",
      type: "relationship",
      relationTo: "users",
      label: "Author",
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
      admin: { position: "sidebar" },
    },
    {
      name: "publishedAt",
      type: "date",
      admin: {
        position: "sidebar",
      },
      label: "Publish Date",
    },
  ],
  timestamps: true,
};

export default News;
