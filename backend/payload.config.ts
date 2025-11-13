import { buildConfig } from "payload/config";
import path from "path";
import Users from "./collections/Users";
import Schools from "./collections/Schools";
import Pages from "./collections/Pages";
import Media from "./collections/Media";
import Themes from "./collections/Themes";
import Navigation from "./collections/Navigation";
import Staff from "./collections/Staff";
import News from "./collections/News";
import Events from "./collections/Events";
import Policies from "./collections/Policies";
import Settings from "./collections/Settings";
import Billing from "./collections/Billing";
import Invoices from "./collections/Invoices";
import Templates from "./collections/Templates";

export default buildConfig({
  serverURL: process.env.PAYLOAD_PUBLIC_URL || "http://localhost:3000",
  admin: {
    user: Users.slug,
  },
  collections: [
    Users,
    Schools,
    Pages,
    Media,
    Themes,
    Navigation,
    Staff,
    News,
    Events,
    Policies,
    Settings,
    Billing,
    Invoices,
    Templates,
  ],
  typescript: {
    outputFile: path.resolve(__dirname, "payload-types.ts"),
  },
  graphQL: {
    schemaOutputFile: path.resolve(__dirname, "generated-schema.graphql"),
  },
});
