import express from "express";
import payload from "payload";
import path from "path";
import billingRoutes from "./routes/billing";
import stripeWebhooks from "./routes/stripe-webhooks";
import gocardlessRoutes from "./routes/gocardless";
import gocardlessWebhooks from "./routes/gocardless-webhooks";
import templateRoutes from "./routes/templates";
import aiRoutes from "./routes/ai";

require("dotenv").config();

const app = express();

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

  app.listen(3000, () => {
    console.log("Server listening on port 3000");
  });
};

start();
