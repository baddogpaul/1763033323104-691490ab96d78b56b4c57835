import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { addTenantHook } from "../hooks/addTenant";

export const Media: CollectionConfig = {
  slug: "media",
  upload: {
    staticURL: "/media",
    staticDir: "media",
    mimeTypes: ["image/*"],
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
      name: "alt",
      type: "text",
      label: "Alt Text",
    },
  ],
};
