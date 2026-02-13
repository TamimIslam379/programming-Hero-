import { Request, Response, NextFunction } from "express";

export const globalErrHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  res.status(500).json({
    err,
    stack: process.env.NODE_ENV === "DEVELOPMENT" ? err.stack : null,
    success: false,
    message: `Something went wrong ${err.message}`,
  });
};
