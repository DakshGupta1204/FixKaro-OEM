"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Input } from "@/components/ui/input"
import {
  DollarSign,
  TrendingUp,
  TrendingDown,
  Target,
  Search,
  Filter,
  Download,
  RefreshCw,
  CreditCard,
  Receipt,
  Banknote,
  ArrowUpRight,
  Users,
  Package,
  Globe,
  Activity,
} from "lucide-react"
import {
  LineChart as RechartsLineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  ComposedChart,
  Scatter,
  ScatterChart,
} from "recharts"

// Mock data for revenue tracking
const revenueData = [
  { month: "Jan", revenue: 2100000, recurring: 1400000, oneTime: 700000, target: 2000000, costs: 1200000 },
  { month: "Feb", revenue: 2300000, recurring: 1500000, oneTime: 800000, target: 2200000, costs: 1300000 },
  { month: "Mar", revenue: 2150000, recurring: 1450000, oneTime: 700000, target: 2100000, costs: 1250000 },
  { month: "Apr", revenue: 2400000, recurring: 1600000, oneTime: 800000, target: 2300000, costs: 1350000 },
  { month: "May", revenue: 2600000, recurring: 1700000, oneTime: 900000, target: 2400000, costs: 1400000 },
  { month: "Jun", revenue: 2800000, recurring: 1800000, oneTime: 1000000, target: 2500000, costs: 1450000 },
]

const revenueStreams = [
  { name: "Service Contracts", value: 8500000, percentage: 45, growth: 12.5 },
  { name: "Maintenance", value: 4200000, percentage: 22, growth: 8.3 },
  { name: "Parts & Components", value: 3800000, percentage: 20, growth: 15.2 },
  { name: "Training & Support", value: 1500000, percentage: 8, growth: 22.1 },
  { name: "Consulting", value: 950000, percentage: 5, growth: 18.7 },
]

const customerSegments = [
  { segment: "Enterprise", revenue: 12500000, customers: 45, avgValue: 277778, retention: 94 },
  { segment: "Mid-Market", revenue: 4800000, customers: 120, avgValue: 40000, retention: 87 },
  { segment: "Small Business", revenue: 1650000, customers: 285, avgValue: 5789, retention: 78 },
]

const regionalRevenue = [
  { region: "North America", revenue: 8200000, growth: 14.2, margin: 32, customers: 180 },
  { region: "Europe", revenue: 6100000, growth: 11.8, margin: 28, customers: 145 },
  { region: "Asia Pacific", revenue: 3400000, growth: 18.5, margin: 35, customers: 95 },
  { region: "Latin America", revenue: 1250000, growth: 9.3, margin: 25, customers: 30 },
]

const contractMetrics = [
  { type: "Annual Contracts", count: 245, value: 14500000, avgDuration: 12, renewalRate: 89 },
  { type: "Multi-Year Deals", count: 78, value: 8900000, avgDuration: 36, renewalRate: 94 },
  { type: "Monthly Subscriptions", count: 1250, value: 2100000, avgDuration: 18, renewalRate: 82 },
]

const forecastData = [
  { month: "Jul", predicted: 2950000, confidence: 85, actual: null },
  { month: "Aug", predicted: 3100000, confidence: 82, actual: null },
  { month: "Sep", predicted: 3200000, confidence: 78, actual: null },
  { month: "Oct", predicted: 3350000, confidence: 75, actual: null },
  { month: "Nov", predicted: 3500000, confidence: 72, actual: null },
  { month: "Dec", predicted: 3800000, confidence: 68, actual: null },
]

const profitabilityData = [
  { product: "Industrial Controllers", revenue: 4200000, cost: 2520000, margin: 40, units: 1250 },
  { product: "Automation Systems", revenue: 3800000, cost: 2660000, margin: 30, units: 890 },
  { product: "Sensor Networks", revenue: 2900000, cost: 1740000, margin: 40, units: 2100 },
  { product: "Maintenance Services", revenue: 4100000, cost: 2050000, margin: 50, units: 850 },
  { product: "Support Contracts", revenue: 3950000, cost: 1975000, margin: 50, units: 1150 },
]

