import { Link } from "@tanstack/react-router"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

const BENEFITS = [
    "Profile your factory and strengths",
    "Be matched to relevant buyer needs",
    "Build confidence with verification workflows",
    "Track operational execution with transparency",
]

export function SellerPage() {
    return (
        <main
            className="relative w-full min-h-screen bg-slate-50/80"
            style={{
                backgroundSize: "32px 32px",
            }}
        >
            <div className="mx-auto max-w-6xl px-6 py-10">

                {/* Header */}
                <header className="mb-8 flex items-center justify-between">
                    <Link to="/" className="flex items-baseline gap-2">
                        <span className="text-xl font-bold tracking-tight text-slate-900">Enga</span>
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-[#e6202f]">
                            for Sellers
                        </span>
                    </Link>
                </header>

                {/* Hero card */}
                <section className="relative grid gap-6 overflow-hidden rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-sm backdrop-blur-sm md:grid-cols-[1.2fr_1fr] md:items-center">

                    {/* Red glow blob */}
                    <div
                        aria-hidden
                        className="pointer-events-none absolute -top-24 -left-24 size-[300px] rounded-full bg-red-100/50 blur-3xl"
                    />

                    {/* Left — copy */}
                    <div className="relative">
                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.12em] text-[#e6202f]">
                            Grow with verified global demand
                        </p>

                        <h2 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                            Join as a seller and get discovered by{" "}
                            <span className="bg-gradient-to-r from-[#e6202f] to-rose-500 bg-clip-text text-transparent">
                                serious sourcing teams.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-500">
                            We help showcase your capabilities, build trust with buyers through transparent
                            data, and support end-to-end execution from qualification to delivery visibility.
                        </p>

                        <div className="mt-6 flex flex-wrap gap-3">
                            <Button
                                size="default"
                                className="rounded-full bg-[#e6202f] px-6 text-sm text-white shadow-md shadow-red-100 hover:bg-[#c91c29]"
                                asChild
                            >
                                <Link to="/signup?accountType=seller">Sign up as Seller</Link>
                            </Button>

                            <Button
                                size="default"
                                variant="outline"
                                className="rounded-full border-slate-300 bg-white px-6 text-sm text-slate-700 shadow-sm hover:border-red-300 hover:text-[#e6202f]"
                                asChild
                            >
                                <Link to="/login?accountType=seller">Seller Login</Link>
                            </Button>
                        </div>
                    </div>

                    {/* Right — benefits card */}
                    <div className="relative space-y-2.5 rounded-2xl border border-slate-100 bg-slate-50/80 p-5">
                        <div className="mb-3 h-[2px] w-64 rounded-full bg-gradient-to-r from-[#e6202f] to-rose-400" />
                        {BENEFITS.map((benefit) => (
                            <div key={benefit} className="flex items-start gap-2.5">
                                <span className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-red-50">
                                    <Check className="size-2.5 text-[#e6202f]" strokeWidth={2.5} />
                                </span>
                                <p className="text-sm leading-relaxed text-slate-700">{benefit}</p>
                            </div>
                        ))}
                    </div>

                </section>
            </div>
        </main>
    )
}