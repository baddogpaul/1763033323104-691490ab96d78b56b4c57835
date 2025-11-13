import { CollectionConfig } from "payload/types";
import { isAdmin } from "../access/isAdmin";

const Schools: CollectionConfig = {
  slug: "schools",
  admin: {
    useAsTitle: "name",
    group: "Tenants",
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
      label: "School Name",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      label: "URL Slug",
      admin: {
        description: "Unique identifier for URL routing (e.g., 'lincoln-high')",
      },
    },
    {
      name: "domain",
      type: "text",
      required: true,
      unique: true,
      label: "Custom Domain",
      admin: {
        description: "Custom domain for this school (e.g., 'lincoln.edu')",
      },
    },
    {
      name: "adminEmail",
      type: "email",
      required: true,
      label: "Primary Admin Email",
      admin: {
        description: "Primary contact email for school administration",
      },
    },
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
      label: "School Logo",
    },
    {
      name: "theme",
      type: "relationship",
      relationTo: "themes",
      label: "School Theme",
      admin: {
        description: "Visual theme for this school's website",
      },
    },
    {
      name: "gaId",
      type: "text",
      label: "Google Analytics 4 ID",
      admin: {
        description: "Optional GA4 Measurement ID (e.g., G-XXXXXXXXXX) for analytics forwarding",
        position: "sidebar",
      },
    },
  ],
  timestamps: true,
};

export default Schools;
