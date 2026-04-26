import { Router } from "express";
import { createCategory, getCategories } from "./categories.controller";


const router = Router();


router.get("/", getCategories);
router.post("/", createCategory);

export const categoriesRoutes = router;
