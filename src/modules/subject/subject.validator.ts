import { NextFunction, Request, Response } from "express";

export const validateSubject = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  // TODO: validate subject payload
  return next();
};
