import { Request, Response, Router } from "express";

const router = Router();

router.post("/", (req: Request, res: Response) => {
  res.status(501).json({ message: "subjectadder POST not implemented" });
});

router.get("/", (req: Request, res: Response) => {
  res.status(501).json({ message: "subjectadder GET not implemented" });
});

router.delete("/:id", (req: Request, res: Response) => {
  res.status(501).json({ message: "subjectadder DELETE not implemented" });
});

export const subjectRoutes = router;
