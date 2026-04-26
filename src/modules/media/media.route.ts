import { Request, Response, Router } from "express";

const router = Router();

router.post("/upload-to-imgbb", (req: Request, res: Response) => {
  res.status(501).json({ message: "upload-to-imgbb not implemented" });
});

export const mediaRoutes = router;
