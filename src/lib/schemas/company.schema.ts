import { z } from "zod"

// Preprocessor: converts "" → undefined so optional fields are truly absent
// from the validated output (no empty strings leaked into the payload)
const optStr = (schema: z.ZodString) =>
  z.preprocess((v) => (v === "" ? undefined : v), schema.optional())

const optUrl = (msg?: string) =>
  z.preprocess(
    (v) => (v === "" ? undefined : v),
    z.string().url(msg ?? "Enter a valid URL").optional()
  )

const optPhone = z.preprocess(
  (v) => (v === "" ? undefined : v),
  z
    .string()
    .regex(/^\+?[0-9\s\-()]{7,20}$/, "Enter a valid phone number")
    .optional()
)

export const companySchema = z.object({
  // ── Required ────────────────────────────────────────────────────
  name:         z.string().min(1, "Company name is required"),
  email:        z.string().min(1, "Email is required").email("Enter a valid email"),
  addressLine1: z.string().min(1, "Address is required"),
  city:         z.string().min(1, "City is required"),
  state:        z.string().min(1, "State / Province is required"),
  postalCode:   z.string().min(1, "Postal code is required"),
  country:      z.string().min(1, "Country is required"),

  // ── Optional — "" is preprocessed to undefined, undefined is stripped ──────
  legalName:    optStr(z.string()),
  description:  optStr(z.string().max(1000, "Max 1000 characters")),
  tags:         z.array(z.string()).max(10, "Max 10 tags").optional().default([]),
  phoneNumber:  optPhone,
  website:      optUrl("Enter a valid URL (include https://)"),
  logoUrl:      optUrl(),
  taxId:        optStr(z.string()),
  addressLine2: optStr(z.string()),
})

export type CompanyFormValues = z.infer<typeof companySchema>
