import { NextFunction, Request, Response } from "express";

export const validateOmr = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  // TODO: validate OMR payload
  return next();
};
