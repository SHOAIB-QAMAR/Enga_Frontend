import { create } from "zustand"

export type SellerNavItem = "dashboard" | "profile" | "orders" | "products" | "execution" | "demand" | "settings"

interface SellerUIState {
  activeNav: SellerNavItem
  sidebarCollapsed: boolean
  setActiveNav: (nav: SellerNavItem) => void
  toggleSidebar: () => void
}

export const useSellerUIStore = create<SellerUIState>((set) => ({
  activeNav: "dashboard",
  sidebarCollapsed: false,
  setActiveNav: (activeNav) => set({ activeNav }),
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
}))
