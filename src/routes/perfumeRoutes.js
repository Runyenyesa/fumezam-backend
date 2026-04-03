import { Router } from "express";
import { getHealth, getPerfumes, getScans, matchPerfume } from "../controllers/perfumeController.js";

const router = Router();

router.get("/health", getHealth);
router.get("/perfumes", getPerfumes);
router.get("/scans", getScans);
router.post("/scans/match", matchPerfume);

export default router;
