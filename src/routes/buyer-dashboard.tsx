import { createFileRoute, redirect } from "@tanstack/react-router"
import { BuyerDashboardShell } from "@/components/dashboard/buyer/BuyerDashboardShell"
import { useAuthStore } from "@/store/auth.store"

export const Route = createFileRoute("/buyer-dashboard")({
  beforeLoad: () => {
    const { isAuthenticated } = useAuthStore.getState()
    if (!isAuthenticated) {
      throw redirect({ to: "/login" })
    }
  },
  component: BuyerDashboardShell,
})
