import { NextFunction, Request, Response } from "express";

export const validateUpload = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  // TODO: validate file payload
  return next();
};
