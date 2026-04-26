import { NextFunction, Request, Response } from "express";

export const validateGenerate = (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  //? TODO: validate request body/params
  return next();
};
