import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// Biela.dev workaround:
const PORT = 3001;
console.log("🛑 Ignoring Biela's PORT =", process.env.PORT);

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Backend server is running",
    port: PORT,
  });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`✅ Backend server running at http://0.0.0.0:${PORT}`);
});