export function RevenueDashboard() {
  const [timeRange, setTimeRange] = useState("6m")
  const [selectedSegment, setSelectedSegment] = useState("all")
  const [searchTerm, setSearchTerm] = useState("")

  const getGrowthColor = (growth: number) => {
    return growth > 0 ? "text-green-400" : "text-red-400"
  }

  const getMarginColor = (margin: number) => {
    if (margin >= 40) return "text-green-400"
    if (margin >= 30) return "text-yellow-400"
    return "text-red-400"
  }

  const totalRevenue = revenueData.reduce((sum, item) => sum + item.revenue, 0)
  const totalGrowth =
    ((revenueData[revenueData.length - 1].revenue - revenueData[0].revenue) / revenueData[0].revenue) * 100

  return (
    <div className="space-y-6 bg-gray-900 text-white min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Revenue Tracking</h1>
          <p className="text-gray-400">Comprehensive financial analytics and revenue optimization insights</p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search revenue streams..."
              className="pl-10 w-64 bg-gray-800 border-gray-700 text-white placeholder-gray-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32 bg-gray-800 border-gray-700 text-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="bg-gray-800 border-gray-700">
              <SelectItem value="1m" className="text-white hover:bg-gray-700">1 Month</SelectItem>
              <SelectItem value="3m" className="text-white hover:bg-gray-700">3 Months</SelectItem>
              <SelectItem value="6m" className="text-white hover:bg-gray-700">6 Months</SelectItem>
              <SelectItem value="1y" className="text-white hover:bg-gray-700">1 Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm" className="border-gray-700 text-white hover:bg-gray-800">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="border-gray-700 text-white hover:bg-gray-800">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Total Revenue</CardTitle>
            <div className="flex items-center space-x-1">
              <ArrowUpRight className="h-3 w-3 text-green-400" />
              <DollarSign className="h-4 w-4 text-gray-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">${(totalRevenue / 1000000).toFixed(1)}M</div>
            <p className="text-xs text-gray-400">
              <span className="text-green-400 font-medium">+{totalGrowth.toFixed(1)}%</span> from last period
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Monthly Recurring</CardTitle>
            <div className="flex items-center space-x-1">
              <ArrowUpRight className="h-3 w-3 text-green-400" />
              <Receipt className="h-4 w-4 text-gray-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">$1.8M</div>
            <p className="text-xs text-gray-400">
              <span className="text-green-400 font-medium">+8.5%</span> month over month
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Profit Margin</CardTitle>
            <div className="flex items-center space-x-1">
              <ArrowUpRight className="h-3 w-3 text-green-400" />
              <Target className="h-4 w-4 text-gray-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">38.2%</div>
            <p className="text-xs text-gray-400">
              <span className="text-green-400 font-medium">+2.1%</span> improvement
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Customer LTV</CardTitle>
            <div className="flex items-center space-x-1">
              <ArrowUpRight className="h-3 w-3 text-green-400" />
              <Users className="h-4 w-4 text-gray-400" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">$125K</div>
            <p className="text-xs text-gray-400">
              <span className="text-green-400 font-medium">+15.3%</span> average value
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5 bg-gray-800 border-gray-700">
          <TabsTrigger value="overview" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Overview</TabsTrigger>
          <TabsTrigger value="streams" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Revenue Streams</TabsTrigger>
          <TabsTrigger value="customers" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Customers</TabsTrigger>
          <TabsTrigger value="forecasting" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Forecasting</TabsTrigger>
          <TabsTrigger value="profitability" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Profitability</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Revenue Trends */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Revenue Growth Trends</CardTitle>
                <CardDescription className="text-gray-400">Monthly revenue performance vs targets</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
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
                      formatter={(value: any) => [`$${(Number(value) / 1000000).toFixed(1)}M`, ""]}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      fill="#3b82f6"
                      fillOpacity={0.3}
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="Actual Revenue"
                    />
                    <Line
                      type="monotone"
                      dataKey="target"
                      stroke="#9CA3AF"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Target"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Revenue Composition */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Revenue Composition</CardTitle>
                <CardDescription className="text-gray-400">Recurring vs one-time revenue breakdown</CardDescription>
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
                        color: "#FFFFFF",
                      }}
                      labelStyle={{ color: "#FFFFFF" }}
                      itemStyle={{ color: "#FFFFFF" }}
                      formatter={(value: any) => [`$${(Number(value) / 1000000).toFixed(1)}M`, ""]}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="recurring"
                      stackId="1"
                      stroke="#22c55e"
                      fill="#22c55e"
                      name="Recurring Revenue"
                    />
                    <Area
                      type="monotone"
                      dataKey="oneTime"
                      stackId="1"
                      stroke="#eab308"
                      fill="#eab308"
                      name="One-time Revenue"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Regional Performance */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Regional Revenue Performance</CardTitle>
              <CardDescription className="text-gray-400">Revenue distribution and growth by geographic region</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {regionalRevenue.map((region, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Globe className="h-5 w-5 text-blue-400" />
                      <div>
                        <h4 className="font-medium text-white">{region.region}</h4>
                        <p className="text-sm text-gray-400">{region.customers} customers</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-white">${(region.revenue / 1000000).toFixed(1)}M</p>
                        <p className="text-gray-400">Revenue</p>
                      </div>
                      <div className="text-center">
                        <p className={`font-medium ${getGrowthColor(region.growth)}`}>+{region.growth}%</p>
                        <p className="text-gray-400">Growth</p>
                      </div>
                      <div className="text-center">
                        <p className={`font-medium ${getMarginColor(region.margin)}`}>{region.margin}%</p>
                        <p className="text-gray-400">Margin</p>
                      </div>
                      <Progress value={(region.revenue / 8200000) * 100} className="w-20 h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="streams" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Revenue Streams Pie Chart */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Revenue Stream Distribution</CardTitle>
                <CardDescription className="text-gray-400">Breakdown by service category</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={revenueStreams}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {revenueStreams.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={[
                          "#22c55e", "#3b82f6", "#eab308", "#f97316", "#ef4444"
                        ][index % 5]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value: any) => [`$${(Number(value) / 1000000).toFixed(1)}M`, "Revenue"]}
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#FFFFFF",
                      }}
                      labelStyle={{ color: "#FFFFFF" }}
                      itemStyle={{ color: "#FFFFFF" }}
                    />
                    <Legend />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Growth by Stream */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Revenue Stream Growth</CardTitle>
                <CardDescription className="text-gray-400">Year-over-year growth rates</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={revenueStreams} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis type="number" stroke="#9CA3AF" />
                    <YAxis dataKey="name" type="category" stroke="#9CA3AF" width={120} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#FFFFFF",
                      }}
                      labelStyle={{ color: "#FFFFFF" }}
                      itemStyle={{ color: "#FFFFFF" }}
                      formatter={(value: any) => [`${value}%`, "Growth"]}
                    />
                    <Bar dataKey="growth" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Stream Analysis */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Revenue Stream Details</CardTitle>
              <CardDescription className="text-gray-400">Comprehensive breakdown of each revenue category</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {revenueStreams.map((stream, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-600/20 rounded-md">
                        <Banknote className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{stream.name}</h4>
                        <p className="text-sm text-gray-400">{stream.percentage}% of total revenue</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-white">${(stream.value / 1000000).toFixed(1)}M</p>
                        <p className="text-gray-400">Revenue</p>
                      </div>
                      <div className="text-center">
                        <p className={`font-medium ${getGrowthColor(stream.growth)}`}>+{stream.growth}%</p>
                        <p className="text-gray-400">Growth</p>
                      </div>
                      <Progress value={stream.percentage} className="w-20 h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Contract Metrics */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Contract Performance</CardTitle>
              <CardDescription className="text-gray-400">Analysis of different contract types and renewal rates</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {contractMetrics.map((contract, index) => (
                  <div key={index} className="p-4 bg-gray-700 border border-gray-600 rounded-lg space-y-3">
                    <div className="flex items-center space-x-2">
                      <CreditCard className="h-5 w-5 text-blue-400" />
                      <h4 className="font-medium text-white">{contract.type}</h4>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Count:</span>
                        <span className="font-medium text-white">{contract.count}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Value:</span>
                        <span className="font-medium text-white">${(contract.value / 1000000).toFixed(1)}M</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Avg Duration:</span>
                        <span className="font-medium text-white">{contract.avgDuration} months</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Renewal Rate:</span>
                        <span className="font-medium text-green-400">{contract.renewalRate}%</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Customer Segments */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Customer Segment Analysis</CardTitle>
                <CardDescription className="text-gray-400">Revenue distribution by customer size</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={customerSegments}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="segment" stroke="#9CA3AF" />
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
                      formatter={(value: any) => [`$${(Number(value) / 1000000).toFixed(1)}M`, "Revenue"]}
                    />
                    <Bar dataKey="revenue" fill="#3b82f6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Customer Value vs Retention */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Value vs Retention Matrix</CardTitle>
                <CardDescription className="text-gray-400">Customer segments positioned by value and retention</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={customerSegments}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="avgValue" stroke="#9CA3AF" name="Avg Value" />
                    <YAxis dataKey="retention" stroke="#9CA3AF" name="Retention %" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#1F2937",
                        border: "1px solid #374151",
                        borderRadius: "8px",
                        color: "#FFFFFF",
                      }}
                      labelStyle={{ color: "#FFFFFF" }}
                      itemStyle={{ color: "#FFFFFF" }}
                      cursor={{ strokeDasharray: "3 3" }}
                    />
                    <Scatter dataKey="customers" fill="#3b82f6" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Customer Segment Details */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Customer Segment Performance</CardTitle>
              <CardDescription className="text-gray-400">Detailed metrics for each customer segment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {customerSegments.map((segment, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-600/20 rounded-md">
                        <Users className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{segment.segment}</h4>
                        <p className="text-sm text-gray-400">{segment.customers} customers</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-white">${(segment.revenue / 1000000).toFixed(1)}M</p>
                        <p className="text-gray-400">Total Revenue</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-white">${segment.avgValue.toLocaleString()}</p>
                        <p className="text-gray-400">Avg Value</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-green-400">{segment.retention}%</p>
                        <p className="text-gray-400">Retention</p>
                      </div>
                      <Progress value={segment.retention} className="w-20 h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="forecasting" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Revenue Forecast */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Revenue Forecast</CardTitle>
                <CardDescription className="text-gray-400">AI-powered revenue predictions for next 6 months</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsLineChart data={[...revenueData.slice(-3), ...forecastData]}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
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
                      formatter={(value: any) => [`$${(Number(value) / 1000000).toFixed(1)}M`, ""]}
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      name="Historical"
                    />
                    <Line
                      type="monotone"
                      dataKey="predicted"
                      stroke="#10b981"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Predicted"
                    />
                  </RechartsLineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Forecast Confidence */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Forecast Confidence</CardTitle>
                <CardDescription className="text-gray-400">Prediction accuracy and confidence intervals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {forecastData.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-white">{item.month}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-white">${(item.predicted / 1000000).toFixed(1)}M</span>
                          <Badge
                            variant="secondary"
                            className={
                              item.confidence > 80 
                                ? "bg-green-600/20 text-green-400 border-green-600/30" 
                                : "bg-yellow-600/20 text-yellow-400 border-yellow-600/30"
                            }
                          >
                            {item.confidence}% confidence
                          </Badge>
                        </div>
                      </div>
                      <Progress value={item.confidence} className="h-2" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Scenario Analysis */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Scenario Analysis</CardTitle>
              <CardDescription className="text-gray-400">Revenue projections under different market conditions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-green-600/20 border border-green-600/30 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <TrendingUp className="h-5 w-5 text-green-400" />
                    <h4 className="font-medium text-green-400">Optimistic</h4>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-white">$42.5M</div>
                    <p className="text-sm text-gray-400">Annual projection</p>
                    <p className="text-xs text-gray-400">+25% growth scenario</p>
                  </div>
                </div>
                <div className="p-4 bg-blue-600/20 border border-blue-600/30 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <Activity className="h-5 w-5 text-blue-400" />
                    <h4 className="font-medium text-blue-400">Realistic</h4>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-white">$38.2M</div>
                    <p className="text-sm text-gray-400">Annual projection</p>
                    <p className="text-xs text-gray-400">+15% growth scenario</p>
                  </div>
                </div>
                <div className="p-4 bg-orange-600/20 border border-orange-600/30 rounded-lg">
                  <div className="flex items-center space-x-2 mb-3">
                    <TrendingDown className="h-5 w-5 text-orange-400" />
                    <h4 className="font-medium text-orange-400">Conservative</h4>
                  </div>
                  <div className="space-y-2">
                    <div className="text-2xl font-bold text-white">$34.8M</div>
                    <p className="text-sm text-gray-400">Annual projection</p>
                    <p className="text-xs text-gray-400">+8% growth scenario</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profitability" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Profitability by Product */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Product Profitability</CardTitle>
                <CardDescription className="text-gray-400">Margin analysis by product line</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={profitabilityData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis
                      dataKey="product"
                      stroke="#9CA3AF"
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
                    <YAxis yAxisId="left" stroke="#9CA3AF" />
                    <YAxis yAxisId="right" orientation="right" stroke="#9CA3AF" />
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
                    <Legend />
                    <Bar yAxisId="left" dataKey="revenue" fill="#3b82f6" name="Revenue" />
                    <Bar yAxisId="left" dataKey="cost" fill="#f59e0b" name="Cost" />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="margin"
                      stroke="#10b981"
                      strokeWidth={3}
                      name="Margin %"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Cost Structure */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Cost Structure Analysis</CardTitle>
                <CardDescription className="text-gray-400">Revenue vs cost breakdown over time</CardDescription>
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
                        color: "#FFFFFF",
                      }}
                      labelStyle={{ color: "#FFFFFF" }}
                      itemStyle={{ color: "#FFFFFF" }}
                      formatter={(value: any) => [`$${(Number(value) / 1000000).toFixed(1)}M`, ""]}
                    />
                    <Legend />
                    <Area
                      type="monotone"
                      dataKey="revenue"
                      stackId="1"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.6}
                      name="Revenue"
                    />
                    <Area
                      type="monotone"
                      dataKey="costs"
                      stackId="2"
                      stroke="#f59e0b"
                      fill="#f59e0b"
                      fillOpacity={0.6}
                      name="Costs"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Detailed Profitability */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Product Line Profitability Details</CardTitle>
              <CardDescription className="text-gray-400">Comprehensive profitability analysis by product</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {profitabilityData.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-600/20 rounded-md">
                        <Package className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{product.product}</h4>
                        <p className="text-sm text-gray-400">{product.units} units sold</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-white">${(product.revenue / 1000000).toFixed(1)}M</p>
                        <p className="text-gray-400">Revenue</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-white">${(product.cost / 1000000).toFixed(1)}M</p>
                        <p className="text-gray-400">Cost</p>
                      </div>
                      <div className="text-center">
                        <p className={`font-medium ${getMarginColor(product.margin)}`}>{product.margin}%</p>
                        <p className="text-gray-400">Margin</p>
                      </div>
                      <Progress value={product.margin} className="w-20 h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
