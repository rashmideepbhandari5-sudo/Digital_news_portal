import express from "express";

import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { ensureDatabase, testConnection } from "./src/config/db.js";
import { initDb } from "./src/config/initDb.js";
import cookieParser from "cookie-parser";
import authRoutes from "./src/routes/authRoutes.js";
const app = express();

const PORT = 8000;

app.use(express.json()); // middle ware =check garxa mess or json lai ani balla body ma send garxa

app.use("/api/auth", authRoutes);
app.use(logger);
app.use(cookieParser());
app.get("/", (req, res) => {
  res.send("backend says hello");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "class",
    version: "1.0.1",
  });
});

app.use(notFound);
app.use(errorHandler);

// app.listen(PORT, () => {
//   console.log(`Server started on ${PORT}`);
// });

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server started on ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
  }
}

start();
