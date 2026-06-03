import { Link } from "@tanstack/react-router"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { useUIStore } from "@/store/ui.store"

const PILLS = [
  "Supplier Search",
  "On-ground Verification",
  "Factory Photos",
  "Shipment Tracking",
  "Customs Clearance",
  "Final Delivery",
]

const STATS = [
  { label: "SEARCH", value: "5M+ Suppliers" },
  { label: "VERIFICATION", value: "On-ground Checks" },
  { label: "DELIVERY", value: "Live Milestones" },
]

export function Hero() {
  const { activePillIndex, setActivePillIndex } = useUIStore()

  useEffect(() => {
    const id = setInterval(() => {
      setActivePillIndex((activePillIndex + 1) % PILLS.length)
    }, 2000)
    return () => clearInterval(id)
  }, [activePillIndex, setActivePillIndex])

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-white via-red-50/40 to-rose-50/40 px-4">

      {/* Background blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 -left-32 size-[600px] rounded-full bg-red-100/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-32 right-0 size-[500px] rounded-full bg-rose-100/30 blur-3xl"
      />

      {/* Subtle dot grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: "radial-gradient(circle, #f43f5e 1px, transparent 1px)",
          backgroundSize: "32px 32px",
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-4xl pt-16 text-center">

        {/* Tag pill */}
        <div className="mt-16 mb-6 inline-flex items-center gap-2 rounded-full border border-red-200 bg-red-50 px-4 py-1.5">
          <span className="size-1.5 rounded-full bg-[#e6202f]" />
          <span className="text-xs font-semibold uppercase tracking-widest text-[#e6202f]">
            AI-Powered Sourcing
          </span>
        </div>

        {/* Headline */}
        <h1 className="mb-6 text-5xl font-bold leading-tight tracking-tight text-slate-900 md:text-7xl">
          Sourcing Reimagined{" "}
          <br className="hidden sm:block" />
          by{" "}
          <span className="bg-gradient-to-r from-[#e6202f] to-rose-500 bg-clip-text text-transparent">
            AI.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="mx-auto mb-10 max-w-2xl text-lg leading-relaxed text-slate-500">
          Enga eliminates trade friction — connecting global buyers with verified manufacturers,
          backed by on-ground intelligence, real-time tracking, and AI-assisted execution
          from sourcing to final delivery.
        </p>

        {/* CTA Row */}
        <div className="mb-14 flex flex-wrap items-center justify-center gap-4">
          <Button
            size="lg"
            className="rounded-full bg-[#e6202f] px-8 text-base text-white shadow-lg shadow-red-100 hover:bg-[#c91c29]"
            asChild
          >
            <Link to="/signup">Start Sourcing</Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-slate-300 bg-white px-8 text-base text-slate-700 hover:border-red-300 hover:text-[#e6202f] shadow-sm animate-none"
            asChild
          >
            <Link to="/login">Explore Dashboard</Link>
          </Button>

          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-slate-300 bg-white px-8 text-base text-slate-700 hover:border-red-300 hover:text-[#e6202f] shadow-sm animate-none"
            asChild
          >
            <Link to="/sellers">I am a Seller</Link>
          </Button>
        </div>

        {/* Stat Card Widget */}
        <div className="mx-auto mb-16 max-w-3xl rounded-3xl border border-slate-200/60 bg-white/80 shadow-xl shadow-slate-200/60 backdrop-blur-sm px-8 py-6">

          {/* Stat Row */}
          <div className="grid grid-cols-3 divide-x divide-slate-100">
            {STATS.map((stat) => (
              <div key={stat.label} className="flex flex-col items-start gap-1 px-6 py-2 first:pl-0 last:pr-0">
                <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                  {stat.label}
                </span>
                <span className="text-xl font-bold text-slate-800">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div className="my-4 border-t border-slate-100" />

          {/* Pills Row */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PILLS.map((label, i) => (
              <button
                key={label}
                onClick={() => setActivePillIndex(i)}
                className={[
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-all duration-300",
                  i === activePillIndex
                    ? "border-[#e6202f] bg-red-50 text-[#e6202f] shadow-sm"
                    : "border-slate-200 bg-white text-slate-600 hover:border-red-200 hover:text-[#e6202f]",
                ].join(" ")}
              >
                {label}
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}