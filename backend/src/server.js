require("dotenv").config();

const cors = require("cors");
const express = require("express");

const authRoutes = require("./routes/auth.routes");
const maquinasRoutes = require("./routes/maquinas.routes");
const materialesRoutes = require("./routes/materiales.routes");
const troquelesRoutes = require("./routes/troqueles.routes");
const consumosRoutes = require("./routes/consumos.routes");
const tiemposRoutes = require("./routes/tiempos.routes");
const bibliacoRoutes = require("./routes/bibliaco.routes");
const { verifyToken } = require("./middleware/auth");

const db = require("../config/db");

const app = express();

const port = Number(process.env.PORT) || 4000;
const allowedOrigins = (process.env.FRONTEND_ORIGIN
  ? process.env.FRONTEND_ORIGIN.split(",")
  :  [
    "http://localhost:5173",
    "http://localhost:3000",
    "http://localhost:3001",
    "http://127.0.0.1:5173",
    "http://127.0.0.1:3000",
    "http://127.0.0.1:3001",
    "http://192.168.0.17:3000"

  ]
  
)
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin) return callback(null, true);
      return callback(null, allowedOrigins.includes(origin));
    },
  }),
);
app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/maquinas", verifyToken, maquinasRoutes);
app.use("/api/materiales", verifyToken, materialesRoutes);
app.use("/api/troqueles", verifyToken, troquelesRoutes);
app.use("/api/consumos", verifyToken, consumosRoutes);
app.use("/api/tiempos", verifyToken, tiemposRoutes);
app.use("/api/bibliaco", verifyToken, bibliacoRoutes);

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "gestion-troqueles-backend",
    time: new Date().toISOString(),
  });
});

app.get("/api/test-db", async (_req, res) => {
  try {
    await db.query("SELECT 1");
    res.send("DB OK");
  } catch (error) {
    console.error("DB connection test failed:", error);
    res.status(500).json({ ok: false, message: "DB ERROR" });
  }
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Backend running on port ${port}`);
});

