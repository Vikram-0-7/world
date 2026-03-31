import { Router, type IRouter } from "express";
import healthRouter from "./health";
import countriesRouter from "./countries";
import openaiRouter from "./openai";

const router: IRouter = Router();

router.use(healthRouter);
router.use(countriesRouter);
router.use(openaiRouter);

export default router;
