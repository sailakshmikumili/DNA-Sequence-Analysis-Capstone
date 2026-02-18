import { type Request, type Response, Router } from "express";
import { getSWPlaceholder } from "../models/SWResult";

const router: Router = Router();

router.get("/status", (req: Request, res: Response) => {
  res.json({ status: "OK" });
});
router.get("/dev/SWResult", (req: Request, res: Response) => {
  res.json({ result: getSWPlaceholder() });
});

export default router;
