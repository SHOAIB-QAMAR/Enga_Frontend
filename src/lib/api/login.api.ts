import type { LoginFormValues } from "@/lib/schemas/auth.schema"
import { apiClient, type AuthResponse, type AuthResponseEnvelope } from "@/lib/api/http"

export async function loginUser(credentials: LoginFormValues): Promise<AuthResponse> {
  // Backend returns: { success, statusCode, message, data: { user, accessToken, refreshToken }, meta }
  const { data: envelope } = await apiClient.post<AuthResponseEnvelope>("/auth/sign-in/email", {
    email: credentials.email,
    password: credentials.password,
    accountType: "USER", // fixed value required by the backend
    role: credentials.role, // "BUYER" | "SELLER" from the form
  })

  // Unwrap the nested data envelope into a flat AuthResponse
  return {
    accessToken: envelope.data.accessToken,
    refreshToken: envelope.data.refreshToken,
    user: envelope.data.user,
  }
}