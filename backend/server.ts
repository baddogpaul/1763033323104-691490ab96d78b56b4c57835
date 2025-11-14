import express from "express";
import payload from "payload";
import path from "path";
import cors from "cors";
import billingRoutes from "./routes/billing";
import stripeWebhooks from "./routes/stripe-webhooks";
import gocardlessRoutes from "./routes/gocardless";
import gocardlessWebhooks from "./routes/gocardless-webhooks";
import templateRoutes from "./routes/templates";
import aiRoutes from "./routes/ai";
import getTenantByDomain from "../endpoints/getTenantByDomain";

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", billingRoutes);
app.use("/api", stripeWebhooks);
app.use("/api", gocardlessRoutes);
app.use("/api", gocardlessWebhooks);
app.use("/api", templateRoutes);
app.use("/api", aiRoutes);

const start = async () => {
  await payload.init({
    secret: process.env.PAYLOAD_SECRET || "YOUR_SECRET_KEY",
    express: app,
    onInit: async () => {
      payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`);
    },
  });

  app.get("/api/tenant", getTenantByDomain);

  app.listen(3001, () => {
    console.log("Backend server listening on port 3001");
  });
};

start();
