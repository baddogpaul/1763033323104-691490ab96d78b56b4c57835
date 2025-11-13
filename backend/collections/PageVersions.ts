import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const PageVersions: CollectionConfig = {
  slug: "page_versions",
  admin: {
    useAsTitle: "createdAt",
    defaultColumns: ["page", "school", "createdAt", "createdBy"],
    group: "Versioning",
  },
  access: {
    read: tenantAccess,
    create: () => true,
    update: tenantAccess,
    delete: tenantAccess,
  },
  fields: [
    {
      name: "page",
      type: "relationship",
      relationTo: "pages",
      required: true,
      label: "Page",
      admin: {
        description: "The page this version belongs to",
      },
    },
    {
      name: "school",
      type: "relationship",
      relationTo: "schools",
      required: true,
      admin: { position: "sidebar" },
      label: "School",
    },
    {
      name: "snapshot",
      type: "json",
      required: true,
      label: "Page Snapshot",
      admin: {
        description: "Complete snapshot of page data at this version",
      },
    },
    {
      name: "versionNumber",
      type: "number",
      required: true,
      label: "Version Number",
      admin: {
        description: "Sequential version number for this page",
      },
    },
    {
      name: "changeDescription",
      type: "text",
      label: "Change Description",
      admin: {
        description: "Optional description of what changed in this version",
      },
    },
    {
      name: "createdBy",
      type: "relationship",
      relationTo: "users",
      label: "Created By",
      admin: {
        description: "User who created this version",
        position: "sidebar",
      },
    },
  ],
  timestamps: true,
};

export default PageVersions;
