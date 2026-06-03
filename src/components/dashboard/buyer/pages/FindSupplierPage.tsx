import { Search } from "lucide-react"

export function FindSupplierPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Search className="size-4 text-[#e6202f]" />
        <h2 className="text-lg font-bold text-slate-900">Find Supplier</h2>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <p className="text-center text-sm text-slate-400">
          AI-assisted supplier search and matching coming soon.
        </p>
      </div>
    </div>
  )
}
