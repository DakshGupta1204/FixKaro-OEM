import type { Metadata } from "next"
import { AuditLogDashboard } from "@/components/audit/audit-log-dashboard"

export const metadata: Metadata = {
  title: "Audit Log | OEM Intelligence Platform",
  description: "Complete traceability and compliance tracking for all repair operations.",
}

export default function AuditPage() {
  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <AuditLogDashboard />
    </div>
  )
}
