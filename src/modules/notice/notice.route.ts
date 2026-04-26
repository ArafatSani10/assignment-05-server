import { Request, Response, Router } from "express";

const router = Router();

router.post("/", (req: Request, res: Response) => {
  res.status(501).json({ message: "noticeadd POST not implemented" });
});

router.get("/", (req: Request, res: Response) => {
  res.status(501).json({ message: "noticeadd GET not implemented" });
});

router.delete("/:id", (req: Request, res: Response) => {
  res.status(501).json({ message: "noticeadd DELETE not implemented" });
});

export const noticeRoutes = router;
