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

require("dotenv").config();

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'http://127.0.0.1:3000'],
  credentials: true
}));

app.use(express.json());

const start = async () => {
  try {
    await payload.init({
      secret: process.env.PAYLOAD_SECRET || "YOUR_SECRET_KEY",
      express: app,
      onInit: async () => {
        payload.logger.info(`Payload Admin URL: ${payload.getAdminURL()}`);
      },
    });

    app.get("/api/tenant", async (req, res) => {
      try {
        const domain = req.query.domain as string;
        if (!domain) {
          return res.status(400).json({ error: "Domain parameter is required" });
        }

        const tenants = await payload.find({
          collection: "tenants",
          where: {
            domain: {
              equals: domain,
            },
          },
          limit: 1,
        });

        if (!tenants.docs || tenants.docs.length === 0) {
          return res.status(404).json({ 
            error: "Tenant not found",
            domain: domain 
          });
        }

        const tenant = tenants.docs[0];
        return res.json({
          id: tenant.id,
          slug: tenant.slug,
          name: tenant.name,
          domain: tenant.domain,
          theme: tenant.theme || {},
        });
      } catch (error) {
        console.error("Tenant lookup error:", error);
        return res.status(500).json({ 
          error: "Internal server error",
          message: error.message 
        });
      }
    });

    app.use("/api", billingRoutes);
    app.use("/api", stripeWebhooks);
    app.use("/api", gocardlessRoutes);
    app.use("/api", gocardlessWebhooks);
    app.use("/api", templateRoutes);
    app.use("/api", aiRoutes);

    const PORT = process.env.PORT || 3001;

    app.listen(PORT, () => {
      console.log(`Backend server listening on port ${PORT}`);
      console.log(`API available at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

start();
