import { z } from "zod";

/** Rules and messages for the contact form. Name and phone are required. */
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name").min(2, "Name must be at least 2 characters").max(80, "Name is too long"),
  email: z.union([z.literal(""), z.email("Please enter a valid email address")], "Please enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter your phone number")
    .regex(/^\+?[\d\s-]+$/, "Use only numbers, spaces and +")
    .refine((v) => /^\d{10,15}$/.test(v.replace(/\D/g, "")), "Phone number must have 10 to 15 digits"),
  message: z.string().trim().max(1000, "Message must be under 1000 characters"),
});

export type ContactField = keyof z.infer<typeof contactSchema>;
