import { createFileRoute } from "@tanstack/react-router"
import { SellerPage } from "@/components/sections/SellerPage"

export const Route = createFileRoute("/sellers")({
    component: SellerPage,
})