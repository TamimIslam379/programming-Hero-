import type { RequestHandler } from "express";
import { z } from "zod";

export const createUserZodSchema = z.object({
    name: z.string().min(1, { message: "Name is required" }),
    email: z.email(),
    password: z
      .string({ message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters long" })
      .regex(/[A-Z]/, { message: "Must contain at least one uppercase letter" })
      .regex(/[a-z]/, { message: "Must contain at least one lowercase letter" })
      .regex(/\d/, { message: "Must contain at least one number" })
      .regex(/[^A-Za-z0-9]/, {
        message: "Must contain at least one special character",
      }),
    phone: z
      .string({ message: "Phone number is required" })
      .regex(/^(?:\+880|880|0)1[3-9]\d{8}$/, {
        message: "Invalid Bangladeshi phone number",
      })
      .optional(),
    address: z
      .string({ message: "Address must be string." })
      .max(200, { message: "Address can't exceed 200 words" })
      .optional(),
  });