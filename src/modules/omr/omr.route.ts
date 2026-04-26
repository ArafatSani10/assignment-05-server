import { Request, Response, Router } from "express";

const router = Router();

router.post("/", (req: Request, res: Response) => {
  res.status(501).json({ message: "omr POST not implemented" });
});

router.get("/", (req: Request, res: Response) => {
  res.status(501).json({ message: "omr GET not implemented" });
});

router.delete("/:id", (req: Request, res: Response) => {
  res.status(501).json({ message: "omr DELETE not implemented" });
});

export const omrRoutes = router;
