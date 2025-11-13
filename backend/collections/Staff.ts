import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { assignTenant } from "../hooks/assignTenant";

const Staff: CollectionConfig = {
  slug: "staff",
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "role", "school"],
    group: "Content",
  },
  access: {
    read: tenantAccess,
    create: tenantAccess,
    update: tenantAccess,
    delete: tenantAccess,
  },
  hooks: {
    beforeChange: [assignTenant],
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
      name: "name",
      type: "text",
      required: true,
      label: "Full Name",
    },
    {
      name: "role",
      type: "text",
      required: true,
      label: "Position/Role",
    },
    {
      name: "email",
      type: "email",
      label: "Email Address",
    },
    {
      name: "phone",
      type: "text",
      label: "Phone Number",
    },
    {
      name: "bio",
      type: "textarea",
      label: "Biography",
    },
    {
      name: "photo",
      type: "upload",
      relationTo: "media",
      label: "Profile Photo",
    },
    {
      name: "order",
      type: "number",
      label: "Display Order",
      defaultValue: 0,
    },
  ],
  timestamps: true,
};

export default Staff;
