import { useQuery } from "@tanstack/react-query"
import { getCompanyProducts } from "@/lib/api/product.api"
import { useAuthStore } from "@/store/auth.store"

export function useCompanyProducts(companyId: string | null | undefined) {
  const accessToken = useAuthStore((s) => s.accessToken)

  return useQuery({
    queryKey: ["company-products", companyId],
    queryFn: () => getCompanyProducts(companyId!, accessToken!),
    enabled: !!companyId && !!accessToken,
    staleTime: 2 * 60 * 1000,
  })
}
