import { CollectionConfig } from "payload/types";
import { tenantAccess } from "../access/tenantAccess";

const Billing: CollectionConfig = {
  slug: "billing",
  admin: {
    useAsTitle: "school",
    defaultColumns: ["school", "plan", "status", "provider", "renewalDate"],
    group: "Billing",
  },
  access: {
    read: tenantAccess,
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
      unique: true,
      admin: { position: "sidebar" },
      label: "School",
    },
    {
      name: "plan",
      type: "select",
      required: true,
      defaultValue: "free",
      options: [
        { label: "Free (Demo)", value: "free" },
        { label: "Basic School", value: "basic" },
        { label: "Premium School", value: "premium" },
      ],
      label: "Subscription Plan",
    },
    {
      name: "status",
      type: "select",
      required: true,
      defaultValue: "active",
      options: [
        { label: "Active", value: "active" },
        { label: "Trialing", value: "trialing" },
        { label: "Past Due", value: "past_due" },
        { label: "Canceled", value: "canceled" },
        { label: "Incomplete", value: "incomplete" },
        { label: "Pending Mandate", value: "pending_mandate" },
      ],
      label: "Subscription Status",
      admin: { position: "sidebar" },
    },
    {
      name: "provider",
      type: "select",
      required: true,
      defaultValue: "stripe",
      options: [
        { label: "Stripe", value: "stripe" },
        { label: "GoCardless", value: "gocardless" },
      ],
      label: "Payment Provider",
      admin: { position: "sidebar" },
    },
    {
      name: "paymentMethod",
      type: "select",
      options: [
        { label: "Credit Card", value: "card" },
        { label: "Direct Debit", value: "direct_debit" },
      ],
      label: "Payment Method",
      admin: { position: "sidebar" },
    },
    {
      name: "stripeCustomerId",
      type: "text",
      label: "Stripe Customer ID",
      admin: {
        description: "Unique Stripe customer identifier",
        position: "sidebar",
      },
    },
    {
      name: "stripeSubscriptionId",
      type: "text",
      label: "Stripe Subscription ID",
      admin: {
        description: "Active Stripe subscription identifier",
        position: "sidebar",
      },
    },
    {
      name: "gcCustomerId",
      type: "text",
      label: "GoCardless Customer ID",
      admin: {
        description: "Unique GoCardless customer identifier",
        position: "sidebar",
      },
    },
    {
      name: "gcMandateId",
      type: "text",
      label: "GoCardless Mandate ID",
      admin: {
        description: "Direct Debit mandate identifier",
        position: "sidebar",
      },
    },
    {
      name: "gcSubscriptionId",
      type: "text",
      label: "GoCardless Subscription ID",
      admin: {
        description: "Active GoCardless subscription identifier",
        position: "sidebar",
      },
    },
    {
      name: "mandateStatus",
      type: "select",
      options: [
        { label: "Pending", value: "pending" },
        { label: "Active", value: "active" },
        { label: "Failed", value: "failed" },
        { label: "Cancelled", value: "cancelled" },
      ],
      label: "Mandate Status",
      admin: {
        description: "Direct Debit mandate approval status",
      },
    },
    {
      name: "renewalDate",
      type: "date",
      label: "Renewal Date",
      admin: {
        description: "Next billing date for subscription",
      },
    },
    {
      name: "trialEndsAt",
      type: "date",
      label: "Trial End Date",
      admin: {
        description: "When trial period expires",
      },
    },
    {
      name: "limits",
      type: "group",
      label: "Plan Limits",
      fields: [
        {
          name: "maxPages",
          type: "number",
          defaultValue: 10,
          label: "Maximum Pages",
          admin: {
            description: "Maximum number of pages allowed",
          },
        },
        {
          name: "maxMedia",
          type: "number",
          defaultValue: 100,
          label: "Maximum Media Files",
          admin: {
            description: "Maximum number of media files (MB)",
          },
        },
        {
          name: "maxUsers",
          type: "number",
          defaultValue: 3,
          label: "Maximum Users",
          admin: {
            description: "Maximum number of users/editors",
          },
        },
        {
          name: "analyticsEnabled",
          type: "checkbox",
          defaultValue: false,
          label: "Analytics Enabled",
          admin: {
            description: "Premium analytics access",
          },
        },
        {
          name: "eventsEnabled",
          type: "checkbox",
          defaultValue: false,
          label: "Events Calendar Enabled",
          admin: {
            description: "Premium events calendar feature",
          },
        },
        {
          name: "premiumTemplatesEnabled",
          type: "checkbox",
          defaultValue: false,
          label: "Premium Templates",
          admin: {
            description: "Access to premium design templates",
          },
        },
        {
          name: "aiAssistantsEnabled",
          type: "checkbox",
          defaultValue: false,
          label: "AI Assistants",
          admin: {
            description: "Access to AI-powered content generation and optimization",
          },
        },
      ],
    },
    {
      name: "usage",
      type: "group",
      label: "Current Usage",
      fields: [
        {
          name: "currentPages",
          type: "number",
          defaultValue: 0,
          label: "Current Pages",
        },
        {
          name: "currentMedia",
          type: "number",
          defaultValue: 0,
          label: "Current Media (MB)",
        },
        {
          name: "currentUsers",
          type: "number",
          defaultValue: 0,
          label: "Current Users",
        },
      ],
    },
  ],
  timestamps: true,
};

export default Billing;
