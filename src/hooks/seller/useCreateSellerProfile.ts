import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"
import { createSellerProfile } from "@/lib/api/seller.api"
import type { SellerProfileFormValues } from "@/lib/schemas/seller.schema"
import { useAuthStore } from "@/store/auth.store"

export function useCreateSellerProfile() {
  const navigate = useNavigate()
  const accessToken = useAuthStore((s) => s.accessToken)

  return useMutation({
    mutationFn: (values: SellerProfileFormValues) => {
      if (!accessToken) throw new Error("Not authenticated")
      return createSellerProfile(values, accessToken)
    },
    onSuccess: () => {
      navigate({ to: "/seller-company-setup" })
    },
    onError: (error: Error) => {
      console.error("Profile creation failed:", error.message)
    },
  })
}
