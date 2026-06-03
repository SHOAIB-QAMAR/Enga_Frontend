import { create } from "zustand"

export type BuyerNavItem =
  | "dashboard"
  | "find-supplier"
  | "supplier-database"
  | "orders"
  | "logistics"
  | "settings"

interface BuyerUIState {
  activeNav: BuyerNavItem
  sidebarCollapsed: boolean
  setActiveNav: (nav: BuyerNavItem) => void
  toggleSidebar: () => void
}

export const useBuyerUIStore = create<BuyerUIState>((set) => ({
  activeNav: "dashboard",
  sidebarCollapsed: false,
  setActiveNav: (activeNav) => set({ activeNav }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
}))
