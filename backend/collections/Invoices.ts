import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const Invoices: CollectionConfig = {
  slug: "invoices",
  admin: {
    useAsTitle: "invoiceNumber",
    defaultColumns: ["school", "invoiceNumber", "amount", "status", "createdAt"],
    group: "Billing",
  },
  access: {
    read: tenantAccess,
    create: () => true,
    update: () => true,
    delete: tenantAccess,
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
      name: "billing",
      type: "relationship",
      relationTo: "billing",
      required: true,
      admin: { position: "sidebar" },
      label: "Billing Record",
    },
    {
      name: "invoiceNumber",
      type: "text",
      required: true,
      unique: true,
      label: "Invoice Number",
      admin: {
        description: "Unique invoice identifier from Stripe",
      },
    },
    {
      name: "stripeInvoiceId",
      type: "text",
      required: true,
      unique: true,
      label: "Stripe Invoice ID",
      admin: {
        description: "Stripe invoice identifier",
        position: "sidebar",
      },
    },
    {
      name: "amount",
      type: "number",
      required: true,
      label: "Amount",
      admin: {
        description: "Invoice amount in cents",
      },
    },
    {
      name: "currency",
      type: "text",
      required: true,
      defaultValue: "usd",
      label: "Currency",
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "draft",
      options: [
        { label: "Draft", value: "draft" },
        { label: "Open", value: "open" },
        { label: "Paid", value: "paid" },
        { label: "Void", value: "void" },
        { label: "Uncollectible", value: "uncollectible" },
      ],
      label: "Invoice Status",
      admin: { position: "sidebar" },
    },
    {
      name: "periodStart",
      type: "date",
      required: true,
      label: "Billing Period Start",
    },
    {
      name: "periodEnd",
      type: "date",
      required: true,
      label: "Billing Period End",
    },
    {
      name: "paidAt",
      type: "date",
      label: "Paid At",
      admin: {
        description: "When payment was completed",
      },
    },
    {
      name: "invoiceUrl",
      type: "text",
      label: "Invoice URL",
      admin: {
        description: "Hosted invoice URL from Stripe",
      },
    },
    {
      name: "invoicePdf",
      type: "text",
      label: "Invoice PDF URL",
      admin: {
        description: "PDF download URL from Stripe",
      },
    },
  ],
  timestamps: true,
};

export default Invoices;
