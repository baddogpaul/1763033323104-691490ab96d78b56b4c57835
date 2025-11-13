import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { checkPlanLimits } from "../hooks/checkPlanLimits";
import { updateUsage } from "../hooks/updateUsage";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
    defaultColumns: ["email", "name", "school", "role"],
  },
  access: {
    read: tenantAccess,
    create: () => true,
    update: tenantAccess,
    delete: tenantAccess,
  },
  hooks: {
    beforeChange: [checkPlanLimits],
    afterChange: [updateUsage],
    afterDelete: [updateUsage],
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
      required: true,
      unique: true,
    },
    {
      name: "school",
      type: "relationship",
      relationTo: "schools",
      required: true,
      admin: { position: "sidebar" },
    },
    {
      name: "role",
      type: "select",
      options: [
        { label: "Admin", value: "admin" },
        { label: "Editor", value: "editor" },
        { label: "Viewer", value: "viewer" },
      ],
      defaultValue: "editor",
      required: true,
      admin: { position: "sidebar" },
    },
  ],
  timestamps: true,
};
