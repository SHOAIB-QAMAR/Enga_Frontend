import { useMutation } from "@tanstack/react-query"
import { useNavigate } from "@tanstack/react-router"
import { createCompany } from "@/lib/api/company.api"
import type { CompanyFormValues } from "@/lib/schemas/company.schema"
import { useAuthStore } from "@/store/auth.store"

export function useCreateCompany() {
  const navigate = useNavigate()
  const accessToken = useAuthStore((s) => s.accessToken)

  return useMutation({
    mutationFn: (values: CompanyFormValues) => {
      if (!accessToken) throw new Error("Not authenticated")

      // Strip every key whose value is undefined (produced by the Zod preprocessor
      // when the user left an optional field empty) so those keys are absent from
      // the JSON body rather than sent as null / empty string.
      const payload = Object.fromEntries(
        Object.entries(values).filter(([, v]) => v !== undefined)
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ) as any

      return createCompany(payload, accessToken)
    },
    onSuccess: () => {
      navigate({ to: "/seller-dashboard" })
    },
    onError: (error: Error) => {
      console.error("Company creation failed:", error.message)
    },
  })
}
