import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Biela.dev workaround for port binding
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
  });
});

// Tenant lookup endpoint (mock data)
app.get("/api/tenants/:domain", (req, res) => {
  const { domain } = req.params;
  const tenants = {
    "school1.localhost": {
      id: "school1",
      name: "School One",
      slug: "school1",
      domain: "school1.localhost"
    },
    "school2.localhost": {
      id: "school2",
      name: "School Two",
      slug: "school2",
      domain: "school2.localhost"
    }
  };

  const tenant = tenants[domain];
  if (tenant) {
    res.json(tenant);
  } else {
    res.status(404).json({ error: "Tenant not found" });
  }
});

// Page lookup endpoint (mock data)
app.get("/api/tenants/:tenant/pages/:slug", (req, res) => {
  const { tenant, slug } = req.params;
  res.json({
    id: "1",
    slug,
    tenant,
    title: `Page: ${slug}`,
    content: {
      blocks: []
    }
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Backend server running at http://0.0.0.0:${PORT}`);
});
