import { Router, type IRouter } from "express";
import healthRouter from "./health";
import countriesRouter from "./countries";
import openaiRouter from "./openai";
import analyticsRouter from "./analytics";
import suggestionsRouter from "./suggestions";

const router: IRouter = Router();

router.use(healthRouter);
router.use(countriesRouter);
router.use(openaiRouter);
router.use(analyticsRouter);
router.use(suggestionsRouter);

export default router;
