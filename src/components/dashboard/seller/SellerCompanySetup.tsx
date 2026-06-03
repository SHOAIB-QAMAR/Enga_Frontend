import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "@tanstack/react-router"
import {
  Loader2,
  Building2,
  Globe,
  Phone,
  Mail,
  MapPin,
  Tag,
  FileText,
  X,
  Receipt,
} from "lucide-react"
import { useState, KeyboardEvent } from "react"
import { companySchema, type CompanyFormValues } from "@/lib/schemas/company.schema"
import { useCreateCompany } from "@/hooks/seller/useCreateCompany"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// ── Section wrapper ─────────────────────────────────────────────────────────────
function Section({
  icon: Icon,
  title,
  children,
}: {
  icon: React.FC<{ className?: string }>
  title: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
        <Icon className="size-3.5 text-[#e6202f]" />
        <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500">{title}</h3>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </div>
  )
}

// ── Field wrapper ───────────────────────────────────────────────────────────────
function Field({
  id,
  label,
  error,
  full,
  children,
}: {
  id: string
  label: string
  error?: string
  full?: boolean
  children: React.ReactNode
}) {
  return (
    <div className={`flex flex-col gap-1.5 ${full ? "sm:col-span-2" : ""}`}>
      <Label
        htmlFor={id}
        className="text-[10px] font-bold uppercase tracking-wider text-slate-500"
      >
        {label}
      </Label>
      {children}
      {error && <p className="text-xs text-[#e6202f]">{error}</p>}
    </div>
  )
}

// ── Input class helper ──────────────────────────────────────────────────────────
const inputCls =
  "rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-[#e6202f]/20 focus-visible:border-[#e6202f]/40"

