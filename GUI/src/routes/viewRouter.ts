import { type Request, type Response, Router } from "express";

const router: Router = Router();

router.get("/about", (req: Request, res: Response) => {
  res.render("about");
});

export default router;
