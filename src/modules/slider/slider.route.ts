import { Router } from "express";
import { createSlider, deleteSlider, getSliders, updateSlider } from "./slider.controller";

const router = Router();
//? TODO implement slider routes
router.post("/add-slider", createSlider);
router.get("/get-slider", getSliders);
router.patch("/:id", updateSlider);
router.delete("/:id", deleteSlider);

export const sliderRoutes = router;