import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const MediaVersions: CollectionConfig = {
  slug: "media_versions",
  admin: {
    useAsTitle: "createdAt",
    defaultColumns: ["media", "school", "versionNumber", "createdAt"],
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
      name: "media",
      type: "relationship",
      relationTo: "media",
      required: true,
      label: "Media",
      admin: {
        description: "The media file this version belongs to",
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
      name: "versionNumber",
      type: "number",
      required: true,
      label: "Version Number",
    },
    {
      name: "fileUrl",
      type: "text",
      required: true,
      label: "File URL",
      admin: {
        description: "URL to the versioned file",
      },
    },
    {
      name: "metadata",
      type: "json",
      label: "File Metadata",
      admin: {
        description: "Metadata snapshot (filename, size, type, etc.)",
      },
    },
    {
      name: "createdBy",
      type: "relationship",
      relationTo: "users",
      label: "Created By",
      admin: {
        position: "sidebar",
      },
    },
  ],
  timestamps: true,
};

export default MediaVersions;
