import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { assignTenant } from "../hooks/assignTenant";

const Policies: CollectionConfig = {
  slug: "policies",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "category", "school"],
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
      name: "title",
      type: "text",
      required: true,
      label: "Document Title",
    },
    {
      name: "description",
      type: "textarea",
      label: "Description",
    },
    {
      name: "file",
      type: "upload",
      relationTo: "media",
      required: true,
      label: "Document File",
    },
    {
      name: "category",
      type: "select",
      required: true,
      options: [
        { label: "Academic", value: "academic" },
        { label: "Admissions", value: "admissions" },
        { label: "Code of Conduct", value: "conduct" },
        { label: "Safety", value: "safety" },
        { label: "General", value: "general" },
      ],
      label: "Category",
    },
    {
      name: "version",
      type: "text",
      label: "Version",
      defaultValue: "1.0",
    },
    {
      name: "effectiveDate",
      type: "date",
      label: "Effective Date",
    },
    {
      name: "visible",
      type: "checkbox",
      label: "Visible to Public",
      defaultValue: true,
    },
  ],
  timestamps: true,
};

export default Policies;
