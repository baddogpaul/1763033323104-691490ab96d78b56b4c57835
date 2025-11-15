import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Hardcode dev port to avoid Biela forcing PORT=443
const PORT = 3001;
console.log("🛑 Ignoring Biela's PORT =", process.env.PORT);

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend server is running",
    port: PORT,
    timestamp: new Date().toISOString(),
  });
});

// Tenant lookup endpoint (this is what middleware expects: /api/tenant?domain=...)
app.get("/api/tenant", (req, res) => {
  const domain = req.query.domain;

  const tenants = {
    "localhost:3000": {
      id: "school1",
      slug: "school1",
      theme: {},
    },
    // You can tweak this to match your actual preview host later
    "webcv-prod-222383.biela.dev": {
      id: "demo",
      slug: "demo-school",
      theme: {},
    },
  };

  if (!domain) {
    return res.status(400).json({ error: "domain is required" });
  }

  const tenant = tenants[domain];

  if (!tenant) {
    return res.status(404).json({ error: "Tenant not found", domain });
  }

  res.json(tenant);
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Backend server running at http://0.0.0.0:${PORT}`);
});