import { Router } from "express";
import { authRoutes } from "../modules/auth/auth.route";
import { coursesRoutes } from "../modules/courses/courses.route";
import { documentsRoutes } from "../modules/documents/documents.route";
import { examsRoutes } from "../modules/exams/exams.route";
import { mediaRoutes } from "../modules/media/media.route";
import { noticeRoutes } from "../modules/notice/notice.route";
import { omrRoutes } from "../modules/omr/omr.route";
import { sliderRoutes } from "../modules/slider/slider.route";
import { studentsRoutes } from "../modules/students/students.route";
import { subjectRoutes } from "../modules/subject/subject.route";
import { testimonialsRoutes } from "../modules/testimonials/testimonials.route";
import { instructorsRoutes } from "../modules/Instructors/Instructors.route";
import { successStudentsRoutes } from "../modules/successstudents/successStudents.route";
import { contactRoutes } from "../modules/contact/contact.route";
import { categoriesRoutes } from "../modules/categories/categories.route";
import { userRoutes } from "../modules/user/user.route";
import { marksRoutes } from "../modules/marks/mark.routes";


const router = Router();

// existing modules
router.use("/noticed", noticeRoutes);
router.use("/subjectadder", subjectRoutes);
router.use("/documents", documentsRoutes);
router.use("/omr", omrRoutes);
router.use("/media", mediaRoutes);
router.use("/exams", examsRoutes);

//? TODO: add new module routes here
router.use("/auth", authRoutes);

router.use("/slider", sliderRoutes);
router.use("/users", userRoutes);
router.use("/courses", coursesRoutes);
router.use("/categories", categoriesRoutes);
router.use("/students", studentsRoutes);
router.use("/testimonials", testimonialsRoutes);
router.use("/instructors", instructorsRoutes);
router.use("/successStudents", successStudentsRoutes);
router.use("/contact", contactRoutes);
router.use("/marks", marksRoutes);





export const apiRoutes = router;
