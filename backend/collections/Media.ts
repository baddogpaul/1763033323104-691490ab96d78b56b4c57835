import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { checkPlanLimits } from "../hooks/checkPlanLimits";
import { updateUsage } from "../hooks/updateUsage";

export const Media: CollectionConfig = {
  slug: "media",
  upload: {
    staticURL: "/media",
    staticDir: "media",
    imageSizes: [
      {
        name: "thumbnail",
        width: 400,
        height: 300,
        position: "centre",
      },
      {
        name: "card",
        width: 768,
        height: 1024,
        position: "centre",
      },
      {
        name: "tablet",
        width: 1024,
        height: undefined,
        position: "centre",
      },
    ],
    adminThumbnail: "thumbnail",
    mimeTypes: ["image/*"],
  },
  hooks: {
    beforeChange: [checkPlanLimits],
    afterChange: [updateUsage],
    afterDelete: [updateUsage],
  },
  access: {
    read: () => true,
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
    },
    {
      name: "alt",
      type: "text",
    },
  ],
};
