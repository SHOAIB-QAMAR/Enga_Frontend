import { SearchCheck, ShieldCheck, PackageCheck } from "lucide-react"
import { useEffect, useRef } from "react"

const PILLARS = [
    {
        Icon: SearchCheck,
        step: "01",
        title: "Sourcing",
        headline: "Find the right supplier, faster.",
        description:
            "AI-assisted matching surfaces verified global manufacturers ranked by fit, capacity, and confidence score — so your team spends time evaluating, not searching.",
        accentFrom: "#e6202f",
        accentTo: "#f43f5e",
        iconBg: "bg-red-50 text-[#e6202f]",
        tagBg: "bg-red-50 text-[#e6202f] border-red-100",
    },
    {
        Icon: ShieldCheck,
        step: "02",
        title: "Verification",
        headline: "Trust built on evidence, not promises.",
        description:
            "On-ground teams conduct physical audits, capture factory-floor evidence, and validate operating standards before any supplier enters your shortlist.",
        accentFrom: "#f43f5e",
        accentTo: "#fb7185",
        iconBg: "bg-rose-50 text-rose-500",
        tagBg: "bg-rose-50 text-rose-600 border-rose-100",
    },
    {
        Icon: PackageCheck,
        step: "03",
        title: "Delivery",
        headline: "End-to-end visibility, zero surprises.",
        description:
            "Live milestone tracking, customs coordination, and last-mile logistics — all surfaced in a single execution timeline from dispatch to your warehouse door.",
        accentFrom: "#e6202f",
        accentTo: "#f43f5e",
        iconBg: "bg-red-50 text-[#e6202f]",
        tagBg: "bg-red-50 text-[#e6202f] border-red-100",
    },
]

export function Services() {
    const sectionRef = useRef<HTMLElement>(null)

    useEffect(() => {
        const section = sectionRef.current
        if (!section) return
        const cards = section.querySelectorAll<HTMLElement>("[data-service-card]")
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("service-visible")
                        observer.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.1 }
        )
        cards.forEach((el) => observer.observe(el))
        return () => observer.disconnect()
    }, [])

    return (
        <section
            id="services"
            ref={sectionRef}
            className="relative bg-white/85 py-24 overflow-hidden"
        >
            <style>{`
        [data-service-card] {
          opacity: 0;
          transform: translateY(32px);
          transition: opacity 0.55s ease, transform 0.55s ease;
        }
        [data-service-card].service-visible {
          opacity: 1;
          transform: translateY(0);
        }
        [data-service-card]:nth-child(2) { transition-delay: 0.12s; }
        [data-service-card]:nth-child(3) { transition-delay: 0.24s; }
      `}</style>

            {/* Faint red glow top-right */}
            <div
                aria-hidden
                className="pointer-events-none absolute -top-40 right-0 size-[500px] rounded-full bg-red-50/60 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Heading */}
                <div className="mb-16 text-center">
                    <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#e6202f]">
                        What We Do
                    </p>
                    <h2 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
                        Three pillars.{" "}
                        <span className="bg-gradient-to-r from-[#e6202f] to-rose-500 bg-clip-text text-transparent">
                            One platform.
                        </span>
                    </h2>
                    <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-500">
                        Every trade operation runs through sourcing, verification, and delivery.
                        Enga handles all three — connected, transparent, and AI-assisted.
                    </p>
                </div>

                {/* Pillar cards */}
                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                    {PILLARS.map(({ Icon, step, title, headline, description, tags, accentFrom, accentTo, iconBg, tagBg }) => (
                        <div
                            key={title}
                            data-service-card
                            className="group relative flex flex-col gap-5 overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_8px_32px_rgba(230,32,47,0.10)] hover:border-red-100"
                        >
                            {/* Step number — faint watermark */}
                            <span
                                className="pointer-events-none absolute top-5 right-6 text-6xl font-black leading-none select-none"
                                style={{
                                    background: `linear-gradient(135deg, ${accentFrom}18, ${accentTo}10)`,
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                }}
                            >
                                {step}
                            </span>

                            {/* Top accent line */}
                            <div
                                className="h-[3px] w-10 rounded-full transition-all duration-500 group-hover:w-16"
                                style={{ background: `linear-gradient(to right, ${accentFrom}, ${accentTo})` }}
                            />

                            {/* Icon */}
                            <div className={`flex size-11 items-center justify-center rounded-2xl ${iconBg} transition-transform duration-300 group-hover:scale-110`}>
                                <Icon className="size-5" />
                            </div>

                            {/* Text */}
                            <div className="flex flex-col gap-2">
                                <p className="text-xs font-bold uppercase tracking-widest text-slate-400">
                                    {title}
                                </p>
                                <h3 className="text-lg font-bold leading-snug text-slate-900">
                                    {headline}
                                </h3>
                                <p className="text-sm leading-relaxed text-slate-500">
                                    {description}
                                </p>
                            </div>

                            {/* Bottom gradient wash on hover */}
                            <div
                                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                style={{
                                    background: `linear-gradient(135deg, ${accentFrom}08 0%, transparent 60%)`,
                                }}
                            />

                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}