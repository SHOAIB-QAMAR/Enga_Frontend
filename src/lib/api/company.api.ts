import { apiClient } from "@/lib/api/http"

// ── Types ───────────────────────────────────────────────────────────────────────
export interface Company {
  id: string
  name: string
  legalName: string
  description: string
  tags: string[]
  email: string
  phoneNumber: string
  website: string
  logoUrl: string
  taxId: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  postalCode: string
  country: string
  verificationStatus: string
  createdAt: string
  updatedAt: string
  verification: null | object
}

export interface CreateCompanyPayload {
  name: string
  legalName: string
  description: string
  tags: string[]
  email: string
  phoneNumber: string
  website: string
  logoUrl: string
  taxId: string
  addressLine1: string
  addressLine2: string
  city: string
  state: string
  postalCode: string
  country: string
}

// ── Envelope wrapper ─────────────────────────────────────────────────────────────
interface Envelope<T> {
  success: boolean
  statusCode: number
  message: string
  data: T
}

// ── POST /company ────────────────────────────────────────────────────────────────
export async function createCompany(
  payload: CreateCompanyPayload,
  token: string
): Promise<Company> {
  const { data: envelope } = await apiClient.post<Envelope<Company>>(
    "/company",
    payload,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  return envelope.data
}

// ── GET /company/{id} ────────────────────────────────────────────────────────────
export async function getCompanyById(
  id: string,
  token: string
): Promise<Company> {
  const { data: envelope } = await apiClient.get<Envelope<Company>>(
    `/company/${id}`,
    { headers: { Authorization: `Bearer ${token}` } }
  )
  return envelope.data
}
