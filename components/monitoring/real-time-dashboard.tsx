"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Activity,
  MapPin,
  Clock,
  User,
  Wrench,
  AlertTriangle,
  CheckCircle,
  Zap,
  Wifi,
  WifiOff,
  Navigation,
  Phone,
  MessageSquare,
  RefreshCw,
  Monitor,
  Server,
  Database,
  Cpu,
  HardDrive,
  Radio,
  Signal,
  Battery,
  Eye,
} from "lucide-react"

// Mock real-time data
const liveRepairs = [
  {
    id: "REP-001",
    technician: "John Smith",
    customer: "TechCorp Manufacturing",
    location: { lat: 34.0522, lng: -118.2437, address: "Los Angeles, CA" },
    status: "in-progress",
    startTime: "09:30",
    estimatedCompletion: "12:30",
    progress: 65,
    lastUpdate: "11:45",
    type: "HVAC Repair",
    priority: "high",
    online: true,
  },
  {
    id: "REP-002",
    technician: "Sarah Johnson",
    customer: "Industrial Solutions Inc",
    location: { lat: 40.7128, lng: -74.0060, address: "New York, NY" },
    status: "diagnostics",
    startTime: "10:00",
    estimatedCompletion: "13:00",
    progress: 30,
    lastUpdate: "11:42",
    type: "Motor Assembly",
    priority: "medium",
    online: true,
  },
  {
    id: "REP-003",
    technician: "Mike Chen",
    customer: "Global Manufacturing Co",
    location: { lat: 37.7749, lng: -122.4194, address: "San Francisco, CA" },
    status: "parts-needed",
    startTime: "08:45",
    estimatedCompletion: "14:00",
    progress: 45,
    lastUpdate: "11:30",
    type: "Sensor Replacement",
    priority: "low",
    online: false,
  },
]

const systemMetrics = [
  { name: "API Latency", value: 142, unit: "ms", status: "good", trend: "-5%" },
  { name: "Database Load", value: 68, unit: "%", status: "warning", trend: "+12%" },
  { name: "Server Uptime", value: 99.9, unit: "%", status: "good", trend: "0%" },
  { name: "Active Connections", value: 1247, unit: "", status: "good", trend: "+8%" },
]

const alerts = [
  {
    id: "ALT-001",
    type: "technician-offline",
    message: "Mike Chen went offline 15 minutes ago",
    severity: "warning",
    timestamp: "11:30",
    acknowledged: false,
  },
  {
    id: "ALT-002",
    type: "repair-delayed",
    message: "REP-005 delayed due to parts shortage",
    severity: "high",
    timestamp: "11:15",
    acknowledged: false,
  },
  {
    id: "ALT-003",
    type: "system-performance",
    message: "Database response time exceeded threshold",
    severity: "medium",
    timestamp: "11:00",
    acknowledged: true,
  },
]

const technicianLocations = [
  {
    id: "TECH-001",
    name: "John Smith",
    location: { lat: 34.0522, lng: -118.2437, address: "Los Angeles, CA" },
    status: "active",
    battery: 78,
    lastSeen: "11:45",
    currentJob: "REP-001",
  },
  {
    id: "TECH-002",
    name: "Sarah Johnson",
    location: { lat: 40.7128, lng: -74.0060, address: "New York, NY" },
    status: "active",
    battery: 92,
    lastSeen: "11:42",
    currentJob: "REP-002",
  },
  {
    id: "TECH-003",
    name: "Mike Chen",
    location: { lat: 37.7749, lng: -122.4194, address: "San Francisco, CA" },
    status: "offline",
    battery: 15,
    lastSeen: "11:30",
    currentJob: "REP-003",
  },
]

