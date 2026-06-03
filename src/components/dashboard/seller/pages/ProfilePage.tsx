import { useState } from "react"
import {
  User, Building2, Phone, FileText, Briefcase, ShieldCheck,
  MapPin, Globe, Mail, Tag, ChevronDown, ChevronUp, Loader2,
} from "lucide-react"
import { useAuthStore } from "@/store/auth.store"
import { useSellerProfile } from "@/hooks/seller/useSellerProfile"
import { useCompanyDetails } from "@/hooks/seller/useCompanyDetails"

// ── Reusable field tile ─────────────────────────────────────────────────────────
function Tile({
  icon: Icon,
  label,
  value,
}: {
  icon: React.FC<{ className?: string }>
  label: string
  value?: string | null
}) {
  return (
    <div className="flex flex-col gap-1 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
      <div className="flex items-center gap-1.5">
        <Icon className="size-3.5 text-[#e6202f]" />
        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
          {label}
        </span>
      </div>
      <p className="mt-0.5 text-sm font-medium text-slate-800">
        {value || <span className="italic text-slate-400">Not provided</span>}
      </p>
    </div>
  )
}

// ── Status badge ────────────────────────────────────────────────────────────────
function StatusBadge({ status }: { status: string }) {
  const isPending = status === "PENDING"
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
        isPending
          ? "border-amber-100 bg-amber-50 text-amber-600"
          : "border-emerald-100 bg-emerald-50 text-emerald-600"
      }`}
    >
      <ShieldCheck className="size-2.5" />
      {status}
    </span>
  )
}

// ── Loading skeleton ────────────────────────────────────────────────────────────
function Skeleton() {
  return (
    <div className="space-y-3">
      {[1, 2].map((i) => (
        <div key={i} className="grid grid-cols-2 gap-3">
          {[1, 2].map((j) => (
            <div key={j} className="h-16 animate-pulse rounded-xl bg-slate-100" />
          ))}
        </div>
      ))}
    </div>
  )
}

// ── Main component ──────────────────────────────────────────────────────────────
export function ProfilePage() {
  const [showCompany, setShowCompany] = useState(false)
  const user = useAuthStore((s) => s.user)

  const { data: profile, isLoading: profileLoading, isError: profileError, error: profileErr } =
    useSellerProfile()

  const { data: company, isLoading: companyLoading, isError: companyError, error: companyErr } =
    useCompanyDetails(profile?.companyId, showCompany)

  return (
    <div className="space-y-6">

      {/* ── Page header ───────────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        <User className="size-4 text-[#e6202f]" />
        <h2 className="text-lg font-bold text-slate-900">Profile</h2>
      </div>

      {/* ── Seller Profile Card ──────────────────────────────────── */}
      <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

        {/* Card accent line */}
        <div className="mb-5 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#e6202f] to-rose-400" />

        {profileLoading && <Skeleton />}

        {profileError && (
          <p className="text-sm text-[#e6202f]">
            {(profileErr as Error).message}
          </p>
        )}

        {profile && (
          <div className="space-y-5">
            {/* Identity row */}
            <div className="flex items-start gap-4">
              <div className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e6202f] to-rose-400 text-xl font-black text-white shadow-md shadow-red-100">
                {(user?.name?.[0] ?? "S").toUpperCase()}
              </div>
              <div>
                <p className="text-lg font-bold text-slate-900">{user?.name}</p>
                <p className="text-sm text-slate-500">{user?.email}</p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <StatusBadge status={profile.verificationStatus} />
                  <span className="rounded-full border border-slate-100 bg-slate-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                    {profile.employeeRole}
                  </span>
                </div>
              </div>
            </div>

            {/* 4 required profile fields */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Tile icon={Briefcase}  label="Designation"   value={profile.designation} />
              <Tile icon={Building2}  label="Department"    value={profile.department} />
              <Tile icon={Phone}      label="Phone Number"  value={profile.phoneNumber} />
              <Tile icon={FileText}   label="Bio"           value={profile.bio} />
            </div>
          </div>
        )}
      </div>

      {/* ── Show Company Details toggle button ───────────────────── */}
      {profile && (
        <button
          onClick={() => setShowCompany((v) => !v)}
          className="flex w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-sm transition-colors hover:border-red-100 hover:bg-red-50/30"
        >
          <div className="flex items-center gap-2">
            <Building2 className="size-4 text-[#e6202f]" />
            <span className="text-sm font-bold text-slate-800">Company Details</span>
          </div>
          {showCompany
            ? <ChevronUp className="size-4 text-slate-400" />
            : <ChevronDown className="size-4 text-slate-400" />}
        </button>
      )}

      {/* ── Company Card ─────────────────────────────────────────── */}
      {showCompany && (
        <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm">

          <div className="mb-5 h-[2px] w-10 rounded-full bg-gradient-to-r from-[#e6202f] to-rose-400" />

          {companyLoading && (
            <div className="flex items-center gap-2 py-4 text-sm text-slate-400">
              <Loader2 className="size-4 animate-spin text-[#e6202f]" />
              Loading company details…
            </div>
          )}

          {companyError && (
            <p className="text-sm text-[#e6202f]">
              {(companyErr as Error).message}
            </p>
          )}

          {company && (
            <div className="space-y-6">

              {/* Company header */}
              <div className="flex items-start gap-4">
                {company.logoUrl ? (
                  <img
                    src={company.logoUrl}
                    alt={company.name}
                    onError={(e) => { (e.target as HTMLImageElement).style.display = "none" }}
                    className="size-14 rounded-xl border border-slate-100 object-contain p-1"
                  />
                ) : (
                  <div className="flex size-14 items-center justify-center rounded-xl bg-red-50 text-xl font-black text-[#e6202f]">
                    {company.name?.[0]?.toUpperCase() ?? "C"}
                  </div>
                )}
                <div>
                  <p className="text-lg font-bold text-slate-900">{company.name}</p>
                  {company.legalName && (
                    <p className="text-xs text-slate-500">{company.legalName}</p>
                  )}
                  <div className="mt-2">
                    <StatusBadge status={company.verificationStatus} />
                  </div>
                </div>
              </div>

              {/* Description */}
              {company.description && (
                <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                  <div className="mb-1 flex items-center gap-1.5">
                    <FileText className="size-3.5 text-[#e6202f]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Description</span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-700">{company.description}</p>
                </div>
              )}

              {/* Tags */}
              {company.tags?.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-1.5">
                    <Tag className="size-3.5 text-[#e6202f]" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Tags</span>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {company.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-red-100 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-[#e6202f]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Contact grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <Tile icon={Mail}   label="Email"        value={company.email} />
                <Tile icon={Phone}  label="Phone"        value={company.phoneNumber} />
                {company.website && (
                  <div className="flex flex-col gap-1 rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                    <div className="flex items-center gap-1.5">
                      <Globe className="size-3.5 text-[#e6202f]" />
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Website</span>
                    </div>
                    <a
                      href={company.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 truncate text-sm font-medium text-[#e6202f] hover:underline"
                    >
                      {company.website}
                    </a>
                  </div>
                )}
                {company.taxId && (
                  <Tile icon={FileText} label="Tax ID" value={company.taxId} />
                )}
              </div>

              {/* Address */}
              <div className="rounded-xl border border-slate-100 bg-slate-50/60 p-4">
                <div className="mb-2 flex items-center gap-1.5">
                  <MapPin className="size-3.5 text-[#e6202f]" />
                  <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
                    Registered Address
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {[
                    company.addressLine1,
                    company.addressLine2,
                    company.city,
                    company.state,
                    company.postalCode,
                    company.country,
                  ]
                    .filter(Boolean)
                    .join(", ")}
                </p>
              </div>

            </div>
          )}
        </div>
      )}

    </div>
  )
}
