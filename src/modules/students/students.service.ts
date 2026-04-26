/* eslint-disable @typescript-eslint/no-explicit-any */
import { prisma } from "../../database/prisma";
import { QueryBuilder } from "../../shared/utils/query-builder";
import { generateStudentId, generateUniqueReg, generateUniqueRoll } from "./student-generator";


export const studentsService = {
  create: async (payload: any, userId: string) => {
    const roll = await generateUniqueRoll();
    const regNumber = await generateUniqueReg();
    const studentId = await generateStudentId();

    if (payload.courseId) {
      const courseExist = await prisma.course.findUnique({
        where: { id: payload.courseId },
      });

      if (!courseExist) {
        throw new Error("Invalid Course ID! Course not found.");
      }
    }

    return prisma.student.create({
      data: {
        ...payload,
        roll,
        regNumber,
        studentId,
        userId,
      },
    });
  },
 
 getAll: async (queryParams: any = {}) => {
    const { userId, ...restParams } = queryParams; 

    const qb = new QueryBuilder(prisma.student as any, restParams, {
      searchableFields: ["name", "email"],
      filterableFields: ["roll", "studentId"],
    });

    qb.search()
      .filter()
      .paginate()
      .sort()
      .where({ userId }); 

    return qb.execute();
  },


  update: async (id: string, payload: any) => {
    const exist = await prisma.student.findUnique({ where: { id } });

    if (!exist) {
      throw new Error("Student not found");
    }

    return prisma.student.update({
      where: { id },
      data: payload,
    });
  },


// update: async (id: string, payload: any) => {
//   const exist = await prisma.student.findUnique({ where: { id } });

//   if (!exist) {
//     throw new Error("Student not found");
//   }

//   const { academicRecords, subjects, ...studentData } = payload;

//   return await prisma.$transaction(async (tx) => {
//     return await tx.student.update({
//       where: { id },
//       data: {
//         ...studentData,

    
//         AcademicRecord: { 
//           deleteMany: {},
//           create: academicRecords
//             ?.filter((rec: any) => rec.mark !== "")
//             .map((rec: any) => ({
//               semester: rec.semester,
//               mark: rec.mark.toString(),
//               grade: rec.grade,
//             })),
//         },

        
//         semesters: {
//           deleteMany: {}, 
//           create: {
//             number: 1, 
//             subjects: {
//               create: subjects?.map((sub: any) => ({
//                 name: sub.name,
//                 subjectCode: sub.subjectCode || "",
//                 grade: sub.grade || "",
//                 cgpa: sub.cgpa ? parseFloat(sub.cgpa) : null,
//               })),
//             },
//           },
//         },
//       },
//       include: {
//         AcademicRecord: true,
//         semesters: {
//           include: { subjects: true }
//         },
//       },
//     });
//   });
// },

  delete: async (id: string) => {
    const exist = await prisma.student.findUnique({ where: { id } });

    if (!exist) {
      throw new Error("Student not found");
    }

    return prisma.student.delete({
      where: { id },
    });
  },
}




//   //* Semester
//   createSemester: async (studentId: string, number: number, subjects: any[]) => {
//   const exist = await prisma.student.findUnique({ where: { id: studentId } });
//   if (!exist) throw new Error("Student not found");

//   return prisma.semester.create({
//     data: {
//       number,
//       studentId,
//       subjects: {
//         create: subjects.map((s) => ({
//           name: s.name,
//           subjectCode: s.subjectCode,
//           credit: s.credit ? parseFloat(s.credit) : null,
//           grade: s.grade,
//           cgpa: s.cgpa ? parseFloat(s.cgpa) : null,
//         })),
//       },
//     },
//     include: { subjects: true },
//   });
// },

// getSemesters: async (studentId: string) => {
//   return prisma.semester.findMany({
//     where: { studentId },
//     include: { subjects: true },
//     orderBy: { number: "asc" },
//   });
// },

// updateSubject: async (subjectId: string, data: any) => {
//   return prisma.subject.update({
//     where: { id: subjectId },
//     data: {
//       name: data.name,
//       subjectCode: data.subjectCode,
//       credit: data.credit ? parseFloat(data.credit) : null,
//       grade: data.grade,
//       cgpa: data.cgpa ? parseFloat(data.cgpa) : null,
//     },
//   });
// },

// deleteSubject: async (subjectId: string) => {
//   return prisma.subject.delete({ where: { id: subjectId } });
// },
