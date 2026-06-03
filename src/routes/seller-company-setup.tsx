import { createFileRoute, redirect } from "@tanstack/react-router"
import { SellerCompanySetup } from "@/components/dashboard/seller/SellerCompanySetup"
import { useAuthStore } from "@/store/auth.store"

export const Route = createFileRoute("/seller-company-setup")({
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState()
    if (!isAuthenticated) {
      throw redirect({ to: "/login", search: { role: "seller" } })
    }
  },
  component: SellerCompanySetup,
})
