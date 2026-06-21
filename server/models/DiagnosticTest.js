import mongoose from "mongoose";

const diagnosticTestSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Test name is required"],
            trim: true,
        },
        description: {
            type: String,
            required: [true, "Description is required"],
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: 0,
        },
        discount: {
            type: Number,
            default: 0,
            min: 0,
            max: 100,
        },
        sampleType: {
            type: String,
            required: [true, "Sample type is required"], // e.g., Blood, Urine
        },
        preparation: {
            type: String, // e.g., "Fast for 12 hours"
            default: "No special preparation needed",
        },
        reportTime: {
            type: String, // e.g., "24 hours"
            default: "Same day",
        },
        category: {
            type: String, // e.g., "Full Body Checkup", "Pathology"
            default: "General",
        },
        isAvailable: {
            type: Boolean,
            default: true,
        },
    },
    {
        timestamps: true,
    }
);

const DiagnosticTest = mongoose.model("DiagnosticTest", diagnosticTestSchema);

export default DiagnosticTest;
