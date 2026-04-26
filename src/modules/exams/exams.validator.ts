import { NextFunction, Request, Response } from "express";

export const validateExam = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  // TODO: add exam validation
  return next();
};
