import { Router } from "express";
import { createStudentMarks, getStudentMarks } from "./marks.controller";

const router = Router();

router.post("/:studentId", createStudentMarks);

router.get("/:studentId", getStudentMarks);

export const marksRoutes = router;