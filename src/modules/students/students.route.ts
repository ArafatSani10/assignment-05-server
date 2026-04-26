import { Router } from "express";
import { validateSchema } from "../../shared/middlewares/zod-validator.middleware";
import {
  createStudent,
  deleteStudent,
  getAllStudentsAdmin,
 
  getStudents,
 
  updateStudent,
} from "./students.controller";
import { createStudentSchema, updateStudentSchema } from "./students.validator";
import { authorize } from "../../shared/middlewares/authorize.middleware";

const router = Router();


router.get("/all", authorize("ADMIN"), getAllStudentsAdmin);

router.post("/", authorize("USER"), validateSchema(createStudentSchema), createStudent);
router.get("/", authorize("USER"), getStudents); 
router.patch("/:id", authorize("USER", "ADMIN"), validateSchema(updateStudentSchema), updateStudent);
router.delete("/:id", authorize("USER", "ADMIN"), deleteStudent);


// router.post("/:studentId/semesters", authorize("ADMIN"), createSemester);
// router.get("/:studentId/semesters", authorize("ADMIN"), getSemesters);
// router.patch("/subjects/:subjectId", authorize("ADMIN"), updateSubject);
// router.delete("/subjects/:subjectId", authorize("ADMIN"), deleteSubject);


export const studentsRoutes = router;