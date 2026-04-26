import { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catch-async";
import { sendResponse } from "../../shared/utils/send-response";
import { documentsService } from "./documents.service";

export const generatePdf = catchAsync(async (req: Request, res: Response) => {
  const studentId = Array.isArray(req.params.studentId) ? req.params.studentId[0] : req.params.studentId;
  const result = await documentsService.generatePdf(studentId);
  sendResponse(res, {
    status: 200,
    success: true,
    message: "PDF generated",
    data: result,
  });
});

export const generateAdmitCard = catchAsync(
  async (req: Request, res: Response) => {
    const result = await documentsService.generateAdmitCard(req.body);
    sendResponse(res, {
      status: 200,
      success: true,
      message: "Admit card generated",
      data: result,
    });
  },
);

export const generateRegistrationCard = catchAsync(
  async (req: Request, res: Response) => {
    const result = await documentsService.generateRegistrationCard(req.body);
    sendResponse(res, {
      status: 200,
      success: true,
      message: "Registration card generated",
      data: result,
    });
  },
);

export const generateCertificate = catchAsync(
  async (req: Request, res: Response) => {
    const result = await documentsService.generateCertificate(req.body);
    sendResponse(res, {
      status: 200,
      success: true,
      message: "Certificate generated",
      data: result,
    });
  },
);

export const generateTranscript = catchAsync(
  async (req: Request, res: Response) => {
    const result = await documentsService.generateTranscript(req.body);
    sendResponse(res, {
      status: 200,
      success: true,
      message: "Transcript generated",
      data: result,
    });
  },
);
