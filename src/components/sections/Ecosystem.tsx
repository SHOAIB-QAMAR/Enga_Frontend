import { cva } from "class-variance-authority"
import {
  Search,
  CheckCircle,
  Camera,
  MapPin,
  FileCheck,
  Truck,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react"
import { cn } from "@/lib/utils"

// ── Card variant (CVA) ──────────────────────────────────────────────────────────
const cardVariants = cva(
  [
    "group relative flex flex-col gap-4 rounded-2xl border bg-white p-6",
    "transition-all duration-300 ease-out shadow-sm overflow-hidden",
    "cursor-pointer",
  ].join(" "),
  {
    variants: {
      color: {
        red: [
          "border-slate-100",
          "hover:border-red-200",
          "hover:shadow-[0_8px_32px_rgba(230,32,47,0.12)]",
          "hover:-translate-y-1.5",
          "hover:scale-[1.02]",
        ].join(" "),
        rose: [
          "border-slate-100",
          "hover:border-rose-200",
          "hover:shadow-[0_8px_32px_rgba(244,63,94,0.12)]",
          "hover:-translate-y-1.5",
          "hover:scale-[1.02]",
        ].join(" "),
      },
    },
    defaultVariants: { color: "red" },
  }
)

interface CardDatum {
  Icon: LucideIcon
  title: string
  description: string
  color?: "red" | "rose"
}

const CARDS: CardDatum[] = [
  {
    Icon: Search,
    title: "Supplier Search",
    description:
      "AI-driven matching against verified global manufacturers based on your exact product requirements.",
    color: "red",
  },
  {
    Icon: CheckCircle,
    title: "On-ground Verification",
    description:
      "Physical audits by local teams to validate quality systems, capacity, and operating standards.",
    color: "rose",
  },
  {
    Icon: Camera,
    title: "Factory Photos",
    description:
      "Real production-floor visuals and milestone evidence, captured and shared in one timeline.",
    color: "red",
  },
  {
    Icon: MapPin,
    title: "Shipment Tracking",
    description:
      "Live milestone tracking from dispatch to destination with contextual updates across the journey.",
    color: "rose",
  },
  {
    Icon: FileCheck,
    title: "Customs Clearance",
    description:
      "Structured document handling and customs coordination to reduce delays at border checkpoints.",
    color: "red",
  },
  {
    Icon: Truck,
    title: "Final Delivery",
    description:
      "Planned last-mile coordination to deliver safely to your warehouse or fulfillment destination.",
    color: "rose",
  },
]

export function Ecosystem() {
  return (
    <section id="ecosystem" className="bg-slate-50 py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-900 md:text-5xl">
            End-to-End Ecosystem.
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-slate-500 md:text-lg">
            We do not stop at supplier matching. You get a continuous execution framework
            from sourcing to delivery.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CARDS.map(({ Icon, title, description, color }) => {
            const isRed = color !== "rose"
            const accentColor = isRed ? "#e6202f" : "#f43f5e"

            return (
              <div key={title} className={cn(cardVariants({ color }))}>

                {/* Gradient wash that sweeps in on hover */}
                <div
                  className={cn(
                    "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100",
                    isRed
                      ? "bg-gradient-to-br from-red-50/60 via-transparent to-transparent"
                      : "bg-gradient-to-br from-rose-50/60 via-transparent to-transparent"
                  )}
                />

                {/* Icon — scales up and background intensifies on hover */}
                <div
                  className={cn(
                    "relative flex size-10 items-center justify-center rounded-xl",
                    "transition-all duration-300 group-hover:scale-110",
                    isRed
                      ? "bg-red-50 text-[#e6202f] group-hover:bg-red-100"
                      : "bg-rose-50 text-rose-500 group-hover:bg-rose-100"
                  )}
                >
                  <Icon className="size-5 transition-transform duration-300 group-hover:rotate-[-6deg]" />
                </div>

                {/* Text */}
                <div className="relative">
                  <h3
                    className={cn(
                      "mb-1.5 font-semibold transition-colors duration-300",
                      "text-slate-900 group-hover:text-slate-950",
                    )}
                    style={{ ["--accent" as string]: accentColor }}
                  >
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-500 transition-colors duration-300 group-hover:text-slate-600">
                    {description}
                  </p>
                </div>

                {/* Bottom accent line — slides in from left on hover */}
                <div
                  className={cn(
                    "absolute bottom-0 left-0 h-[2px] w-0 transition-all duration-500 ease-out group-hover:w-full rounded-b-2xl",
                    isRed
                      ? "bg-gradient-to-r from-[#e6202f] to-rose-400"
                      : "bg-gradient-to-r from-rose-400 to-rose-300"
                  )}
                />

              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}