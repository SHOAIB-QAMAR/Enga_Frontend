import { apiClient } from "@/lib/api/http"

// ── Types ────────────────────────────────────────────────────────────────────────
export interface Product {
  id: string
  companyId: string
  productName: string
  description: string
  tags: string[]
  productCode: string
  productCategory: string
  productSubCategory: string
  createdAt: string
  updatedAt: string
}

export interface CompanyProductsResponse {
  id: string
  name: string
  products: Product[]
}

export interface CreateProductPayload {
  companyId: string
  productName: string
  description?: string
  tags?: string[]
  productCode?: string
  productCategory?: string
  productSubCategory?: string
}

interface Envelope<T> {
  success: boolean
  statusCode: number
  message: string
  data: T
}

// ── GET /company/{id}/products ────────────────────────────────────────────────
export async function getCompanyProducts(
  companyId: string,
  token: string
): Promise<CompanyProductsResponse> {
  const { data: envelope } = await apiClient.get<Envelope<CompanyProductsResponse>>(
    `/company/${companyId}/products`,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  return envelope.data
}

// ── GET /product/{id} ─────────────────────────────────────────────────────────
export async function getProductById(
  productId: string,
  token: string
): Promise<Product> {
  const { data: envelope } = await apiClient.get<Envelope<Product>>(
    `/product/${productId}`,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  return envelope.data
}

// ── POST /product ─────────────────────────────────────────────────────────────
export async function createProduct(
  payload: CreateProductPayload,
  token: string
): Promise<Product> {
  const { data: envelope } = await apiClient.post<Envelope<Product>>(
    "/product",
    payload,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  return envelope.data
}
