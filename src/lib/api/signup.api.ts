import type { SignupFormValues } from "@/lib/schemas/auth.schema"
import { apiClient, type AuthResponse } from "@/lib/api/http"

export async function signupUser(data: SignupFormValues): Promise<AuthResponse> {
  const { data: response } = await apiClient.post<AuthResponse>("/auth/sign-up/email", {
    email: data.email,
    password: data.password,
    name: data.name,
    accountType: "USER", // fixed value required by the backend
    role: data.role,     // "buyer" | "seller" from the form
  })
  return response
}
