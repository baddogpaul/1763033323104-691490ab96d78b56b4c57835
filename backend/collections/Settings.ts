import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { assignTenant } from "../hooks/assignTenant";

const Settings: CollectionConfig = {
  slug: "settings",
  admin: {
    useAsTitle: "name",
    group: "Configuration",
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
      unique: true,
      label: "School",
    },
    {
      name: "name",
      type: "text",
      defaultValue: "School Settings",
      admin: { hidden: true },
    },
    {
      name: "contact",
      type: "group",
      label: "Contact Information",
      fields: [
        {
          name: "phone",
          type: "text",
          label: "Phone Number",
        },
        {
          name: "email",
          type: "email",
          label: "Email Address",
        },
        {
          name: "address",
          type: "textarea",
          label: "Physical Address",
        },
      ],
    },
    {
      name: "footer",
      type: "group",
      label: "Footer Settings",
      fields: [
        {
          name: "copyright",
          type: "text",
          label: "Copyright Text",
        },
        {
          name: "socialLinks",
          type: "array",
          label: "Social Media Links",
          fields: [
            {
              name: "platform",
              type: "select",
              options: [
                { label: "Facebook", value: "facebook" },
                { label: "Twitter", value: "twitter" },
                { label: "Instagram", value: "instagram" },
                { label: "LinkedIn", value: "linkedin" },
                { label: "YouTube", value: "youtube" },
              ],
            },
            {
              name: "url",
              type: "text",
              label: "URL",
            },
          ],
        },
      ],
    },
    {
      name: "accessibility",
      type: "group",
      label: "Accessibility Settings",
      fields: [
        {
          name: "highContrast",
          type: "checkbox",
          label: "Enable High Contrast Mode",
          defaultValue: false,
        },
        {
          name: "textToSpeech",
          type: "checkbox",
          label: "Enable Text-to-Speech",
          defaultValue: false,
        },
        {
          name: "keyboardNavigation",
          type: "checkbox",
          label: "Enhanced Keyboard Navigation",
          defaultValue: true,
        },
        {
          name: "largeText",
          type: "checkbox",
          label: "Large Text Option",
          defaultValue: false,
        },
      ],
    },
  ],
  timestamps: true,
};

export default Settings;
