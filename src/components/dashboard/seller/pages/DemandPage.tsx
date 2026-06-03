import { TrendingUp } from "lucide-react"

export function DemandPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <TrendingUp className="size-4 text-[#e6202f]" />
        <h2 className="text-lg font-bold text-slate-900">Demand</h2>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <p className="text-center text-sm text-slate-400">
          Buyer demand signals and RFQ intelligence coming soon.
        </p>
      </div>
    </div>
  )
}
