import {
  LayoutDashboard,
  Search,
  Database,
  ShoppingCart,
  Truck,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  FilePlus,
  LogOut,
} from "lucide-react"
import { useAuthStore } from "@/store/auth.store"
import { useBuyerUIStore, type BuyerNavItem } from "@/store/buyer-ui.store"
import { useNavigate } from "@tanstack/react-router"
import { cn } from "@/lib/utils"

const NAV_ITEMS: { id: BuyerNavItem; label: string; Icon: React.FC<{ className?: string }> }[] = [
  { id: "dashboard", label: "Dashboard", Icon: LayoutDashboard },
  { id: "find-supplier", label: "Find Supplier", Icon: Search },
  { id: "supplier-database", label: "Supplier Database", Icon: Database },
  { id: "orders", label: "Orders", Icon: ShoppingCart },
  { id: "logistics", label: "Logistics", Icon: Truck },
  { id: "settings", label: "Settings", Icon: Settings },
]

export function BuyerSidebar() {
  const { activeNav, sidebarCollapsed, setActiveNav, toggleSidebar } = useBuyerUIStore()
  const { clearAuth } = useAuthStore()
  const navigate = useNavigate()

  const handleSignOut = () => {
    clearAuth()
    navigate({ to: "/login" })
  }

  return (
    <aside
      className={cn(
        "relative flex h-screen flex-col border-r border-slate-200 bg-white transition-all duration-300 ease-in-out",
        sidebarCollapsed ? "w-[72px]" : "w-[220px]"
      )}
    >
      {/* Top Section */}
      <div className="border-b border-slate-100 px-4 pb-4 pt-5">
        {!sidebarCollapsed && (
          <div className="mb-1">
            <h1 className="text-[15px] font-black leading-tight tracking-tight text-slate-900">
              Precision
              <br />
              Architect
            </h1>
            <p className="mt-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-[#e6202f]">
              Buyer Workspace
            </p>
          </div>
        )}

        {/* Collapse toggle */}
        <button
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
          className={cn(
            "mt-1 flex size-7 items-center justify-center rounded-md text-slate-400 transition-colors hover:bg-red-50 hover:text-[#e6202f]",
            sidebarCollapsed && "mx-auto mt-0"
          )}
        >
          {sidebarCollapsed
            ? <PanelLeftOpen className="size-4" />
            : <PanelLeftClose className="size-4" />}
        </button>
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto px-2 py-4">
        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const isActive = activeNav === id
          return (
            <button
              key={id}
              onClick={() => setActiveNav(id)}
              className={cn(
                "relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-all duration-150",
                isActive
                  ? "bg-red-50 text-[#e6202f]"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900",
                sidebarCollapsed && "justify-center px-2"
              )}
            >
              {/* Active left border accent */}
              {isActive && (
                <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-r-full bg-[#e6202f]" />
              )}
              <Icon
                className={cn(
                  "size-4 shrink-0",
                  isActive ? "text-[#e6202f]" : "text-slate-400"
                )}
              />
              {!sidebarCollapsed && <span className="truncate">{label}</span>}
            </button>
          )
        })}
      </nav>

      {/* Submit RFQ button */}
      <div className={cn("px-3 pb-3", sidebarCollapsed && "px-2")}>
        <button
          className={cn(
            "flex w-full items-center justify-center gap-2 rounded-xl bg-[#e6202f] py-2.5 text-sm font-bold text-white shadow-sm shadow-red-100 transition-colors hover:bg-[#c91c29]",
            sidebarCollapsed && "px-0"
          )}
        >
          <FilePlus className="size-4 shrink-0" />
          {!sidebarCollapsed && <span>Submit RFQ</span>}
        </button>
      </div>

      {/* Sign out */}
      <div
        className={cn(
          "border-t border-slate-100 px-4 py-3",
          sidebarCollapsed && "px-2 text-center"
        )}
      >
        <button
          onClick={handleSignOut}
          className={cn(
            "flex items-center gap-2 text-xs font-medium text-slate-400 transition-colors hover:text-[#e6202f]",
            sidebarCollapsed && "justify-center"
          )}
        >
          <LogOut className="size-3.5 shrink-0" />
          {!sidebarCollapsed && <span>Sign out</span>}
        </button>
      </div>
    </aside>
  )
}
