import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const AnalyticsEvents: CollectionConfig = {
  slug: "analytics_events",
  admin: {
    useAsTitle: "type",
    defaultColumns: ["school", "type", "value", "timestamp"],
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
      name: "pageId",
      type: "relationship",
      relationTo: "pages",
      label: "Page",
    },
    {
      name: "type",
      type: "select",
      required: true,
      options: [
        { label: "Click", value: "click" },
        { label: "Scroll", value: "scroll" },
        { label: "Search", value: "search" },
        { label: "Form Submit", value: "form_submit" },
        { label: "Download", value: "download" },
      ],
      label: "Event Type",
    },
    {
      name: "value",
      type: "text",
      label: "Event Value",
      admin: {
        description: "Additional context (search query, element clicked, etc.)",
      },
    },
    {
      name: "sessionId",
      type: "text",
      required: true,
      label: "Session ID",
    },
    {
      name: "timestamp",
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

export default AnalyticsEvents;
