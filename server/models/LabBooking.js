import mongoose from "mongoose";

const labBookingSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        tests: [
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "DiagnosticTest",
                required: true,
            },
        ],
        appointmentDate: {
            type: Date,
            required: [true, "Appointment date is required"],
        },
        appointmentSlot: {
            type: String, // e.g., "09:00 AM - 10:00 AM"
            required: [true, "Appointment slot is required"],
        },
        status: {
            type: String,
            enum: ["pending", "confirmed", "sampled", "completed", "cancelled"],
            default: "pending",
        },
        paymentStatus: {
            type: String,
            enum: ["pending", "paid", "failed"],
            default: "pending",
        },
        totalAmount: {
            type: Number,
            required: true,
        },
        patientDetails: {
            name: { type: String, required: true },
            age: { type: Number, required: true },
            gender: { type: String, required: true },
            phone: { type: String, required: true },
            address: { type: String, required: true },
        },
        reportUrl: {
            type: String,
        },
    },
    {
        timestamps: true,
    }
);

// Index to prevent double bookings if we want strict slot limits
// However, usually labs can take multiple bookings per slot, 
// but we'll add logic in the controller to limit this.
labBookingSchema.index({ appointmentDate: 1, appointmentSlot: 1 });

const LabBooking = mongoose.model("LabBooking", labBookingSchema);

export default LabBooking;
