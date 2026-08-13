import getHealth from "./health.controllers.js";
import { Router } from "express";

const router = Router();

router.get("/health", getHealth);

export default router;
