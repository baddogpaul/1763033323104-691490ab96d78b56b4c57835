import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { assignTenant } from "../hooks/assignTenant";

const navigationItemFields = [
  {
    name: "title",
    type: "text",
    required: true,
    label: "Navigation Title",
  },
  {
    name: "type",
    type: "select",
    required: true,
    defaultValue: "page",
    options: [
      { label: "Page Link", value: "page" },
      { label: "External Link", value: "external" },
      { label: "File Download", value: "file" },
      { label: "Anchor Link", value: "anchor" },
    ],
    label: "Link Type",
  },
  {
    name: "page",
    type: "relationship",
    relationTo: "pages",
    label: "Page",
    admin: {
      condition: (data, siblingData) => siblingData?.type === "page",
      description: "Select the page to link to",
    },
  },
  {
    name: "url",
    type: "text",
    label: "URL",
    admin: {
      condition: (data, siblingData) => 
        siblingData?.type === "external" || siblingData?.type === "anchor",
      description: "Full URL (e.g., https://example.com) or anchor (e.g., #section)",
    },
  },
  {
    name: "file",
    type: "upload",
    relationTo: "media",
    label: "File",
    admin: {
      condition: (data, siblingData) => siblingData?.type === "file",
      description: "File to download when clicked",
    },
  },
  {
    name: "openInNewTab",
    type: "checkbox",
    defaultValue: false,
    label: "Open in New Tab",
    admin: {
      condition: (data, siblingData) => 
        siblingData?.type === "external" || siblingData?.type === "file",
    },
  },
];

const Navigation: CollectionConfig = {
  slug: "navigation",
  admin: {
    useAsTitle: "name",
    group: "Content",
    defaultColumns: ["name", "location", "school"],
  },
  access: {
    read: tenantAccess,
    create: tenantAccess,
    update: tenantAccess,
    delete: tenantAccess,
  },
  hooks: {
    beforeChange: [
      assignTenant,
      ({ data }) => {
        // Validate navigation items based on type
        if (data.items && Array.isArray(data.items)) {
          data.items.forEach((item: any) => {
            if (item.type === "page" && !item.page) {
              throw new Error(`Navigation item "${item.title}" requires a page selection`);
            }
            if ((item.type === "external" || item.type === "anchor") && !item.url) {
              throw new Error(`Navigation item "${item.title}" requires a URL`);
            }
            if (item.type === "file" && !item.file) {
              throw new Error(`Navigation item "${item.title}" requires a file`);
            }
          });
        }
        return data;
      },
    ],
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
      label: "Navigation Name",
      admin: {
        description: "Internal name for this navigation (e.g., 'Main Header', 'Footer Links')",
      },
    },
    {
      name: "location",
      type: "select",
      required: true,
      options: [
        { label: "Header", value: "header" },
        { label: "Footer", value: "footer" },
      ],
      defaultValue: "header",
      label: "Navigation Location",
      admin: { position: "sidebar" },
    },
    {
      name: "items",
      type: "array",
      label: "Navigation Items",
      required: true,
      minRows: 1,
      fields: [
        ...navigationItemFields,
        {
          name: "children",
          type: "array",
          label: "Dropdown Items",
          admin: {
            description: "Add child items to create a dropdown menu",
          },
          fields: navigationItemFields,
        },
      ],
    },
  ],
  timestamps: true,
};

export default Navigation;
