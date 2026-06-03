import { z } from "zod"

export const sellerProfileSchema = z.object({
  designation: z
    .string()
    .min(1, "Designation is required")
    .min(2, "Designation must be at least 2 characters"),
  department: z
    .string()
    .min(1, "Department is required"),
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "Enter a valid phone number"),
  bio: z
    .string()
    .min(1, "Bio is required")
    .min(10, "Bio must be at least 10 characters")
    .max(500, "Bio must be under 500 characters"),
})

export type SellerProfileFormValues = z.infer<typeof sellerProfileSchema>
