import { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catch-async";
import { sendResponse } from "../../shared/utils/send-response";
import { mediaService } from "./media.service";

export const uploadToImgbb = catchAsync(async (req: Request, res: Response) => {
  const result = await mediaService.upload(req.body);
  sendResponse(res, {
    status: 201,
    success: true,
    message: "Uploaded",
    data: result,
  });
});
