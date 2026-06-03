import { Link } from "@tanstack/react-router"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetClose,
} from "@/components/ui/sheet"
import { useUIStore } from "@/store/ui.store"

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Ecosystem", href: "#ecosystem" },
  { label: "Intelligence Edge", href: "#ai-edge" },
]

export function Navbar() {
  const { isMobileMenuOpen, setMobileMenuOpen } = useUIStore()

  const handleNavClick = (href: string) => {
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-md shadow-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Left — Brand */}
        <Link to="/" className="flex items-center">
          <img
            src="/enga_logo.webp"
            alt="Enga — Sourcing Intelligence"
            className="h-8 w-auto object-contain"
          />
        </Link>

        {/* Center — Desktop nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              onClick={() => handleNavClick(link.href)}
              className="text-sm font-medium text-slate-500 transition-colors hover:text-[#e6202f]"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right — Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" className="text-slate-600 hover:text-[#e6202f]" asChild>
            <Link to="/login">Login</Link>
          </Button>
          <Button
            className="rounded-full bg-[#e6202f] px-5 text-white hover:bg-[#c91c29] shadow-sm pointer-events-auto"
            asChild
          >
            <Link to="/signup">Sign Up</Link>
          </Button>
        </div>

        {/* Mobile — Hamburger + Sheet */}
        <div className="md:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <button
                aria-label="Open menu"
                className="flex items-center justify-center rounded-md p-2 text-slate-500 hover:text-slate-900"
              >
                <Menu className="size-5" />
              </button>
            </SheetTrigger>

            <SheetContent side="right" className="bg-white">
              <SheetHeader>
                <SheetTitle>
                  <span className="text-slate-900">Enga</span>
                </SheetTitle>
              </SheetHeader>

              <nav className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <button
                    key={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="rounded-md px-3 py-2 text-left text-sm font-medium text-slate-600 transition-colors hover:bg-red-50 hover:text-[#e6202f]"
                  >
                    {link.label}
                  </button>
                ))}
              </nav>

              <div className="mt-auto flex flex-col gap-3 pt-6">
                <SheetClose asChild>
                  <Button variant="outline" className="w-full border-slate-200" asChild>
                    <Link to="/login">Login</Link>
                  </Button>
                </SheetClose>
                <SheetClose asChild>
                  <Button className="w-full rounded-full bg-[#e6202f] text-white hover:bg-[#c91c29]" asChild>
                    <Link to="/signup">Sign Up</Link>
                  </Button>
                </SheetClose>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}
