import axios from "axios"

// ── Axios instance ──────────────────────────────────────────────────────────────
export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? "https://enga-backend.affy.live",
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
})

// ── Custom error class (preserves backend error code) ───────────────────────────
export class ApiError extends Error {
  constructor(
    message: string,
    public readonly code?: string,
    public readonly status?: number
  ) {
    super(message)
    this.name = "ApiError"
  }
}

// Normalize all errors to ApiError so callers can inspect `code` field
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ??
      error.message ??
      "An unexpected error occurred"
    // Some endpoints use `code`, others use `errorCode` — capture both
    const code = (error.response?.data?.code ?? error.response?.data?.errorCode) as string | undefined
    const status = error.response?.status as number | undefined
    return Promise.reject(new ApiError(message, code, status))
  }
)

// ── Shared response types ───────────────────────────────────────────────────────
export interface EmployeeProfile {
  id: string
  userId: string
  companyId: string | null
  designation: string
  department: string
  phoneNumber: string
  bio: string
  verificationStatus: string
}

export interface AuthUser {
  id: string
  name: string
  email: string
  accountType: string
  role?: "BUYER" | "SELLER"
  emailVerified: boolean
  profileImageUrl: string | null
  createdAt: string
  buyer: null | object
  employeeProfile: EmployeeProfile | null
}

// The backend wraps everything in:
// { success, statusCode, message, data: { user, accessToken, refreshToken }, meta }
export interface AuthResponseEnvelope {
  success: boolean
  statusCode: number
  message: string
  data: {
    user: AuthUser
    accessToken: string
    refreshToken: string
  }
}

// Convenience flat shape that the rest of the app works with
export interface AuthResponse {
  accessToken: string
  refreshToken: string
  user: AuthUser
}
