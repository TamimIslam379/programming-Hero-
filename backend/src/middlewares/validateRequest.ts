import { RequestHandler } from "express";
import { ZodObject } from "zod";

export const validateRequest =
  (zodSchema: ZodObject): RequestHandler =>
  async (req, res, next) => {
    req.body = await zodSchema.parseAsync(req.body);
    next();
  };