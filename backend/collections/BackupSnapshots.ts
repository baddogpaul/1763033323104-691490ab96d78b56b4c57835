import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const BackupSnapshots: CollectionConfig = {
  slug: "backup_snapshots",
  admin: {
    useAsTitle: "date",
    defaultColumns: ["school", "date", "type", "status"],
    group: "Versioning",
  },
  access: {
    read: tenantAccess,
    create: tenantAccess,
    update: tenantAccess,
    delete: tenantAccess,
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
      name: "date",
      type: "date",
      required: true,
      label: "Backup Date",
      admin: {
        description: "Date this backup was created",
      },
    },
    {
      name: "type",
      type: "select",
      required: true,
      defaultValue: "nightly",
      options: [
        { label: "Nightly Automated", value: "nightly" },
        { label: "Manual", value: "manual" },
        { label: "Pre-Restore", value: "pre_restore" },
      ],
      label: "Backup Type",
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "completed",
      options: [
        { label: "Completed", value: "completed" },
        { label: "In Progress", value: "in_progress" },
        { label: "Failed", value: "failed" },
      ],
      label: "Backup Status",
      admin: {
        position: "sidebar",
      },
    },
    {
      name: "data",
      type: "json",
      required: true,
      label: "Backup Data",
      admin: {
        description: "Complete backup snapshot including all content",
      },
    },
    {
      name: "metadata",
      type: "group",
      label: "Backup Metadata",
      fields: [
        {
          name: "totalPages",
          type: "number",
          label: "Total Pages",
        },
        {
          name: "totalNavigation",
          type: "number",
          label: "Total Navigation Items",
        },
        {
          name: "totalStaff",
          type: "number",
          label: "Total Staff",
        },
        {
          name: "totalNews",
          type: "number",
          label: "Total News",
        },
        {
          name: "totalEvents",
          type: "number",
          label: "Total Events",
        },
      ],
    },
  ],
  timestamps: true,
};

export default BackupSnapshots;
