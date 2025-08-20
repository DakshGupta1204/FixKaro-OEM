import type { Metadata } from "next"
import { RealTimeMonitoringDashboard } from "@/components/monitoring/real-time-dashboard"

export const metadata: Metadata = {
  title: "Live Monitoring | OEM Intelligence Platform",
  description: "Real-time monitoring of repair operations, technician locations, and system status.",
}

export default function MonitoringPage() {
  return (
    <div className="min-h-screen bg-gray-900 p-6">
      <RealTimeMonitoringDashboard />
    </div>
  )
}
