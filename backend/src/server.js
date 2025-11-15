import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Use environment port or fallback to 3001
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend server is running",
    port: PORT,
    timestamp: new Date().toISOString()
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

// Error handling middleware
app.use((err, req, res, next) => {
  console.error("Server error:", err);
  res.status(500).json({ error: "Internal server error" });
});

// Start server
const server = app.listen(PORT, () => {
  console.log(`✅ Backend server running on port ${PORT}`);
  console.log(`📍 Health check: http://localhost:${PORT}/api/health`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM signal received: closing HTTP server");
  server.close(() => {
    console.log("HTTP server closed");
  });
});

export default app;
