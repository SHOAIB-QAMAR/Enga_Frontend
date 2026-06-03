import { SellerSidebar } from "./SellerSidebar"
import { SellerTopBar } from "./SellerTopBar"
import { DashboardOverview } from "./pages/DashboardOverview"
import { ProfilePage } from "./pages/ProfilePage"
import { OrdersPage } from "./pages/OrdersPage"
import { ProductsPage } from "./pages/ProductsPage"
import { ExecutionPage } from "./pages/ExecutionPage"
import { DemandPage } from "./pages/DemandPage"
import { SettingsPage } from "./pages/SettingsPage"
import { useSellerUIStore } from "@/store/seller-ui.store"

const PAGE_MAP = {
  dashboard: DashboardOverview,
  profile: ProfilePage,
  orders: OrdersPage,
  products: ProductsPage,
  execution: ExecutionPage,
  demand: DemandPage,
  settings: SettingsPage,
} as const

export function SellerDashboardShell() {
  const { activeNav } = useSellerUIStore()
  const ActivePage = PAGE_MAP[activeNav]

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50/70">
      {/* Fixed Sidebar */}
      <SellerSidebar />

      {/* Right pane */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <SellerTopBar />

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <ActivePage />
        </main>
      </div>
    </div>
  )
}
