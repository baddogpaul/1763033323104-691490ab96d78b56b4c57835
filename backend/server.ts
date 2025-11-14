import express from "express";
import payload from "payload";
import dotenv from "dotenv";
import cors from "cors";
import getTenantByDomain from "./endpoints/getTenantByDomain";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const start = async () => {
  await payload.init({
    secret: process.env.PAYLOAD_SECRET || "your-secret-here",
    express: app,
    onInit: async () => {
      payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`);
    },
  });

  // Register custom tenant endpoint
  app.get("/api/tenant", getTenantByDomain);

  app.listen(3000, () => {
    console.log("Backend server listening on port 3000");
  });
};

start();
