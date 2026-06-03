import { Bell, HelpCircle, Moon, Search } from "lucide-react"
import { useAuthStore } from "@/store/auth.store"
import { useState } from "react"

export function BuyerTopBar() {
  const user = useAuthStore((s) => s.user)
  const [query, setQuery] = useState("")

  const initials = (user?.name ?? "Buyer One")
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()

  return (
    <header className="flex h-14 shrink-0 items-center justify-between border-b border-slate-100 bg-white px-5">

      {/* Left — Search */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search suppliers, parts, or contracts..."
            className="h-8 w-64 rounded-full border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-[#e6202f]/40 focus:bg-white focus:ring-2 focus:ring-[#e6202f]/10 xl:w-80"
          />
        </div>
        <button className="rounded-full bg-[#e6202f] px-4 py-1.5 text-[11px] font-bold uppercase tracking-widest text-white shadow-sm shadow-red-100 transition-colors hover:bg-[#c91c29]">
          Search
        </button>
      </div>

      {/* Right — Icons + User */}
      <div className="flex items-center gap-3">

        {/* Bell */}
        <button
          aria-label="Notifications"
          className="relative flex size-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <Bell className="size-4" />
          <span className="absolute right-1.5 top-1.5 size-1.5 rounded-full bg-[#e6202f]" />
        </button>

        {/* Help */}
        <button
          aria-label="Help"
          className="flex size-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <HelpCircle className="size-4" />
        </button>

        {/* Dark mode */}
        <button
          aria-label="Toggle dark mode"
          className="flex size-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
        >
          <Moon className="size-4" />
        </button>

        {/* Divider */}
        <div className="h-6 w-px bg-slate-200" />

        {/* User info */}
        <div className="flex flex-col items-end leading-none">
          <span className="text-sm font-bold text-slate-800">
            {user?.name ?? "Buyer One"}
          </span>
          <span className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.15em] text-slate-400">
            Buyer Workspace
          </span>
        </div>

        {/* Avatar */}
        <div className="flex size-8 items-center justify-center rounded-full bg-gradient-to-br from-[#e6202f] to-rose-400 text-xs font-bold text-white">
          {initials}
        </div>
      </div>
    </header>
  )
}
