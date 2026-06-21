import DiagnosticTest from "../models/DiagnosticTest.js";
import LabBooking from "../models/LabBooking.js";
import asyncHandler from "express-async-handler";
import { getIO } from "../utils/socket.js";

// @desc    Get all diagnostic tests
// @route   GET /api/diagnostics
// @access  Public
export const getDiagnosticTests = asyncHandler(async (req, res) => {
    const tests = await DiagnosticTest.find({ isAvailable: true });
    res.json({ success: true, tests });
});

// @desc    Create a diagnostic test (Admin only)
// @route   POST /api/diagnostics
// @access  Private/Admin
export const createDiagnosticTest = asyncHandler(async (req, res) => {
    const test = await DiagnosticTest.create(req.body);
    res.status(201).json({ success: true, test });
});

// @desc    Book a diagnostic test
// @route   POST /api/diagnostics/book
// @access  Private
export const bookLabTest = asyncHandler(async (req, res) => {
    const { 
        testIds, 
        appointmentDate, 
        appointmentSlot, 
        patientDetails 
    } = req.body;

    const tests = await DiagnosticTest.find({ _id: { $in: testIds } });
    if (!tests.length) {
        res.status(400);
        throw new Error("No valid tests selected");
    }

    const totalAmount = tests.reduce((sum, test) => {
        const discountAmount = (test.price * (test.discount || 0)) / 100;
        return sum + (test.price - discountAmount);
    }, 0);

    // Conflict Check: Limit bookings per slot (e.g., max 5)
    const existingBookingsCount = await LabBooking.countDocuments({
        appointmentDate,
        appointmentSlot,
        status: { $ne: "cancelled" }
    });

    if (existingBookingsCount >= 5) {
        res.status(400);
        throw new Error("This slot is full. Please select another time.");
    }

    const booking = await LabBooking.create({
        user: req.user._id,
        tests: testIds,
        appointmentDate,
        appointmentSlot,
        totalAmount,
        patientDetails
    });

    // Real-time notification to admin
    try {
        const io = getIO();
        io.emit("newLabBooking", { 
            bookingId: booking._id, 
            customerName: patientDetails.name,
            total: totalAmount 
        });
    } catch (err) {
        console.warn("Socket notification for booking failed:", err.message);
    }

    res.status(201).json({
        success: true,
        message: "Lab test booked successfully",
        booking
    });
});

// @desc    Get user's lab bookings
// @route   GET /api/diagnostics/my-bookings
// @access  Private
export const getMyBookings = asyncHandler(async (req, res) => {
    const bookings = await LabBooking.find({ user: req.user._id })
        .populate("tests", "name price")
        .sort({ createdAt: -1 });
    
    res.json({ success: true, bookings });
});
