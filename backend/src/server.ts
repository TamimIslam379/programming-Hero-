import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import { Server } from "http";
import app from "./app";
import { string } from "zod";
import { Numeric } from "zod/v4/core/util.cjs";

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

// class User {
//   name: string;
//   email: string;
//   address?: string;

//   constructor(name: string, email: string, address?: string) {
//     this.name = name;
//     this.email = email;
//     this.address = address;
//   }

//   viewData(): void {
//     console.log("I love you samiya islam");
//   }
// }

// class Teacher extends User {
//   courseName: string;

//   constructor(name: string, email: string, courseName: string) {
//     super(name, email);
//     this.courseName = courseName;
//   }
// }
// const teacher = new Teacher("Tamim", "aslkl", "cse");

// class Person {
//   name: string;
//   email: string;

//   constructor(name: string, email: string) {
//     this.name = name;
//     this.email = email;
//   }
// }

// class Teacher extends Person {
//   #course: string;

//   constructor(name: string, email: string, course: string) {
//     super(name, email);
//     this.#course = course;
//   }

//   printDetails(): object {
//     return {
//       name: this.name,
//       email: this.email,
//       course: this.#course,
//     };
//   }
// }

// const Teacher1 = new Teacher("TYamim", "adsfasd", "cse");
// console.log(Teacher1.printDetails())
