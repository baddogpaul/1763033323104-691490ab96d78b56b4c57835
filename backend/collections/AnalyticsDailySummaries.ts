import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const AnalyticsDailySummaries: CollectionConfig = {
  slug: "analytics_daily_summaries",
  admin: {
    useAsTitle: "date",
    defaultColumns: ["school", "date", "pageviews", "uniqueVisitors"],
    group: "Analytics",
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
      label: "Summary Date",
    },
    {
      name: "pageviews",
      type: "number",
      required: true,
      defaultValue: 0,
      label: "Total Pageviews",
    },
    {
      name: "uniqueVisitors",
      type: "number",
      required: true,
      defaultValue: 0,
      label: "Unique Visitors",
    },
    {
      name: "topPages",
      type: "json",
      label: "Top Pages",
      admin: {
        description: "Array of {path, views} objects",
      },
    },
    {
      name: "topReferrers",
      type: "json",
      label: "Top Referrers",
      admin: {
        description: "Array of {referrer, count} objects",
      },
    },
    {
      name: "deviceBreakdown",
      type: "json",
      label: "Device Breakdown",
      admin: {
        description: "Object with desktop, mobile, tablet counts",
      },
    },
  ],
  timestamps: true,
};

export default AnalyticsDailySummaries;
