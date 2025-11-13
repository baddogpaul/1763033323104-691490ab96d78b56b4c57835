import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const AnalyticsSessions: CollectionConfig = {
  slug: "analytics_sessions",
  admin: {
    useAsTitle: "sessionId",
    defaultColumns: ["school", "device", "browser", "startedAt"],
    group: "Analytics",
  },
  access: {
    read: tenantAccess,
    create: () => true,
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
      name: "sessionId",
      type: "text",
      required: true,
      unique: true,
      label: "Session ID",
    },
    {
      name: "device",
      type: "select",
      options: [
        { label: "Desktop", value: "desktop" },
        { label: "Mobile", value: "mobile" },
        { label: "Tablet", value: "tablet" },
      ],
      label: "Device Type",
    },
    {
      name: "browser",
      type: "text",
      label: "Browser",
    },
    {
      name: "referrer",
      type: "text",
      label: "Initial Referrer",
    },
    {
      name: "startedAt",
      type: "date",
      required: true,
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
      },
    },
  ],
  timestamps: false,
};

export default AnalyticsSessions;
