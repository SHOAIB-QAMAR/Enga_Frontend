import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "@tanstack/react-router"
import { Loader2, UserCheck, Building2, Phone, FileText } from "lucide-react"
import { sellerProfileSchema, type SellerProfileFormValues } from "@/lib/schemas/seller.schema"
import { useCreateSellerProfile } from "@/hooks/seller/useCreateSellerProfile"
import { useAuthStore } from "@/store/auth.store"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export function SellerProfileSetup() {
  const createProfile = useCreateSellerProfile()
  const user = useAuthStore((s) => s.user)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SellerProfileFormValues>({
    resolver: zodResolver(sellerProfileSchema),
    defaultValues: { designation: "", department: "", phoneNumber: "", bio: "" },
  })

  const onSubmit = (values: SellerProfileFormValues) => {
    createProfile.mutate(values)
  }

  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-slate-50 px-4 py-12">

      {/* Background glow blobs */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 -left-40 size-[500px] rounded-full bg-red-50/70 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -right-40 size-[400px] rounded-full bg-rose-50/60 blur-3xl"
      />

      <div className="relative z-10 w-full max-w-lg">

        {/* Header */}
        <div className="mb-8 text-center">
          <Link to="/" className="inline-flex items-baseline gap-2">
            <span className="text-2xl font-black tracking-tight text-slate-900">Enga</span>
            <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#e6202f]">
              Seller Setup
            </span>
          </Link>

          <div className="mx-auto mt-5 flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#e6202f] to-rose-400 shadow-lg shadow-red-100">
            <UserCheck className="size-7 text-white" />
          </div>

          <h1 className="mt-4 text-2xl font-black tracking-tight text-slate-900">
            Complete Your Seller Profile
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            Hi{user?.name ? `, ${user.name}` : ""}! Before accessing your workspace,
            tell us a bit about your role and company.
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-3xl border border-slate-200 bg-white/90 p-7 shadow-sm backdrop-blur-sm">

          {/* Server error */}
          {createProfile.isError && (
            <div
              role="alert"
              className="mb-5 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-[#e6202f]"
            >
              {createProfile.error.message}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-5">

            {/* Designation */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="designation" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <UserCheck className="size-3.5 text-[#e6202f]" />
                Designation
              </Label>
              <Input
                id="designation"
                placeholder="e.g. Sales Manager"
                {...register("designation")}
                className="rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-[#e6202f]/20 focus-visible:border-[#e6202f]/40"
              />
              {errors.designation && (
                <p className="text-xs text-[#e6202f]">{errors.designation.message}</p>
              )}
            </div>

            {/* Department */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="department" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Building2 className="size-3.5 text-[#e6202f]" />
                Department
              </Label>
              <Input
                id="department"
                placeholder="e.g. Export Sales"
                {...register("department")}
                className="rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-[#e6202f]/20 focus-visible:border-[#e6202f]/40"
              />
              {errors.department && (
                <p className="text-xs text-[#e6202f]">{errors.department.message}</p>
              )}
            </div>

            {/* Phone Number */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="phoneNumber" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <Phone className="size-3.5 text-[#e6202f]" />
                Phone Number
              </Label>
              <Input
                id="phoneNumber"
                type="tel"
                placeholder="+1 234 567 8900"
                {...register("phoneNumber")}
                className="rounded-xl border-slate-200 bg-slate-50 focus-visible:ring-[#e6202f]/20 focus-visible:border-[#e6202f]/40"
              />
              {errors.phoneNumber && (
                <p className="text-xs text-[#e6202f]">{errors.phoneNumber.message}</p>
              )}
            </div>

            {/* Bio */}
            <div className="flex flex-col gap-1.5">
              <Label htmlFor="bio" className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <FileText className="size-3.5 text-[#e6202f]" />
                Bio
                <span className="ml-auto text-[10px] font-normal normal-case tracking-normal text-slate-400">
                  Max 500 characters
                </span>
              </Label>
              <textarea
                id="bio"
                rows={4}
                placeholder="Briefly describe your experience and what you offer as a seller..."
                {...register("bio")}
                className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 outline-none placeholder:text-slate-400 transition-all focus:border-[#e6202f]/40 focus:bg-white focus:ring-2 focus:ring-[#e6202f]/10"
              />
              {errors.bio && (
                <p className="text-xs text-[#e6202f]">{errors.bio.message}</p>
              )}
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={createProfile.isPending}
              className="mt-1 h-11 w-full rounded-xl bg-[#e6202f] text-sm font-bold text-white shadow-md shadow-red-100 hover:bg-[#c91c29] disabled:opacity-70"
            >
              {createProfile.isPending ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="size-4 animate-spin" />
                  Saving profile…
                </span>
              ) : (
                "Complete Setup & Enter Dashboard"
              )}
            </Button>

          </form>
        </div>

        {/* Accent bar */}
        <div className="mx-auto mt-8 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#e6202f] to-rose-400" />
      </div>
    </div>
  )
}