// ── Main component ──────────────────────────────────────────────────────────────
export function SellerCompanySetup() {
  const createCompany = useCreateCompany()
  const [tagInput, setTagInput] = useState("")

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
    watch,
    setValue,
  } = useForm<CompanyFormValues>({
    resolver: zodResolver(companySchema),
    defaultValues: {
      name: "",
      legalName: "",
      description: "",
      tags: [],
      email: "",
      phoneNumber: "",
      website: "",
      logoUrl: "",
      taxId: "",
      addressLine1: "",
      addressLine2: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
    },
  })

  const tags = watch("tags")

  const addTag = () => {
    const trimmed = tagInput.trim()
    if (trimmed && !tags.includes(trimmed) && tags.length < 10) {
      setValue("tags", [...tags, trimmed], { shouldValidate: true })
      setTagInput("")
    }
  }

  const removeTag = (tag: string) => {
    setValue(
      "tags",
      tags.filter((t) => t !== tag),
      { shouldValidate: true }
    )
  }

  const handleTagKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault()
      addTag()
    }
  }

  const onSubmit = (values: CompanyFormValues) => {
    createCompany.mutate(values)
  }

  return (
    <div className="relative flex min-h-screen w-full items-start justify-center overflow-hidden bg-slate-50 px-4 py-12">
      {/* Background glows */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 size-[500px] rounded-full bg-red-50/70 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-40 size-[400px] rounded-full bg-rose-50/60 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-baseline gap-2">
            <span className="text-2xl font-black tracking-tight text-slate-900">Enga</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e6202f]">
              Company Setup
            </span>
          </Link>

          <div className="mx-auto mt-5 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e6202f] to-rose-400 shadow-lg shadow-red-100">
            <Building2 className="size-7 text-white" />
          </div>

          <h1 className="mt-4 text-2xl font-black tracking-tight text-slate-900">
            Set Up Your Company
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            This information helps buyers find and trust your business on the platform.
          </p>

          {/* Step indicator */}
          <div className="mt-5 flex items-center justify-center gap-2">
            <span className="flex items-center gap-1.5 text-xs font-medium text-slate-400">
              <span className="flex size-5 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-600">✓</span>
              Profile
            </span>
            <div className="h-px w-8 bg-slate-200" />
            <span className="flex items-center gap-1.5 text-xs font-bold text-[#e6202f]">
              <span className="flex size-5 items-center justify-center rounded-full bg-red-100 text-[10px] font-bold text-[#e6202f]">2</span>
              Company
            </span>
            <div className="h-px w-8 bg-slate-200" />
            <span className="flex items-center gap-1.5 text-xs font-medium text-slate-300">
              <span className="flex size-5 items-center justify-center rounded-full border border-slate-200 text-[10px] font-bold text-slate-300">3</span>
              Dashboard
            </span>
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-7 shadow-sm backdrop-blur-sm">

          {/* Server error */}
          {createCompany.isError && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-[#e6202f]"
            >
              {createCompany.error.message}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-7">

            {/* ── Company Identity ─────────────────────────────── */}
            <Section icon={Building2} title="Company Identity">
              <Field id="name" label="Company Name *" error={errors.name?.message}>
                <Input id="name" placeholder="Acme Industries" {...register("name")} className={inputCls} />
              </Field>

              <Field id="legalName" label="Legal Name" error={errors.legalName?.message}>
                <Input id="legalName" placeholder="Acme Industries Ltd." {...register("legalName")} className={inputCls} />
              </Field>

              <Field id="description" label="Description" error={errors.description?.message} full>
                <textarea
                  id="description"
                  rows={3}
                  placeholder="What does your company manufacture or supply?"
                  {...register("description")}
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 transition-all focus:border-[#e6202f]/40 focus:bg-white focus:ring-2 focus:ring-[#e6202f]/10"
                />
              </Field>

              {/* Tags input */}
              <Controller
                control={control}
                name="tags"
                render={() => (
                  <Field id="tag-input" label="Tags / Specialisations" error={errors.tags?.message} full>
                    {/* Chips */}
                    {tags.length > 0 && (
                      <div className="mb-2 flex flex-wrap gap-1.5">
                        {tags.map((tag) => (
                          <span
                            key={tag}
                            className="flex items-center gap-1 rounded-full border border-red-100 bg-red-50 px-2.5 py-0.5 text-xs font-semibold text-[#e6202f]"
                          >
                            {tag}
                            <button
                              type="button"
                              onClick={() => removeTag(tag)}
                              className="ml-0.5 rounded-full hover:text-red-700"
                            >
                              <X className="size-2.5" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex gap-2">
                      <input
                        id="tag-input"
                        value={tagInput}
                        onChange={(e) => setTagInput(e.target.value)}
                        onKeyDown={handleTagKeyDown}
                        placeholder='Type a tag and press Enter (e.g. "Electronics")'
                        className="h-9 flex-1 rounded-xl border border-slate-200 bg-slate-50 px-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 focus:border-[#e6202f]/40 focus:bg-white focus:ring-2 focus:ring-[#e6202f]/10"
                      />
                      <button
                        type="button"
                        onClick={addTag}
                        className="flex items-center gap-1 rounded-xl bg-red-50 px-3 py-1.5 text-xs font-bold text-[#e6202f] transition hover:bg-red-100"
                      >
                        <Tag className="size-3" /> Add
                      </button>
                    </div>
                  </Field>
                )}
              />
            </Section>

            {/* ── Contact & Online ─────────────────────────────── */}
            <Section icon={Globe} title="Contact & Online">
              <Field id="email" label="Business Email *" error={errors.email?.message}>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
                  <Input id="email" type="email" placeholder="info@company.com" {...register("email")} className={`pl-8 ${inputCls}`} />
                </div>
              </Field>

              <Field id="phoneNumber" label="Phone Number" error={errors.phoneNumber?.message}>
                <div className="relative">
                  <Phone className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
                  <Input id="phoneNumber" type="tel" placeholder="+1 234 567 8900" {...register("phoneNumber")} className={`pl-8 ${inputCls}`} />
                </div>
              </Field>

              <Field id="website" label="Website" error={errors.website?.message}>
                <div className="relative">
                  <Globe className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-slate-400" />
                  <Input id="website" placeholder="https://company.com" {...register("website")} className={`pl-8 ${inputCls}`} />
                </div>
              </Field>

              <Field id="logoUrl" label="Logo URL (optional)" error={errors.logoUrl?.message}>
                <Input id="logoUrl" placeholder="https://cdn.company.com/logo.png" {...register("logoUrl")} className={inputCls} />
              </Field>
            </Section>

            {/* ── Legal ─────────────────────────────── */}
            <Section icon={Receipt} title="Legal">
              <Field id="taxId" label="Tax ID / GST / VAT" error={errors.taxId?.message} full>
                <Input id="taxId" placeholder="e.g. US-EIN-12-3456789" {...register("taxId")} className={inputCls} />
              </Field>
            </Section>

            {/* ── Address ─────────────────────────────── */}
            <Section icon={MapPin} title="Registered Address">
              <Field id="addressLine1" label="Address Line 1 *" error={errors.addressLine1?.message} full>
                <Input id="addressLine1" placeholder="123 Factory Road" {...register("addressLine1")} className={inputCls} />
              </Field>

              <Field id="addressLine2" label="Address Line 2" error={errors.addressLine2?.message} full>
                <Input id="addressLine2" placeholder="Suite 400 (optional)" {...register("addressLine2")} className={inputCls} />
              </Field>

              <Field id="city" label="City *" error={errors.city?.message}>
                <Input id="city" placeholder="Shenzhen" {...register("city")} className={inputCls} />
              </Field>

              <Field id="state" label="State / Province *" error={errors.state?.message}>
                <Input id="state" placeholder="Guangdong" {...register("state")} className={inputCls} />
              </Field>

              <Field id="postalCode" label="Postal Code *" error={errors.postalCode?.message}>
                <Input id="postalCode" placeholder="518000" {...register("postalCode")} className={inputCls} />
              </Field>

              <Field id="country" label="Country *" error={errors.country?.message}>
                <Input id="country" placeholder="China" {...register("country")} className={inputCls} />
              </Field>
            </Section>

            {/* Submit */}
            <Button
              type="submit"
              disabled={createCompany.isPending}
              className="mt-1 h-11 w-full rounded-xl bg-[#e6202f] text-sm font-bold text-white shadow-md shadow-red-100 hover:bg-[#c91c29] disabled:opacity-70"
            >
              {createCompany.isPending ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Saving company…
                </span>
              ) : (
                "Save Company & Enter Dashboard →"
              )}
            </Button>

          </form>
        </div>

        <div className="mx-auto mt-8 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#e6202f] to-rose-400" />
      </div>
    </div>
  )
}
