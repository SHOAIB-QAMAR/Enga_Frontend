import { BuyerSidebar } from "./BuyerSidebar"
import { BuyerTopBar } from "./BuyerTopBar"
import { BuyerDashboardOverview } from "./pages/DashboardOverview"
import { FindSupplierPage } from "./pages/FindSupplierPage"
import { SupplierDatabasePage } from "./pages/SupplierDatabasePage"
import { BuyerOrdersPage } from "./pages/BuyerOrdersPage"
import { LogisticsPage } from "./pages/LogisticsPage"
import { BuyerSettingsPage } from "./pages/BuyerSettingsPage"
import { useBuyerUIStore } from "@/store/buyer-ui.store"

const PAGE_MAP = {
  "dashboard": BuyerDashboardOverview,
  "find-supplier": FindSupplierPage,
  "supplier-database": SupplierDatabasePage,
  "orders": BuyerOrdersPage,
  "logistics": LogisticsPage,
  "settings": BuyerSettingsPage,
} as const

export function BuyerDashboardShell() {
  const { activeNav } = useBuyerUIStore()
  const ActivePage = PAGE_MAP[activeNav]

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-50/70">
      {/* Fixed Sidebar */}
      <BuyerSidebar />

      {/* Right pane */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <BuyerTopBar />

        {/* Scrollable content */}
        <main className="flex-1 overflow-y-auto px-6 py-6">
          <ActivePage />
        </main>
      </div>
    </div>
  )
}
