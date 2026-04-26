import { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catch-async";
import { sendResponse } from "../../shared/utils/send-response";
import { omrService } from "./omr.service";

export const createOmr = catchAsync(async (req: Request, res: Response) => {
  const result = await omrService.create(req.body);
  sendResponse(res, {
    status: 201,
    success: true,
    message: "OMR created",
    data: result,
  });
});

export const getOmrs = catchAsync(async (_req: Request, res: Response) => {
  const result = await omrService.getAll();
  sendResponse(res, {
    status: 200,
    success: true,
    message: "OMRs fetched",
    data: result,
  });
});

export const deleteOmr = catchAsync(async (req: Request, res: Response) => {
  await omrService.delete(req.params.id as string);
  sendResponse(res, { status: 200, success: true, message: "OMR deleted" });
});
