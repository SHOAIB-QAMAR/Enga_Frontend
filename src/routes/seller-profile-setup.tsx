import { createFileRoute, redirect } from "@tanstack/react-router"
import { SellerProfileSetup } from "@/components/dashboard/seller/SellerProfileSetup"
import { useAuthStore } from "@/store/auth.store"

export const Route = createFileRoute("/seller-profile-setup")({
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState()
    if (!isAuthenticated) {
      throw redirect({ to: "/login", search: { role: "seller" } })
    }
  },
  component: SellerProfileSetup,
})
