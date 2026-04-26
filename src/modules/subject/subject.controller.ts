import { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catch-async";
import { sendResponse } from "../../shared/utils/send-response";
import { subjectService } from "./subject.service";

export const createSubject = catchAsync(async (req: Request, res: Response) => {
  const result = await subjectService.create(req.body);
  sendResponse(res, {
    status: 201,
    success: true,
    message: "Subject created",
    data: result,
  });
});

export const getSubjects = catchAsync(async (_req: Request, res: Response) => {
  const result = await subjectService.getAll();
  sendResponse(res, {
    status: 200,
    success: true,
    message: "Subjects fetched",
    data: result,
  });
});

export const deleteSubject = catchAsync(async (req: Request, res: Response) => {
  await subjectService.delete(req.params.id as string);
  sendResponse(res, { status: 200, success: true, message: "Subject deleted" });
});
