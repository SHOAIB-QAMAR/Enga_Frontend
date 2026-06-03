import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"
import { loginUser } from "@/lib/api/login.api"
import type { LoginFormValues } from "@/lib/schemas/auth.schema"
import { useAuthStore } from "@/store/auth.store"

export function useLogin() {
  const navigate = useNavigate()
  const setAuth = useAuthStore((state) => state.setAuth)

  return useMutation({
    mutationFn: (credentials: LoginFormValues) => loginUser(credentials),
    onSuccess: (data, variables) => {
      // Attach the submitted role so the store knows it (backend returns role in user obj too)
      const enrichedData = {
        ...data,
        user: { ...data.user, role: variables.role },
      }
      setAuth(enrichedData)

      if (variables.role === "SELLER") {
        const ep = data.user.employeeProfile

        if (!ep?.id) {
          // No profile yet → profile setup form
          navigate({ to: "/seller-profile-setup" })
        } else if (!ep.companyId) {
          // Profile done but no company linked yet → company setup form
          navigate({ to: "/seller-company-setup" })
        } else {
          // Both profile and company exist → straight to dashboard
          navigate({ to: "/seller-dashboard" })
        }
      } else {
        navigate({ to: "/buyer-dashboard" })
      }
    },
    onError: (error: Error) => {
      console.error("Login failed:", error.message)
    },
  })
}
