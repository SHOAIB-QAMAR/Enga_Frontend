import { createFileRoute, redirect } from "@tanstack/react-router"
import { SellerDashboardShell } from "@/components/dashboard/seller/SellerDashboardShell"
import { useAuthStore } from "@/store/auth.store"

export const Route = createFileRoute("/seller-dashboard")({
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState()
    if (!isAuthenticated) {
      throw redirect({ to: "/login", search: { role: "seller" } })
    }
  },
  component: SellerDashboardShell,
})
