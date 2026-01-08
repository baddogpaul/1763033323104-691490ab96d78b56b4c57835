import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { checkPlanLimits } from "../hooks/checkPlanLimits";
import { updateUsage } from "../hooks/updateUsage";
import validateBlocks from "../hooks/validateBlocks";
import { getAllBlockSchemas } from "../utils/blockRegistry";

export const Pages: CollectionConfig = {
  slug: "pages",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "status", "school"],
  },
  access: {
    read: tenantAccess,
    create: tenantAccess,
    update: tenantAccess,
    delete: tenantAccess,
  },
  hooks: {
    beforeChange: [checkPlanLimits, validateBlocks],
    afterChange: [updateUsage],
    afterDelete: [updateUsage],
  },
  fields: [
    {
      name: "school",
      type: "relationship",
      relationTo: "schools",
      required: true,
      admin: { position: "sidebar" },
    },
    {
      name: "title",
      type: "text",
      required: true,
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
    },
    {
      name: "status",
      type: "select",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Published", value: "published" },
      ],
      defaultValue: "draft",
      admin: { position: "sidebar" },
    },
    {
      name: "blocks",
      type: "blocks",
      blocks: getAllBlockSchemas(),
    },
    {
      name: "html",
      type: "textarea",
      admin: {
        description: "Raw HTML saved by the visual editor (legacy/fallback renderer).",
      },
    },
    {
      name: "css",
      type: "textarea",
      admin: {
        description: "Raw CSS saved by the visual editor (legacy/fallback renderer).",
      },
    },
  ],
  timestamps: true,
};
