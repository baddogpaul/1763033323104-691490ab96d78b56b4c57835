import { buildConfig } from "payload/config";
import { postgresAdapter } from "@payloadcms/db-postgres";
import { slateEditor } from "@payloadcms/richtext-slate";
import path from "path";
import { Schools } from "./collections/Schools";
import { Users } from "./collections/Users";
import { Pages } from "./collections/Pages";
import { Themes } from "./collections/Themes";
import { Media } from "./collections/Media";
import { getAllBlockSchemas } from "./blocks/registry";
import Billing from "../collections/Billing";
import Invoices from "../collections/Invoices";
import resolveTenant from "./endpoints/resolveTenant";
import publish from "./endpoints/publish";

export default buildConfig({
  serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || "http://localhost:3000",
  admin: {
    user: Users.slug,
  },
  editor: slateEditor({}),
  collections: [
    Schools,
    Users,
    {
      ...Pages,
      fields: Pages.fields.map((field) => {
        if (field.name === "blocks") {
          return {
            ...field,
            blocks: getAllBlockSchemas(),
          };
        }
        return field;
      }),
    },
    Themes,
    Billing,
    Invoices,
    Media,
  ],
  typescript: {
    outputFile: path.resolve(__dirname, "payload-types.ts"),
  },
  graphQL: {
    schemaOutputFile: path.resolve(__dirname, "generated-schema.graphql"),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || "postgresql://localhost/schoolcms",
    },
  }),
  endpoints: [
    {
      path: "/resolve-tenant",
      method: "post",
      handler: resolveTenant,
    },
    {
      path: "/publish",
      method: "post",
      handler: publish,
    },
  ],
});
