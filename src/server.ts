import dotenv from "dotenv";
dotenv.config();

import { Server } from "http";
import express from "express";
import mongoose from "mongoose";

let server: Server | undefined;

const app = express();
const port = process.env.PORT || 3000;

async function startServer() {
  try {
    let url = process.env.MONGODB_URI;

    if (!url) {
      throw new Error("MONGODB_URI is not defined in environment variables");
    }

    await mongoose.connect(url);
    mongoose.connection.on("disconnected", () => {
      console.log("MongoDB disconnected. Attempting to reconnect...");
    });

    console.log("Connected to MongoDB");

    server = app.listen(port, () => {
      console.log(`Server is running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Error starting server:", error);
  }
}

startServer();

process.on("SIGINT", () => {
  if (server)
    return server.close(() => {
      console.log("Server closed due to SIGINT");

      process.exit(1);
    });
  process.exit(1);
});

process.on("SIGTERM", () => {
  if (server)
    return server.close(() => {
      console.log("Server closed due to SIGTERM");
      process.exit(1);
    });
  process.exit(1);
});

process.on("unhandledRejection", () => {
  if (server)
    return server.close(() => {
      console.log("Unhandled rejection occurred. Server is closing.");

      process.exit(1);
    });
  process.exit(1); 
});

process.on("uncaughtException", () => {
  if (server)
    return server.close(() => {
      console.log("Uncaught exception occurred. Server is closing.");

      process.exit(1);
    });
  process.exit(1);
});
