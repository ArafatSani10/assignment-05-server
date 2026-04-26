import { Request, Response, Router } from "express";

const router = Router();

router.get("/generate-pdf/:studentId", (req: Request, res: Response) => {
  res.status(501).json({ message: "generate-pdf not implemented" });
});

router.post("/generate-admit-card", (req: Request, res: Response) => {
  res.status(501).json({ message: "generate-admit-card not implemented" });
});

router.post("/generate-registration-card", (req: Request, res: Response) => {
  res
    .status(501)
    .json({ message: "generate-registration-card not implemented" });
});

router.post("/generate-certificate", (req: Request, res: Response) => {
  res.status(501).json({ message: "generate-certificate not implemented" });
});

router.post("/generate-transcript", (req: Request, res: Response) => {
  res.status(501).json({ message: "generate-transcript not implemented" });
});

router.post("/generate-transcript-one", (req: Request, res: Response) => {
  res.status(501).json({ message: "generate-transcriptOne not implemented" });
});

router.post("/generate-nidcard", (req: Request, res: Response) => {
  res.status(501).json({ message: "generate-NIDCard not implemented" });
});

export const documentsRoutes = router;
