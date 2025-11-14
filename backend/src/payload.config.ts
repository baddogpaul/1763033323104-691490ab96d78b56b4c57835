import { buildConfig } from "payload/config";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { slateEditor } from "@payloadcms/richtext-slate";
import path from "path";

export default buildConfig({
  admin: {
    user: "users",
  },
  collections: [
    {
      slug: "users",
      auth: true,
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
        },
      ],
    },
    {
      slug: "tenants",
      admin: {
        useAsTitle: "name",
      },
      fields: [
        {
          name: "name",
          type: "text",
          required: true,
        },
        {
          name: "slug",
          type: "text",
          required: true,
          unique: true,
        },
        {
          name: "domain",
          type: "text",
          required: true,
          unique: true,
        },
        {
          name: "theme",
          type: "json",
        },
        {
          name: "subscriptionTier",
          type: "select",
          options: [
            { label: "Free", value: "free" },
            { label: "Basic", value: "basic" },
            { label: "Pro", value: "pro" },
            { label: "Enterprise", value: "enterprise" },
          ],
          defaultValue: "free",
        },
      ],
    },
  ],
  editor: slateEditor({}),
  secret: process.env.PAYLOAD_SECRET || "YOUR_SECRET_KEY",
  typescript: {
    outputFile: path.resolve(__dirname, "payload-types.ts"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI,
    },
  }),
});
