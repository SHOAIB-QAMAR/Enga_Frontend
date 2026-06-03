import { z } from "zod"

// ── Login ──────────────────────────────────────────────────────────────────────
// ACCOUNT_TYPES / UserRole are defined in the Signup section below — forward ref via z.enum
export const loginSchema = z.object({
  role: z.enum(["BUYER", "SELLER"] as const, { error: "Please select a role" }),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
})

export type LoginFormValues = z.infer<typeof loginSchema>

// ── Signup ─────────────────────────────────────────────────────────────────────
export const ACCOUNT_TYPES = [
  { value: "BUYER", label: "BUYER" },
  { value: "SELLER", label: "SELLER" },
] as const

export type UserRole = (typeof ACCOUNT_TYPES)[number]["value"]

export const signupSchema = z.object({
  role: z.enum(
    ACCOUNT_TYPES.map((t) => t.value) as [UserRole, ...UserRole[]],
    { error: "Please select an account type" }
  ),
  name: z
    .string()
    .min(1, "Name is required")
    .min(2, "Name must be at least 2 characters"),
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      "Password must contain at least one uppercase letter, one lowercase letter, and one number"
    ),
})

export type SignupFormValues = z.infer<typeof signupSchema>
