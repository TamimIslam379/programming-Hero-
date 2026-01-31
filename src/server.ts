import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { Server } from "http";
import app from "./app";

let server: Server | undefined;

const port = process.env.PORT ? Number(process.env.PORT) : 3000;

async function startServer() {
  try {
    const url = process.env.MONGODB_URI;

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
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error);
    console.error("Error starting server:", message);
    process.exit(1);
  }
}

startServer();

// optional: graceful shutdown
process.on("SIGINT", async () => {
  console.log("Shutting down...");
  await mongoose.disconnect();
  server?.close(() => process.exit(0));
});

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
