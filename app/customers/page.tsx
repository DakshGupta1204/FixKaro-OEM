import type { Metadata } from "next"
import { CustomerManagementDashboard } from "@/components/customer/customer-management-dashboard"

export const metadata: Metadata = {
  title: "Customer Management | OEM Intelligence Platform",
  description: "Customer satisfaction tracking, NPS/CSAT scores, and complaint management.",
}

export default function CustomersPage() {
  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <CustomerManagementDashboard />
    </div>
  )
}
