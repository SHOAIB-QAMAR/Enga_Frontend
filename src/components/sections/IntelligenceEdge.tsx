import { ShieldAlert, Lock, Zap } from "lucide-react"
import { useEffect, useRef } from "react"

const FEATURES = [
  {
    Icon: ShieldAlert,
    accentColor: "border-red-400",
    iconBg: "bg-red-50 text-[#e6202f]",
    title: "Predictive Risk Mitigation",
    description:
      "Our AI continuously monitors global signals — trade policy shifts, logistics disruptions, and geopolitical events — surfacing supplier risk early so you can act before problems escalate.",
  },
  {
    Icon: Lock,
    accentColor: "border-rose-400",
    iconBg: "bg-rose-50 text-rose-600",
    title: "Zero-Fraud Orientation",
    description:
      "Every supplier in our network undergoes identity verification and physical audit before activation. Fraud-proof operations built into the foundation of every transaction.",
  },
  {
    Icon: Zap,
    accentColor: "border-red-400",
    iconBg: "bg-red-50 text-[#e6202f]",
    title: "60% Faster Search",
    description:
      "Move from requirement to a curated shortlist in minutes — not weeks. AI-assisted matching eliminates the manual grind of traditional supplier discovery.",
  },
]

export function IntelligenceEdge() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const blocks = section.querySelectorAll<HTMLElement>("[data-animate]")
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15 }
    )
    blocks.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="ai-edge" ref={sectionRef} className="bg-white py-24">
      <style>{`
        [data-animate] {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.6s ease, transform 0.6s ease;
        }
        [data-animate].is-visible {
          opacity: 1;
          transform: translateY(0);
        }
        [data-animate]:nth-child(2) { transition-delay: 0.12s; }
        [data-animate]:nth-child(3) { transition-delay: 0.24s; }
      `}</style>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Label + Heading */}
        <div className="mb-16 text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#e6202f]">
            The Intelligence Edge
          </p>
          <h2 className="text-4xl font-bold text-slate-900 md:text-5xl">
            Smarter Sourcing.
          </h2>
        </div>

        {/* Feature blocks */}
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {FEATURES.map(({ Icon, accentColor, iconBg, title, description }) => (
            <div
              key={title}
              data-animate
              className={`border-l-2 pl-6 ${accentColor}`}
            >

              {/* Icon + badge row */}
              <div className="mb-4 flex items-center gap-3">
                <div className={`flex size-9 items-center justify-center rounded-lg ${iconBg}`}>
                  <Icon className="size-4" />
                </div>
              </div>

              <h3 className="mb-2 text-lg font-semibold text-slate-900">{title}</h3>
              <p className="text-sm leading-relaxed text-slate-500">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
