import { Router } from "express";
import {
  countCourses,
  
  createCourse,
  deleteCourse,
  
  getCourseById,
  
  getCourses,
  updateCourse,
} from "./courses.controller";

const router = Router();

router.get("/", getCourses);
router.get("/count", countCourses); 
router.post("/", createCourse);
router.put("/:id", updateCourse);
router.delete("/:id", deleteCourse);

router.get("/courses/:id", getCourseById);

export const coursesRoutes = router;
