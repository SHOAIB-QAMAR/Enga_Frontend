import { Truck } from "lucide-react"

export function LogisticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Truck className="size-4 text-[#e6202f]" />
        <h2 className="text-lg font-bold text-slate-900">Logistics</h2>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <p className="text-center text-sm text-slate-400">
          Shipment tracking, customs, and last-mile delivery coming soon.
        </p>
      </div>
    </div>
  )
}
