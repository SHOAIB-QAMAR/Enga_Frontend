import { useQuery } from "@tanstack/react-query"
import { getSellerProfileById } from "@/lib/api/seller.api"
import { useAuthStore } from "@/store/auth.store"

export function useSellerProfile() {
  const sellerProfileId = useAuthStore((s) => s.sellerProfileId)
  const accessToken = useAuthStore((s) => s.accessToken)

  return useQuery({
    queryKey: ["seller-profile", sellerProfileId],
    queryFn: () => getSellerProfileById(sellerProfileId!, accessToken!),
    enabled: !!sellerProfileId && !!accessToken,
    staleTime: 5 * 60 * 1000, // 5 min
  })
}
