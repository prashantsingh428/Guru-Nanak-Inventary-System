import express from "express";
import { getDashboardAnalytics } from "../controller/analyticsController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/stats", protect, admin, getDashboardAnalytics);

export default router;