export function RealTimeMonitoringDashboard() {
  const [currentTime, setCurrentTime] = useState(new Date())
  const [refreshInterval, setRefreshInterval] = useState(5)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const getStatusColor = (status: string) => {
    switch (status) {
      case "in-progress":
        return "bg-blue-600/20 text-blue-400 border-blue-600/30"
      case "diagnostics":
        return "bg-yellow-600/20 text-yellow-400 border-yellow-600/30"
      case "parts-needed":
        return "bg-orange-600/20 text-orange-400 border-orange-600/30"
      case "completed":
        return "bg-green-600/20 text-green-400 border-green-600/30"
      case "active":
        return "bg-green-600/20 text-green-400 border-green-600/30"
      case "offline":
        return "bg-red-600/20 text-red-400 border-red-600/30"
      default:
        return "bg-gray-600/20 text-gray-400 border-gray-600/30"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high":
        return "bg-red-600/20 text-red-400 border-red-600/30"
      case "medium":
        return "bg-yellow-600/20 text-yellow-400 border-yellow-600/30"
      case "low":
        return "bg-green-600/20 text-green-400 border-green-600/30"
      default:
        return "bg-gray-600/20 text-gray-400 border-gray-600/30"
    }
  }

  const getAlertColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-600/20 text-red-400 border-red-600/30"
      case "medium":
        return "bg-yellow-600/20 text-yellow-400 border-yellow-600/30"
      case "warning":
        return "bg-orange-600/20 text-orange-400 border-orange-600/30"
      default:
        return "bg-gray-600/20 text-gray-400 border-gray-600/30"
    }
  }

  const getMetricStatusColor = (status: string) => {
    switch (status) {
      case "good":
        return "text-green-400"
      case "warning":
        return "text-yellow-400"
      case "critical":
        return "text-red-400"
      default:
        return "text-gray-400"
    }
  }

  const getBatteryColor = (battery: number) => {
    if (battery > 50) return "text-green-400"
    if (battery > 20) return "text-yellow-400"
    return "text-red-400"
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Live Monitoring</h1>
          <p className="text-gray-400">Real-time tracking of repair operations and system status</p>
        </div>
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm text-gray-400">Current Time</p>
            <p className="text-lg font-mono text-white">{currentTime.toLocaleTimeString()}</p>
          </div>
          <Button size="sm" className="bg-green-600 hover:bg-green-700">
            <RefreshCw className="h-4 w-4 mr-2" />
            Auto Refresh ({refreshInterval}s)
          </Button>
        </div>
      </div>

      {/* System Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {systemMetrics.map((metric, index) => (
          <Card key={index} className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">{metric.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-2xl font-bold ${getMetricStatusColor(metric.status)}`}>
                    {metric.value}{metric.unit}
                  </span>
                  <Badge className={getStatusColor(metric.status)}>
                    {metric.trend}
                  </Badge>
                </div>
                <Progress 
                  value={metric.name === "Server Uptime" ? metric.value : metric.value > 100 ? 100 : metric.value} 
                  className="h-2" 
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="repairs" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 bg-gray-800 border-gray-700">
          <TabsTrigger value="repairs" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Live Repairs
          </TabsTrigger>
          <TabsTrigger value="technicians" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Technicians
          </TabsTrigger>
          <TabsTrigger value="alerts" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Alerts
          </TabsTrigger>
          <TabsTrigger value="system" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            System Status
          </TabsTrigger>
        </TabsList>

        <TabsContent value="repairs" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Active Repair Operations</CardTitle>
              <CardDescription className="text-gray-400">
                Real-time tracking of ongoing repair jobs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {liveRepairs.map((repair) => (
                  <div key={repair.id} className="p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-blue-600/20 rounded-md">
                          <Wrench className="h-5 w-5 text-blue-400" />
                        </div>
                        <div>
                          <h4 className="font-medium text-white">{repair.id} - {repair.type}</h4>
                          <p className="text-sm text-gray-400">{repair.customer}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(repair.status)}>
                          {repair.status}
                        </Badge>
                        <Badge className={getPriorityColor(repair.priority)}>
                          {repair.priority}
                        </Badge>
                        {repair.online ? (
                          <Wifi className="h-4 w-4 text-green-400" />
                        ) : (
                          <WifiOff className="h-4 w-4 text-red-400" />
                        )}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-3">
                      <div>
                        <p className="text-gray-400">Technician</p>
                        <p className="text-white flex items-center">
                          <User className="h-3 w-3 mr-1" />
                          {repair.technician}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Location</p>
                        <p className="text-white flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {repair.location.address}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">Started</p>
                        <p className="text-white flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {repair.startTime}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-400">ETA</p>
                        <p className="text-white flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {repair.estimatedCompletion}
                        </p>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Progress</span>
                        <span className="text-white">{repair.progress}% Complete</span>
                      </div>
                      <Progress value={repair.progress} className="h-2" />
                      <p className="text-xs text-gray-400">Last update: {repair.lastUpdate}</p>
                    </div>

                    <div className="flex items-center justify-end space-x-2 mt-3">
                      <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                        <Phone className="h-4 w-4 mr-1" />
                        Call
                      </Button>
                      <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                        <MessageSquare className="h-4 w-4 mr-1" />
                        Message
                      </Button>
                      <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                        <Eye className="h-4 w-4 mr-1" />
                        Track
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="technicians" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Technician Locations</CardTitle>
              <CardDescription className="text-gray-400">
                Real-time tracking of technician locations and status
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {technicianLocations.map((tech) => (
                  <div key={tech.id} className="p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-md ${tech.status === 'active' ? 'bg-green-600/20' : 'bg-red-600/20'}`}>
                          <User className={`h-5 w-5 ${tech.status === 'active' ? 'text-green-400' : 'text-red-400'}`} />
                        </div>
                        <div>
                          <h4 className="font-medium text-white">{tech.name}</h4>
                          <p className="text-sm text-gray-400 flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {tech.location.address}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <div className="text-center">
                          <Badge className={getStatusColor(tech.status)}>
                            {tech.status}
                          </Badge>
                          <p className="text-xs text-gray-400 mt-1">Last seen: {tech.lastSeen}</p>
                        </div>
                        <div className="text-center">
                          <div className={`flex items-center ${getBatteryColor(tech.battery)}`}>
                            <Battery className="h-4 w-4 mr-1" />
                            <span className="text-sm font-medium">{tech.battery}%</span>
                          </div>
                          <p className="text-xs text-gray-400">Battery</p>
                        </div>
                        <div className="text-center">
                          <p className="text-sm text-white">{tech.currentJob}</p>
                          <p className="text-xs text-gray-400">Current Job</p>
                        </div>
                        <div className="flex space-x-1">
                          <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                            <Navigation className="h-4 w-4" />
                          </Button>
                          <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                            <Phone className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Live Alerts & Notifications</CardTitle>
              <CardDescription className="text-gray-400">
                Real-time system alerts and operational notifications
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {alerts.map((alert) => (
                  <div key={alert.id} className={`p-4 border rounded-lg ${alert.acknowledged ? 'bg-gray-700 border-gray-600' : 'bg-yellow-600/10 border-yellow-600/30'}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <AlertTriangle className={`h-5 w-5 mt-0.5 ${alert.acknowledged ? 'text-gray-400' : 'text-yellow-400'}`} />
                        <div>
                          <p className={`font-medium ${alert.acknowledged ? 'text-gray-300' : 'text-white'}`}>
                            {alert.message}
                          </p>
                          <div className="flex items-center space-x-2 mt-1">
                            <Badge className={getAlertColor(alert.severity)}>
                              {alert.severity}
                            </Badge>
                            <span className="text-xs text-gray-400">{alert.timestamp}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex space-x-2">
                        {!alert.acknowledged && (
                          <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                            Acknowledge
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                          <Eye className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Infrastructure Status</CardTitle>
                <CardDescription className="text-gray-400">Core system components health</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Server className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="font-medium text-white">API Gateway</p>
                      <p className="text-sm text-gray-400">Response time: 142ms</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Online</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Database className="h-5 w-5 text-yellow-400" />
                    <div>
                      <p className="font-medium text-white">Database Cluster</p>
                      <p className="text-sm text-gray-400">Load: 68%</p>
                    </div>
                  </div>
                  <Badge className="bg-yellow-600/20 text-yellow-400 border-yellow-600/30">Warning</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Cpu className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="font-medium text-white">Processing Units</p>
                      <p className="text-sm text-gray-400">Utilization: 45%</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Healthy</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <HardDrive className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="font-medium text-white">Storage Systems</p>
                      <p className="text-sm text-gray-400">Usage: 73%</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Normal</Badge>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Network Status</CardTitle>
                <CardDescription className="text-gray-400">Connectivity and communication health</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Radio className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="font-medium text-white">Field Communications</p>
                      <p className="text-sm text-gray-400">3/3 technicians connected</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Connected</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Signal className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="font-medium text-white">GPS Tracking</p>
                      <p className="text-sm text-gray-400">Signal strength: Strong</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Active</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Monitor className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="font-medium text-white">Monitoring Systems</p>
                      <p className="text-sm text-gray-400">All sensors operational</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Online</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Zap className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="font-medium text-white">Real-time Updates</p>
                      <p className="text-sm text-gray-400">Latency: &lt;5ms</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Optimal</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
