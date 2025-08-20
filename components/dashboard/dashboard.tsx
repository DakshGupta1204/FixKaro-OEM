"use client"

import { useAuth } from "@/components/auth/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  TrendingUp,
  Users,
  Settings,
  LogOut,
  Bell,
  Calendar,
  Activity,
  DollarSign,
  AlertTriangle,
  CheckCircle,
  Zap,
  Globe,
  ArrowUpRight,
  ArrowDownRight,
  Filter,
  Download,
  MapPin,
  Wrench,
  Shield,
  Cpu,
  Home,
  Package,
  FlaskConical,
  Menu,
  X,
  Target,
  Clock,
  Award,
  BarChart3,
  User,
} from "lucide-react"
import {
  Line,
  AreaChart,
  Area,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
} from "recharts"
import { useState } from "react"

// Mock data for charts
const revenueData = [
  { month: "Jan", revenue: 2100000, target: 2000000 },
  { month: "Feb", revenue: 2300000, target: 2200000 },
  { month: "Mar", revenue: 2150000, target: 2100000 },
  { month: "Apr", revenue: 2400000, target: 2300000 },
  { month: "May", revenue: 2600000, target: 2400000 },
  { month: "Jun", revenue: 2800000, target: 2500000 },
]

const serviceData = [
  { name: "Completed", value: 847, color: "#22c55e" },
  { name: "In Progress", value: 234, color: "#16a34a" },
  { name: "Pending", value: 166, color: "#15803d" },
]

const performanceData = [
  { region: "North America", efficiency: 94, issues: 12, revenue: 1200000 },
  { region: "Europe", efficiency: 91, issues: 18, revenue: 980000 },
  { region: "Asia Pacific", efficiency: 88, issues: 23, revenue: 750000 },
  { region: "Latin America", efficiency: 85, issues: 15, revenue: 420000 },
]

// Detailed data for modals
const revenueDetailData = [
  { month: "Jan", revenue: 2100000, target: 2000000, growth: 5.2 },
  { month: "Feb", revenue: 2300000, target: 2200000, growth: 9.5 },
  { month: "Mar", revenue: 2150000, target: 2100000, growth: -6.5 },
  { month: "Apr", revenue: 2400000, target: 2300000, growth: 11.6 },
  { month: "May", revenue: 2600000, target: 2400000, growth: 8.3 },
  { month: "Jun", revenue: 2800000, target: 2500000, growth: 7.7 },
]

const serviceDetailData = [
  { category: "Installation", completed: 234, inProgress: 45, pending: 23, total: 302 },
  { category: "Maintenance", completed: 189, inProgress: 67, pending: 34, total: 290 },
  { category: "Repair", completed: 156, inProgress: 89, pending: 67, total: 312 },
  { category: "Upgrade", completed: 123, inProgress: 33, pending: 42, total: 198 },
  { category: "Inspection", completed: 145, inProgress: 0, pending: 0, total: 145 },
]

const criticalIssuesData = [
  { id: "CI-001", title: "Server Overload in NA Region", priority: "Critical", assignee: "John Doe", timeOpen: "2h", category: "Infrastructure" },
  { id: "CI-002", title: "Database Connection Timeout", priority: "High", assignee: "Jane Smith", timeOpen: "4h", category: "Database" },
  { id: "CI-003", title: "API Rate Limit Exceeded", priority: "Medium", assignee: "Bob Wilson", timeOpen: "1h", category: "API" },
  { id: "CI-004", title: "Memory Leak in Payment Service", priority: "Critical", assignee: "Alice Brown", timeOpen: "6h", category: "Payment" },
  { id: "CI-005", title: "SSL Certificate Expiring Soon", priority: "High", assignee: "Mike Johnson", timeOpen: "12h", category: "Security" },
]

const successRateData = [
  { week: "Week 1", rate: 92.1, target: 90 },
  { week: "Week 2", rate: 93.5, target: 90 },
  { week: "Week 3", rate: 91.8, target: 90 },
  { week: "Week 4", rate: 94.2, target: 90 },
]

