import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const AnalyticsPageviews: CollectionConfig = {
  slug: "analytics_pageviews",
  admin: {
    useAsTitle: "path",
    defaultColumns: ["school", "path", "timestamp"],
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
      name: "path",
      type: "text",
      required: true,
      label: "URL Path",
    },
    {
      name: "sessionId",
      type: "text",
      required: true,
      label: "Session ID",
      admin: {
        description: "Unique session identifier from browser",
      },
    },
    {
      name: "referrer",
      type: "text",
      label: "Referrer",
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

export default AnalyticsPageviews;
