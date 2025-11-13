import { CollectionConfig } from "payload/types";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
    group: "Tenants",
  },
  access: {
    read: () => true,
    create: ({ req }) => req.user?.role === "admin",
    update: ({ req, id }) => {
      if (req.user?.role === "admin") return true;
      return req.user?.id === id;
    },
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "Full Name",
    },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      options: [
        { label: "Admin", value: "admin" },
        { label: "School Admin", value: "school_admin" },
        { label: "Editor", value: "editor" },
      ],
      label: "User Role",
    },
    {
      name: "school",
      type: "relationship",
      relationTo: "schools",
      required: true,
      label: "School",
      admin: {
        condition: (data, siblingData, { user }) => user?.role !== "admin",
      },
    },
  ],
  timestamps: true,
};
