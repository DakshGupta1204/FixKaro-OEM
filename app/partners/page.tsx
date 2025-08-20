import type { Metadata } from "next"
import PartnerNetworkDashboard from "@/components/partners/partner-network-dashboard"

export const metadata: Metadata = {
  title: "Partner Network | OEM Intelligence Platform",
  description: "Manage and optimize your partner ecosystem with comprehensive analytics and performance tracking.",
}

export default function PartnersPage() {
  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <PartnerNetworkDashboard />
    </div>
  )
}