export function Dashboard() {
  const { user, logout } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [modalOpen, setModalOpen] = useState<string | null>(null)

  const openModal = (modalType: string) => {
    console.log('Opening modal:', modalType)
    setModalOpen(modalType)
  }

  const closeModal = () => {
    console.log('Closing modal')
    setModalOpen(null)
  }

  const getRoleColor = (role: string) => {
    switch (role) {
      case "oem_executive":
        return "bg-primary text-primary-foreground"
      case "service_manager":
        return "bg-green-600 text-white"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "oem_executive":
        return "OEM Executive"
      case "service_manager":
        return "Service Manager"
      case "technician":
        return "Technician"
      default:
        return role
    }
  }

  const navigationItems = [
    { name: "Dashboard", icon: Home, href: "/", active: true },
    { name: "Analytics", icon: TrendingUp, href: "/analytics" },
    { name: "Products", icon: Package, href: "/products" },
    { name: "Research", icon: FlaskConical, href: "/research" },
    { name: "Revenue", icon: DollarSign, href: "/revenue" },
    { name: "Partners", icon: Users, href: "/partners" },
    { name: "Customers", icon: User, href: "/customers" },
    { name: "Live Monitor", icon: Activity, href: "/monitoring" },
    { name: "Audit Log", icon: Shield, href: "/audit" },
  ]

  return (
    <div className="min-h-screen bg-gray-900 flex">
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-gray-800 border-r border-gray-700 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex items-center justify-between h-16 px-6 border-b border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-green-600 rounded-lg">
              <Wrench className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">FixKaro</h1>
              <p className="text-xs text-gray-400">OEM Intelligence</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden text-gray-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigationItems.map((item) => (
            <Button
              key={item.name}
              variant={item.active ? "default" : "ghost"}
              className={`w-full justify-start space-x-3 h-12 ${
                item.active
                  ? "bg-green-600 text-white hover:bg-green-700"
                  : "text-gray-300 hover:bg-gray-700 hover:text-white"
              }`}
              onClick={() => {
                if (item.href !== "/") {
                  window.location.href = item.href
                }
                setSidebarOpen(false)
              }}
            >
              <item.icon className="h-5 w-5" />
              <span className="font-medium">{item.name}</span>
            </Button>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-700">
          <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
            <Avatar className="h-10 w-10">
              <AvatarImage src="/placeholder.svg" />
              <AvatarFallback className="bg-green-600 text-white">{user?.name?.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user?.name}</p>
              <Badge variant="secondary" className={`text-xs ${getRoleColor(user?.role || "")}`}>
                {getRoleLabel(user?.role || "")}
              </Badge>
            </div>
          </div>
          <Button
            variant="ghost"
            className="w-full justify-start space-x-3 h-10 mt-3 text-gray-400 hover:text-white hover:bg-gray-700"
            onClick={logout}
          >
            <LogOut className="h-4 w-4" />
            <span>Sign Out</span>
          </Button>
        </div>
      </aside>

      <div className="flex-1 lg:ml-0">
        <header className="lg:hidden bg-gray-800 border-b border-gray-700 px-4 py-3">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </Button>
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" className="relative text-gray-400 hover:text-white">
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </Button>
            </div>
          </div>
        </header>

        <header className="hidden lg:block bg-gray-800 border-b border-gray-700 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="space-y-1">
              <h2 className="text-2xl font-bold text-white">Welcome back, {user?.name?.split(" ")[0]}</h2>
              <div className="flex items-center space-x-4 text-gray-400">
                <span className="text-sm">Last updated: {new Date().toLocaleTimeString()}</span>
                <div className="flex items-center space-x-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-sm">Live data</span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              
              <Button
                variant="outline"
                size="sm"
                className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
              >
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="relative bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700"
              >
                <Bell className="h-4 w-4" />
                <span className="absolute -top-1 -right-1 h-2 w-2 bg-red-500 rounded-full"></span>
              </Button>
            </div>
          </div>
        </header>

        <main className="p-6 space-y-6">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card 
              className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-colors cursor-pointer"
              onClick={() => openModal('revenue')}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Total Revenue</CardTitle>
                <div className="flex items-center space-x-1">
                  <ArrowUpRight className="h-3 w-3 text-green-400" />
                  <DollarSign className="h-4 w-4 text-gray-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">$2.8M</div>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-400">
                    <span className="text-green-400 font-medium">+12.5%</span> from last month
                  </p>
                  <Progress value={85} className="w-16 h-1" />
                </div>
              </CardContent>
            </Card>

            <Card 
              className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-colors cursor-pointer"
              onClick={() => openModal('services')}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Active Services</CardTitle>
                <div className="flex items-center space-x-1">
                  <ArrowUpRight className="h-3 w-3 text-green-400" />
                  <Activity className="h-4 w-4 text-gray-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">1,247</div>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-400">
                    <span className="text-green-400 font-medium">+8.2%</span> from last month
                  </p>
                  <Progress value={78} className="w-16 h-1" />
                </div>
              </CardContent>
            </Card>

            <Card 
              className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-colors cursor-pointer"
              onClick={() => openModal('issues')}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Critical Issues</CardTitle>
                <div className="flex items-center space-x-1">
                  <ArrowDownRight className="h-3 w-3 text-red-400" />
                  <AlertTriangle className="h-4 w-4 text-gray-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">23</div>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-400">
                    <span className="text-red-400 font-medium">+3</span> from yesterday
                  </p>
                  <Progress value={23} className="w-16 h-1" />
                </div>
              </CardContent>
            </Card>

            <Card 
              className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-colors cursor-pointer"
              onClick={() => openModal('successRate')}
            >
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-400">Success Rate</CardTitle>
                <div className="flex items-center space-x-1">
                  <ArrowUpRight className="h-3 w-3 text-green-400" />
                  <CheckCircle className="h-4 w-4 text-gray-400" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-white">94.2%</div>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-400">
                    <span className="text-green-400 font-medium">+2.1%</span> from last month
                  </p>
                  <Progress value={94} className="w-16 h-1" />
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <Card 
              className="lg:col-span-2 bg-gray-800 border-gray-700 cursor-pointer hover:border-gray-600 transition-colors"
              onClick={() => openModal('revenuePerformance')}
            >
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-white">Revenue Performance</CardTitle>
                    <CardDescription className="text-gray-400">Monthly revenue vs targets</CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                    >
                      6M
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                    >
                      1Y
                    </Button>
                    <Button size="sm" className="bg-green-600 hover:bg-green-700">
                      All
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#F3F4F6",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.2}
                      strokeWidth={2}
                    />
                    <Line type="monotone" dataKey="target" stroke="#9CA3AF" strokeDasharray="5 5" />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card 
              className="bg-gray-800 border-gray-700 cursor-pointer hover:border-gray-600 transition-colors"
              onClick={() => openModal('serviceStatus')}
            >
              <CardHeader>
                <CardTitle className="text-white">Service Status</CardTitle>
                <CardDescription className="text-gray-400">Current service distribution</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <RechartsPieChart>
                    <Pie
                      data={serviceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {serviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#FFFFFF",
                      }}
                      labelStyle={{ color: "#FFFFFF" }}
                      itemStyle={{ color: "#FFFFFF" }}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="space-y-2 mt-4">
                  {serviceData.map((item, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-gray-300">{item.name}</span>
                      </div>
                      <span className="font-medium text-white">{item.value}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="h-5 w-5 text-gray-400" />
                  <span className="text-white">Regional Performance</span>
                </CardTitle>
                <CardDescription className="text-gray-400">Efficiency and issues by region</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {performanceData.map((region, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-gray-400" />
                          <span className="font-medium text-white">{region.region}</span>
                        </div>
                        <div className="flex items-center space-x-4 text-sm">
                          <span className="text-green-400">{region.efficiency}%</span>
                          <span className="text-red-400">{region.issues} issues</span>
                          <span className="font-medium text-white">${(region.revenue / 1000000).toFixed(1)}M</span>
                        </div>
                      </div>
                      <Progress value={region.efficiency} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-gray-400" />
                  <span className="text-white">System Health</span>
                </CardTitle>
                <CardDescription className="text-gray-400">Real-time system monitoring</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Cpu className="h-5 w-5 text-green-400" />
                      <div>
                        <p className="font-medium text-white">CPU Usage</p>
                        <p className="text-sm text-gray-400">Processing load</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-white">67%</p>
                      <Progress value={67} className="w-20 h-2 mt-1" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Zap className="h-5 w-5 text-green-400" />
                      <div>
                        <p className="font-medium text-white">Response Time</p>
                        <p className="text-sm text-gray-400">Average API response</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-white">142ms</p>
                      <p className="text-xs text-green-400">Excellent</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Wrench className="h-5 w-5 text-green-400" />
                      <div>
                        <p className="font-medium text-white">Active Connections</p>
                        <p className="text-sm text-gray-400">Live service connections</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-white">1,247</p>
                      <p className="text-xs text-green-400">+8.2%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Quick Actions</CardTitle>
              <CardDescription className="text-gray-400">Access frequently used features and tools</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => (window.location.href = "/analytics")}
                >
                  <TrendingUp className="h-6 w-6 text-green-400" />
                  <span>Analytics</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => (window.location.href = "/products")}
                >
                  <Calendar className="h-6 w-6 text-green-400" />
                  <span>Products</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => (window.location.href = "/research")}
                >
                  <Activity className="h-6 w-6 text-green-400" />
                  <span>Research</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => (window.location.href = "/revenue")}
                >
                  <DollarSign className="h-6 w-6 text-green-400" />
                  <span>Revenue</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => (window.location.href = "/partners")}
                >
                  <Users className="h-6 w-6 text-green-400" />
                  <span>Partners</span>
                </Button>
                <Button
                  variant="outline"
                  className="h-20 flex-col space-y-2 bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700 hover:text-white"
                  onClick={() => (window.location.href = "/settings")}
                >
                  <Settings className="h-6 w-6 text-green-400" />
                  <span>Settings</span>
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Recent Activity</CardTitle>
              <CardDescription className="text-gray-400">
                Latest updates and notifications from your network
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-300">Service request completed</p>
                    <p className="text-xs text-gray-400">TechCorp Unit #TC-4521 - 2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-300">New partner onboarded</p>
                    <p className="text-xs text-gray-400">ServicePro Solutions - 4 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-300">Analytics report generated</p>
                    <p className="text-xs text-gray-400">Q4 Performance Summary - 6 hours ago</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>

      {/* Revenue Modal */}
      <Dialog open={modalOpen === 'revenue'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="max-w-4xl max-h-[90vh] bg-gray-800 border-gray-700 text-white overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <DollarSign className="h-6 w-6 text-green-400" />
              <span>Revenue Analytics</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Detailed revenue analysis and trends over time
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Target className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="text-sm text-gray-400">Monthly Target</p>
                      <p className="text-xl font-bold text-white">$2.5M</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <TrendingUp className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="text-sm text-gray-400">Growth Rate</p>
                      <p className="text-xl font-bold text-white">+12.5%</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Award className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="text-sm text-gray-400">Best Month</p>
                      <p className="text-xl font-bold text-white">June</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Revenue vs Target Trend</h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={revenueDetailData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1F2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                      color: "#F3F4F6",
                    }}
                  />
                  <Line type="monotone" dataKey="revenue" stroke="#22c55e" strokeWidth={3} />
                  <Line type="monotone" dataKey="target" stroke="#9CA3AF" strokeDasharray="5 5" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Services Modal */}
      <Dialog open={modalOpen === 'services'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="max-w-4xl max-h-[90vh] bg-gray-800 border-gray-700 text-white overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Activity className="h-6 w-6 text-green-400" />
              <span>Active Services Overview</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Detailed breakdown of all active services by category
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Service Categories</h3>
                <div className="space-y-3">
                  {serviceDetailData.map((service, index) => (
                    <div key={index} className="p-3 bg-gray-700 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{service.category}</span>
                        <span className="text-sm text-gray-400">Total: {service.total}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm">
                        <div className="text-green-400">✓ {service.completed}</div>
                        <div className="text-yellow-400">⏳ {service.inProgress}</div>
                        <div className="text-gray-400">⏸ {service.pending}</div>
                      </div>
                      <Progress value={(service.completed / service.total) * 100} className="mt-2 h-2" />
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Service Distribution</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={serviceDetailData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="category" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#FFFFFF",
                      }}
                      labelStyle={{ color: "#FFFFFF" }}
                      itemStyle={{ color: "#FFFFFF" }}
                    />
                    <Bar dataKey="completed" fill="#22c55e" />
                    <Bar dataKey="inProgress" fill="#eab308" />
                    <Bar dataKey="pending" fill="#6b7280" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Critical Issues Modal */}
      <Dialog open={modalOpen === 'issues'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="max-w-4xl max-h-[90vh] bg-gray-800 border-gray-700 text-white overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-6 w-6 text-red-400" />
              <span>Critical Issues</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Active critical issues requiring immediate attention
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            {criticalIssuesData.map((issue, index) => (
              <Card key={index} className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <Badge 
                          variant={issue.priority === 'Critical' ? 'destructive' : issue.priority === 'High' ? 'default' : 'secondary'}
                          className={issue.priority === 'Critical' ? 'bg-red-600' : issue.priority === 'High' ? 'bg-orange-600' : 'bg-yellow-600'}
                        >
                          {issue.priority}
                        </Badge>
                        <span className="text-sm text-gray-400">#{issue.id}</span>
                      </div>
                      <h4 className="font-semibold text-white mb-1">{issue.title}</h4>
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <span>Assignee: {issue.assignee}</span>
                        <span>Category: {issue.category}</span>
                        <span className="flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>Open for {issue.timeOpen}</span>
                        </span>
                      </div>
                    </div>
                    <Button size="sm" variant="outline" className="bg-transparent border-gray-600">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </DialogContent>
      </Dialog>

      {/* Success Rate Modal */}
      <Dialog open={modalOpen === 'successRate'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="max-w-4xl max-h-[90vh] bg-gray-800 border-gray-700 text-white overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <CheckCircle className="h-6 w-6 text-green-400" />
              <span>Success Rate Analytics</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Service success rate trends and performance metrics
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Current Rate</p>
                    <p className="text-2xl font-bold text-green-400">94.2%</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Target Rate</p>
                    <p className="text-2xl font-bold text-white">90.0%</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4">
                  <div className="text-center">
                    <p className="text-sm text-gray-400">Improvement</p>
                    <p className="text-2xl font-bold text-green-400">+2.1%</p>
                  </div>
                </CardContent>
              </Card>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Weekly Success Rate</h3>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={successRateData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="week" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" domain={[85, 100]} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#1F2937",
                      border: "1px solid #374151",
                      borderRadius: "8px",
                      color: "#F3F4F6",
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="rate"
                    stroke="#22c55e"
                    fill="#22c55e"
                    fillOpacity={0.3}
                    strokeWidth={3}
                  />
                  <Line type="monotone" dataKey="target" stroke="#9CA3AF" strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Revenue Performance Modal */}
      <Dialog open={modalOpen === 'revenuePerformance'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="max-w-6xl max-h-[90vh] bg-gray-800 border-gray-700 text-white overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <BarChart3 className="h-6 w-6 text-green-400" />
              <span>Revenue Performance Deep Dive</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Comprehensive revenue analysis with detailed breakdowns and forecasting
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-gray-400">YTD Revenue</p>
                  <p className="text-xl font-bold text-white">$14.2M</p>
                  <p className="text-sm text-green-400">+8.7% vs target</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-gray-400">Avg Monthly</p>
                  <p className="text-xl font-bold text-white">$2.37M</p>
                  <p className="text-sm text-green-400">Above target</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-gray-400">Best Quarter</p>
                  <p className="text-xl font-bold text-white">Q2 2024</p>
                  <p className="text-sm text-green-400">$7.3M</p>
                </CardContent>
              </Card>
              <Card className="bg-gray-700 border-gray-600">
                <CardContent className="p-4 text-center">
                  <p className="text-sm text-gray-400">Forecast</p>
                  <p className="text-xl font-bold text-white">$3.1M</p>
                  <p className="text-sm text-green-400">July target</p>
                </CardContent>
              </Card>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Monthly Revenue Trend</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={revenueDetailData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#F3F4F6",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stroke="#22c55e"
                      fill="#22c55e"
                      fillOpacity={0.3}
                      strokeWidth={3}
                    />
                    <Line type="monotone" dataKey="target" stroke="#9CA3AF" strokeDasharray="5 5" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Growth Rate by Month</h3>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueDetailData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#F3F4F6",
                      }}
                    />
                    <Bar dataKey="growth" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Service Status Modal */}
      <Dialog open={modalOpen === 'serviceStatus'} onOpenChange={(open) => !open && closeModal()}>
        <DialogContent className="max-w-4xl max-h-[90vh] bg-gray-800 border-gray-700 text-white overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Activity className="h-6 w-6 text-green-400" />
              <span>Service Status Details</span>
            </DialogTitle>
            <DialogDescription className="text-gray-400">
              Comprehensive view of all service categories and their current status
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {serviceData.map((item, index) => (
                <Card key={index} className="bg-gray-700 border-gray-600">
                  <CardContent className="p-4 text-center">
                    <div className="w-4 h-4 rounded-full mx-auto mb-2" style={{ backgroundColor: item.color }}></div>
                    <p className="text-sm text-gray-400">{item.name}</p>
                    <p className="text-2xl font-bold text-white">{item.value}</p>
                    <p className="text-sm text-gray-400">{((item.value / 1247) * 100).toFixed(1)}% of total</p>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div>
                <h3 className="text-lg font-semibold mb-4">Service Distribution</h3>
                <ResponsiveContainer width="100%" height={250}>
                  <RechartsPieChart>
                    <Pie
                      data={serviceData}
                      cx="50%"
                      cy="50%"
                      innerRadius={50}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                      label={(entry) => `${entry.name}: ${entry.value}`}
                      labelLine={false}
                    >
                      {serviceData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#FFFFFF",
                      }}
                      labelStyle={{ color: "#FFFFFF" }}
                      itemStyle={{ color: "#FFFFFF" }}
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-4">Service Categories Breakdown</h3>
                <div className="space-y-4">
                  {serviceDetailData.map((service, index) => (
                    <div key={index} className="p-3 bg-gray-700 rounded-lg">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-medium">{service.category}</span>
                        <span className="text-sm text-gray-400">Total: {service.total}</span>
                      </div>
                      <div className="grid grid-cols-3 gap-2 text-sm mb-2">
                        <div className="text-green-400 flex items-center space-x-1">
                          <CheckCircle className="h-3 w-3" />
                          <span>{service.completed}</span>
                        </div>
                        <div className="text-yellow-400 flex items-center space-x-1">
                          <Clock className="h-3 w-3" />
                          <span>{service.inProgress}</span>
                        </div>
                        <div className="text-gray-400 flex items-center space-x-1">
                          <AlertTriangle className="h-3 w-3" />
                          <span>{service.pending}</span>
                        </div>
                      </div>
                      <Progress value={(service.completed / service.total) * 100} className="h-2" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {sidebarOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}
    </div>
  )
}
