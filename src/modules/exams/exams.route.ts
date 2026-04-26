import { Request, Response, Router } from "express";

const router = Router();

router.post("/online", (req: Request, res: Response) => {
  res.status(501).json({ message: "online exam POST not implemented" });
});

router.get("/online", (req: Request, res: Response) => {
  res.status(501).json({ message: "online exam GET not implemented" });
});

router.post("/suggestion", (req: Request, res: Response) => {
  res.status(501).json({ message: "exam suggestion POST not implemented" });
});

export const examsRoutes = router;
