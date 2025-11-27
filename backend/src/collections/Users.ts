import { CollectionConfig } from "payload/types";

export const Users: CollectionConfig = {
  slug: "users",
  auth: true,
  admin: {
    useAsTitle: "email",
    group: "Tenants",
  },
  access: {
    // Users can only see users from their own school (unless platform admin)
    read: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "admin") return true;

      const schoolId = req.user.school?.id || req.user.school;
      return {
        school: {
          equals: schoolId,
        },
      };
    },
    // Only admins and school admins can create users
    create: ({ req }) => {
      const userRole = req.user?.role;
      return userRole === "admin" || userRole === "school_admin";
    },
    // Users can update themselves, school admins can update users in their school
    update: ({ req, id }) => {
      if (!req.user) return false;
      if (req.user.role === "admin") return true;
      if (req.user.id === id) return true;

      // School admins can update users in their school
      if (req.user.role === "school_admin") {
        return {
          school: {
            equals: req.user.school?.id || req.user.school,
          },
        };
      }

      return false;
    },
    // Only admins and school admins can delete users
    delete: ({ req }) => {
      const userRole = req.user?.role;
      return userRole === "admin" || userRole === "school_admin";
    },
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
      defaultValue: "teacher",
      options: [
        { label: "Platform Admin", value: "admin" },
        { label: "School Admin", value: "school_admin" },
        { label: "Teacher", value: "teacher" },
        { label: "Parent", value: "parent" },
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
