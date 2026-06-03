import { Settings } from "lucide-react"

export function BuyerSettingsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2">
        <Settings className="size-4 text-[#e6202f]" />
        <h2 className="text-lg font-bold text-slate-900">Settings</h2>
      </div>
      <div className="rounded-2xl border border-slate-100 bg-white p-8 shadow-sm">
        <p className="text-center text-sm text-slate-400">
          Account and workspace settings coming soon.
        </p>
      </div>
    </div>
  )
}
