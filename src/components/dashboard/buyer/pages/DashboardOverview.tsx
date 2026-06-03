import { LayoutDashboard, Package, TrendingUp, Clock, ArrowUpRight } from "lucide-react"

const STAT_CARDS = [
  { label: "Active RFQs", value: "8", change: "+2 this week", up: true },
  { label: "Suppliers Matched", value: "34", change: "+5 new matches", up: true },
  { label: "Orders in Transit", value: "5", change: "On schedule", up: null },
  { label: "Pending Actions", value: "2", change: "Review required", up: null },
]

export function BuyerDashboardOverview() {
  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <div className="flex items-center gap-2">
          <LayoutDashboard className="size-4 text-[#e6202f]" />
          <h2 className="text-lg font-bold text-slate-900">Dashboard</h2>
        </div>
        <p className="mt-1 text-sm text-slate-500">
          Your sourcing workspace at a glance.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {STAT_CARDS.map(({ label, value, change, up }) => (
          <div
            key={label}
            className="group rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-red-100 hover:shadow-[0_4px_20px_rgba(230,32,47,0.07)]"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">{label}</p>
            <p className="mt-2 text-3xl font-black text-slate-900">{value}</p>
            <p
              className={`mt-1 text-xs font-medium ${
                up === true
                  ? "text-emerald-500"
                  : up === false
                    ? "text-[#e6202f]"
                    : "text-amber-500"
              }`}
            >
              {change}
            </p>
          </div>
        ))}
      </div>

      {/* Recent activity */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">Recent Activity</h3>
          <button className="flex items-center gap-1 text-xs font-medium text-[#e6202f] hover:underline">
            View all <ArrowUpRight className="size-3" />
          </button>
        </div>
        <div className="space-y-3">
          {[
            { icon: Package, text: "RFQ #2031 matched with 3 suppliers", time: "1h ago" },
            { icon: TrendingUp, text: "Supplier audit complete — Shenzhen Co.", time: "4h ago" },
            { icon: Clock, text: "Order #1876 cleared customs in Singapore", time: "1d ago" },
          ].map(({ icon: Icon, text, time }) => (
            <div
              key={text}
              className="flex items-start gap-3 rounded-xl p-3 transition hover:bg-slate-50"
            >
              <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#e6202f]">
                <Icon className="size-3.5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-slate-700">{text}</p>
                <p className="text-xs text-slate-400">{time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
