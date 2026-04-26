/* eslint-disable @typescript-eslint/no-explicit-any */
import { Request, Response } from "express";
import { catchAsync } from "../../shared/utils/catch-async";
import { sendResponse } from "../../shared/utils/send-response";
import { studentsService } from "./students.service";
import { AppError } from "../../shared/errors/app-error";
import { createStudentSchema } from "./students.validator";

//*  admin
export const getAllStudentsAdmin = catchAsync(async (req: Request, res: Response) => {
  const result = await studentsService.getAll(req.query as any);

  sendResponse(res, {
    status: 200,
    success: true,
    message: "All students fetched",
    data: result,
  });
});

export const createStudent = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  if (!user || !user.id) {
    throw new AppError(401, "User not authenticated!");
  }

  const data = createStudentSchema.parse(req.body);
  const result = await studentsService.create(data, user.id);

  sendResponse(res, {
    status: 201,
    success: true,
    message: "Student created successfully!",
    data: result,
  });
});

export const getStudents = catchAsync(async (req: Request, res: Response) => {
  const user = (req as any).user;

  const result = await studentsService.getAll({
    ...req.query,
    userId: user?.id,
  } as any);

  sendResponse(res, {
    status: 200,
    success: true,
    message: "Students fetched",
    data: result,
  });
});

export const updateStudent = catchAsync(async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  const result = await studentsService.update(id, req.body);
  sendResponse(res, {
    status: 200,
    success: true,
    message: "Student updated",
    data: result,
  });
});

export const deleteStudent = catchAsync(async (req: Request, res: Response) => {
  const id = Array.isArray(req.params.id) ? req.params.id[0] : req.params.id;
  await studentsService.delete(id);
  sendResponse(res, { status: 200, success: true, message: "Student deleted" });
});






// //* Semester
// export const createSemester = catchAsync(async (req: Request, res: Response) => {
//   const studentId = Array.isArray(req.params.studentId) ? req.params.studentId[0] : req.params.studentId;
//   const { number, subjects } = req.body;
//   const result = await studentsService.createSemester(studentId, number, subjects);
//   sendResponse(res, { status: 201, success: true, message: "Semester created", data: result });
// });

// export const getSemesters = catchAsync(async (req: Request, res: Response) => {
//   const studentId = Array.isArray(req.params.studentId) ? req.params.studentId[0] : req.params.studentId;
//   const result = await studentsService.getSemesters(studentId);
//   sendResponse(res, { status: 200, success: true, message: "Semesters fetched", data: result });
// });

// export const updateSubject = catchAsync(async (req: Request, res: Response) => {
//   const subjectId = Array.isArray(req.params.subjectId) ? req.params.subjectId[0] : req.params.subjectId;
//   const result = await studentsService.updateSubject(subjectId, req.body);
//   sendResponse(res, { status: 200, success: true, message: "Subject updated", data: result });
// });

// export const deleteSubject = catchAsync(async (req: Request, res: Response) => {
//   const subjectId = Array.isArray(req.params.subjectId) ? req.params.subjectId[0] : req.params.subjectId;
//   await studentsService.deleteSubject(subjectId);
//   sendResponse(res, { status: 200, success: true, message: "Subject deleted" });
// });