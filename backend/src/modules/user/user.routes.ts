import { NextFunction, Router } from "express";
import { UserController } from "./user.controller";
import type { RequestHandler } from "express";
import { ZodObject, z } from "zod";
import { createUserZodSchema } from "./user.validation";
import { validateRequest } from "../../middlewares/validateRequest";

const userRoutes = Router();

userRoutes.post(
  "/register",
  validateRequest(createUserZodSchema),
  UserController.userCreate,
);

export default userRoutes;
