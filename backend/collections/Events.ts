import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";
import { assignTenant } from "../hooks/assignTenant";

const Events: CollectionConfig = {
  slug: "events",
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "startDate", "school"],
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
      label: "Event Title",
    },
    {
      name: "description",
      type: "richText",
      label: "Description",
    },
    {
      name: "startDate",
      type: "date",
      required: true,
      label: "Start Date & Time",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
      },
    },
    {
      name: "endDate",
      type: "date",
      label: "End Date & Time",
      admin: {
        date: {
          pickerAppearance: "dayAndTime",
        },
      },
    },
    {
      name: "location",
      type: "text",
      label: "Location",
    },
    {
      name: "image",
      type: "upload",
      relationTo: "media",
      label: "Event Image",
    },
    {
      name: "category",
      type: "select",
      options: [
        { label: "Academic", value: "academic" },
        { label: "Sports", value: "sports" },
        { label: "Arts", value: "arts" },
        { label: "Community", value: "community" },
        { label: "Other", value: "other" },
      ],
      label: "Category",
    },
  ],
  timestamps: true,
};

export default Events;
