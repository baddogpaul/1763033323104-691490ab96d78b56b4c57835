import { CollectionConfig } from "payload/types";

export const Schools: CollectionConfig = {
  slug: "schools",
  admin: {
    useAsTitle: "name",
    group: "Tenants",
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
      label: "School Name",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      label: "URL Slug",
      admin: {
        description: "URL-safe identifier (e.g., 'greenwood-high')",
      },
    },
    {
      name: "domain",
      type: "text",
      required: true,
      unique: true,
      label: "Primary Domain",
      admin: {
        description: "Full domain (e.g., 'greenwood.edu')",
      },
    },
    {
      name: "theme",
      type: "relationship",
      relationTo: "themes",
      label: "Active Theme",
    },
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
      label: "School Logo",
    },
    {
      name: "admins",
      type: "relationship",
      relationTo: "users",
      hasMany: true,
      label: "School Administrators",
    },
  ],
  timestamps: true,
};
