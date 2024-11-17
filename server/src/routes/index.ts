import { Router, Request, Response } from "express";

const router: Router = Router();

import jobsRouter from "./jobs";

router.use("/jobs", jobsRouter);

router.get("/", (req: Request, res: Response) => {
	res.send("OK");
});

export default router;
