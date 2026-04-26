import { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catch-async";
import { sendResponse } from "../../shared/utils/send-response";
import { examsService } from "./exams.service";

export const createOnlineExam = catchAsync(
  async (req: Request, res: Response) => {
    const result = await examsService.createOnline(req.body);
    sendResponse(res, {
      status: 201,
      success: true,
      message: "Online exam created",
      data: result,
    });
  },
);

export const getOnlineExams = catchAsync(
  async (_req: Request, res: Response) => {
    const result = await examsService.getOnline();
    sendResponse(res, {
      status: 200,
      success: true,
      message: "Online exams fetched",
      data: result,
    });
  },
);

export const createExamSuggestion = catchAsync(
  async (req: Request, res: Response) => {
    const result = await examsService.createSuggestion(req.body);
    sendResponse(res, {
      status: 201,
      success: true,
      message: "Suggestion created",
      data: result,
    });
  },
);
