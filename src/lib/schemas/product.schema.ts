import { z } from "zod"

const optStr = (schema: z.ZodString) =>
  z.preprocess((v) => (v === "" ? undefined : v), schema.optional())

export const productSchema = z.object({
  // Required
  productName: z.string().min(1, "Product name is required"),

  // Optional
  description:      optStr(z.string().max(1000, "Max 1000 characters")),
  productCode:      optStr(z.string()),
  productCategory:  optStr(z.string()),
  productSubCategory: optStr(z.string()),
  tags: z.array(z.string()).max(20, "Max 20 tags").optional().default([]),
})

export type ProductFormValues = z.infer<typeof productSchema>
