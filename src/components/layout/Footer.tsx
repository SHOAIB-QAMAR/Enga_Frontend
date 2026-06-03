import { Link } from "@tanstack/react-router"
import { ArrowUpRight } from "lucide-react"

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-slate-900">

      {/* Subtle red glow top-left */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 size-[500px] rounded-full bg-[#e6202f]/8 blur-3xl"
      />

      {/* Dot grid texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: "radial-gradient(circle, #fff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      {/* Main grid */}
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">

          {/* Col 1 — Brand (wider) */}
          <div className="md:col-span-6">

            {/* Logo */}
            <div className="mb-4 flex items-baseline gap-2">
              <span className="text-2xl font-bold tracking-tight text-white">Enga</span>
              <span className="text-[10px] font-semibold uppercase tracking-widest text-[#e6202f]">
                Sourcing Intelligence
              </span>
            </div>

            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              Leading global trade execution through AI-assisted sourcing,
              verification, and logistics orchestration.
            </p>

            {/* Accent rule */}
            <div className="mt-8 h-px w-12 bg-gradient-to-r from-[#e6202f] to-rose-400" />
          </div>

          {/* Col 2 — Platform */}
          <div className="md:col-span-3">
            <h4 className="mb-5 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Platform
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Sign up", to: "/signup" },
                { label: "Login", to: "/login" },
                { label: "For Sellers", to: "/sellers" },
              ].map(({ label, to }) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="group flex items-center gap-1 text-sm text-slate-400 transition-colors duration-200 hover:text-white"
                  >
                    {label}
                    <ArrowUpRight className="size-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Legal */}
          <div className="md:col-span-3">
            <h4 className="mb-5 text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              Legal
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Privacy Policy", href: "#" },
                { label: "Terms of Service", href: "#" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a
                    href={href}
                    className="group flex items-center gap-1 text-sm text-slate-400 transition-colors duration-200 hover:text-white"
                  >
                    {label}
                    <ArrowUpRight className="size-3 opacity-0 -translate-x-1 transition-all duration-200 group-hover:opacity-100 group-hover:translate-x-0" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

    </footer>
  )
}