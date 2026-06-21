import express from "express";
import { 
    getDiagnosticTests, 
    createDiagnosticTest, 
    bookLabTest, 
    getMyBookings 
} from "../controller/diagnosticController.js";
import { protect, admin } from "../middleware/authMiddleware.js";

const router = express.Router();

router.route("/")
    .get(getDiagnosticTests)
    .post(protect, admin, createDiagnosticTest);

router.post("/book", protect, bookLabTest);
router.get("/my-bookings", protect, getMyBookings);

export default router;
