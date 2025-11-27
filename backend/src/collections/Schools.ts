import { CollectionConfig } from "payload/types";

export const Schools: CollectionConfig = {
  slug: "schools",
  admin: {
    useAsTitle: "name",
    group: "Tenants",
  },
  access: {
    // Platform admins and school admins can read schools
    read: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "admin") return true;

      // School admins can see their own school
      const schoolId = req.user.school?.id || req.user.school;
      return {
        id: {
          equals: schoolId,
        },
      };
    },
    // Only platform admins can create schools
    create: ({ req }) => req.user?.role === "admin",
    // Platform admins have full access, school admins can update their own school
    update: ({ req }) => {
      if (!req.user) return false;
      if (req.user.role === "admin") return true;

      // School admins can update their own school
      if (req.user.role === "school_admin") {
        const schoolId = req.user.school?.id || req.user.school;
        return {
          id: {
            equals: schoolId,
          },
        };
      }

      return false;
    },
    // Only platform admins can delete schools
    delete: ({ req }) => req.user?.role === "admin",
  },
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
      label: "School Name",
    },
    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
      label: "URL Slug",
      admin: {
        description: "URL-safe identifier (e.g., 'greenwood-high')",
      },
    },
    {
      name: "domain",
      type: "text",
      required: true,
      unique: true,
      label: "Primary Domain",
      admin: {
        description: "Full domain (e.g., 'greenwood.edu')",
      },
    },
    {
      name: "theme",
      type: "relationship",
      relationTo: "themes",
      label: "Active Theme",
    },
    {
      name: "logo",
      type: "upload",
      relationTo: "media",
      label: "School Logo",
    },
    {
      name: "admins",
      type: "relationship",
      relationTo: "users",
      hasMany: true,
      label: "School Administrators",
    },
  ],
  timestamps: true,
};
