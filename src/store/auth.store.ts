import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { AuthResponse } from "@/lib/api/http"

// ── Types ───────────────────────────────────────────────────────────────────────
interface AuthState {
  accessToken: string | null
  refreshToken: string | null
  user: AuthResponse["user"] | null
  isAuthenticated: boolean

  // Seller-specific — extracted from employeeProfile for convenient access
  sellerProfileId: string | null   // employeeProfile.id
  sellerCompanyId: string | null   // employeeProfile.companyId (= company.id)

  // Actions
  setAuth: (response: AuthResponse) => void
  clearAuth: () => void
}

// ── Store ───────────────────────────────────────────────────────────────────────
export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      isAuthenticated: false,
      sellerProfileId: null,
      sellerCompanyId: null,

      setAuth: (response) =>
        set({
          accessToken: response.accessToken,
          refreshToken: response.refreshToken,
          user: response.user,
          isAuthenticated: true,
          // Extract seller profile & company IDs directly from the login response
          sellerProfileId: response.user.employeeProfile?.id ?? null,
          sellerCompanyId: response.user.employeeProfile?.companyId ?? null,
        }),

      clearAuth: () =>
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
          isAuthenticated: false,
          sellerProfileId: null,
          sellerCompanyId: null,
        }),
    }),
    {
      name: "auth", // localStorage key
      partialize: (state) => ({
        accessToken: state.accessToken,
        refreshToken: state.refreshToken,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        sellerProfileId: state.sellerProfileId,
        sellerCompanyId: state.sellerCompanyId,
      }),
    }
  )
)
