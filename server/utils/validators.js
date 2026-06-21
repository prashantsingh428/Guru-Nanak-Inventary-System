import { z } from "zod";

export const registerSchema = z.object({
    email: z.string().email("Invalid email format"),
    isHealthCareExpert: z.boolean().optional(),
});

export const verifyOtpSchema = z.object({
    email: z.string().email("Invalid email format"),
    otp: z.string().length(6, "OTP must be 6 digits"),
    purpose: z.enum(["register", "login", "reset"]).optional(),
});

export const loginSchema = z.object({
    email: z.string().email("Invalid email format"),
});

export const adminSetupSchema = z.object({
    email: z.string().email("Invalid email format"),
    isHealthCareExpert: z.boolean().optional(),
    adminSetupKey: z.string().min(1, "Admin setup key is required"),
});
