"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Filter,
  Download,
  RefreshCw,
  ArrowUpRight,
  ArrowDownRight,
  AlertTriangle,
  CheckCircle,
  Globe,
  Cpu,
  Database,
  Wifi,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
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

// Mock data for advanced analytics
const performanceMetrics = [
  { month: "Jan", revenue: 2100000, costs: 1400000, efficiency: 92, satisfaction: 4.2, incidents: 15 },
  { month: "Feb", revenue: 2300000, costs: 1500000, efficiency: 94, satisfaction: 4.3, incidents: 12 },
  { month: "Mar", revenue: 2150000, costs: 1450000, efficiency: 89, satisfaction: 4.1, incidents: 18 },
  { month: "Apr", revenue: 2400000, costs: 1550000, efficiency: 96, satisfaction: 4.4, incidents: 10 },
  { month: "May", revenue: 2600000, costs: 1650000, efficiency: 93, satisfaction: 4.2, incidents: 14 },
  { month: "Jun", revenue: 2800000, costs: 1700000, efficiency: 97, satisfaction: 4.5, incidents: 8 },
]

const kpiData = [
  { name: "Service Efficiency", current: 94.2, target: 95, trend: 2.1, status: "good" },
  { name: "Customer Satisfaction", current: 4.3, target: 4.5, trend: 0.2, status: "warning" },
  { name: "Response Time", current: 142, target: 120, trend: -15, status: "good" },
  { name: "First Call Resolution", current: 87.5, target: 90, trend: 1.8, status: "warning" },
  { name: "Cost per Service", current: 245, target: 220, trend: -12, status: "good" },
  { name: "Partner Satisfaction", current: 4.1, target: 4.2, trend: 0.1, status: "good" },
]

const regionalData = [
  { region: "North America", revenue: 1200000, growth: 12.5, efficiency: 94, partners: 45 },
  { region: "Europe", revenue: 980000, growth: 8.3, efficiency: 91, partners: 38 },
  { region: "Asia Pacific", revenue: 750000, growth: 15.2, efficiency: 88, partners: 29 },
  { region: "Latin America", revenue: 420000, growth: 6.7, efficiency: 85, partners: 18 },
]

const predictiveData = [
  { month: "Jul", predicted: 2950000, confidence: 85 },
  { month: "Aug", predicted: 3100000, confidence: 82 },
  { month: "Sep", predicted: 3200000, confidence: 78 },
  { month: "Oct", predicted: 3350000, confidence: 75 },
]

export function AnalyticsDashboard() {
  const [timeRange, setTimeRange] = useState("6m")
  const [selectedMetric, setSelectedMetric] = useState("revenue")

  const getStatusColor = (status: string) => {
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

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "good":
        return "bg-green-600/20 text-green-400"
      case "warning":
        return "bg-yellow-600/20 text-yellow-400"
      case "critical":
        return "bg-red-600/20 text-red-400"
      default:
        return "bg-gray-600 text-gray-400"
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Analytics & KPIs</h1>
          <p className="text-gray-400">Comprehensive performance insights and predictive analytics</p>
        </div>
        <div className="flex items-center space-x-2">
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
          <Button variant="outline" size="sm" className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm" className="bg-transparent border-gray-600 text-gray-300 hover:bg-gray-700">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" className="bg-green-600 hover:bg-green-700">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* KPI Overview */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {kpiData.map((kpi, index) => (
          <Card key={index} className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-all cursor-pointer">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-sm font-medium text-gray-400">{kpi.name}</CardTitle>
                <Badge variant="secondary" className={getStatusBadge(kpi.status)}>
                  {kpi.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-white">
                    {kpi.current}
                    {kpi.name.includes("Time")
                      ? "ms"
                      : kpi.name.includes("Satisfaction")
                        ? "/5"
                        : kpi.name.includes("Cost")
                          ? "$"
                          : "%"}
                  </span>
                  <div className="flex items-center space-x-1">
                    {kpi.trend > 0 ? (
                      <ArrowUpRight className="h-4 w-4 text-green-400" />
                    ) : (
                      <ArrowDownRight className="h-4 w-4 text-red-400" />
                    )}
                    <span className={kpi.trend > 0 ? "text-green-400" : "text-red-400"}>
                      {Math.abs(kpi.trend)}
                      {kpi.name.includes("Time") ? "ms" : "%"}
                    </span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>
                      Target: {kpi.target}
                      {kpi.name.includes("Time")
                        ? "ms"
                        : kpi.name.includes("Satisfaction")
                          ? "/5"
                          : kpi.name.includes("Cost")
                            ? "$"
                            : "%"}
                    </span>
                    <span>{((kpi.current / kpi.target) * 100).toFixed(0)}%</span>
                  </div>
                  <Progress value={(kpi.current / kpi.target) * 100} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="performance" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 bg-gray-800 border-gray-700">
          <TabsTrigger value="performance" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Performance</TabsTrigger>
          <TabsTrigger value="regional" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Regional</TabsTrigger>
          <TabsTrigger value="predictive" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Predictive</TabsTrigger>
          <TabsTrigger value="operational" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Operational</TabsTrigger>
        </TabsList>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Revenue vs Efficiency */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Revenue vs Efficiency Correlation</CardTitle>
                <CardDescription className="text-gray-400">Performance metrics over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={performanceMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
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
                    <Bar yAxisId="left" dataKey="revenue" fill="#22c55e" name="Revenue ($)" />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="efficiency"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      name="Efficiency (%)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Customer Satisfaction Trends */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Customer Satisfaction & Incidents</CardTitle>
                <CardDescription className="text-gray-400">Quality metrics correlation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={performanceMetrics}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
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
                    <Area
                      yAxisId="left"
                      type="monotone"
                      dataKey="satisfaction"
                      fill="#22c55e"
                      fillOpacity={0.3}
                      stroke="#22c55e"
                      name="Satisfaction"
                    />
                    <Bar yAxisId="right" dataKey="incidents" fill="#ef4444" name="Incidents" />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Cost Analysis */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Cost vs Revenue Analysis</CardTitle>
              <CardDescription className="text-gray-400">Profitability and cost optimization insights</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <AreaChart data={performanceMetrics}>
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
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stackId="1"
                    stroke="#22c55e"
                    fill="#22c55e"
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
        </TabsContent>

        <TabsContent value="regional" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Regional Performance */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Regional Revenue Distribution</CardTitle>
                <CardDescription className="text-gray-400">Performance by geographic region</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={regionalData} layout="horizontal">
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis type="number" stroke="#9CA3AF" />
                    <YAxis dataKey="region" type="category" stroke="#9CA3AF" width={100} />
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
                    <Bar dataKey="revenue" fill="#22c55e" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Growth vs Efficiency Scatter */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Growth vs Efficiency Matrix</CardTitle>
                <CardDescription className="text-gray-400">Regional performance positioning</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ScatterChart data={regionalData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="growth" stroke="#9CA3AF" name="Growth %" />
                    <YAxis dataKey="efficiency" stroke="#9CA3AF" name="Efficiency %" />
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
                    <Scatter dataKey="partners" fill="#22c55e" />
                  </ScatterChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Regional Details */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Regional Performance Details</CardTitle>
              <CardDescription className="text-gray-400">Comprehensive regional metrics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {regionalData.map((region, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <Globe className="h-5 w-5 text-green-400" />
                      <div>
                        <h4 className="font-medium text-white">{region.region}</h4>
                        <p className="text-sm text-gray-400">{region.partners} active partners</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-white">${(region.revenue / 1000000).toFixed(1)}M</p>
                        <p className="text-gray-400">Revenue</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-green-400">+{region.growth}%</p>
                        <p className="text-gray-400">Growth</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-white">{region.efficiency}%</p>
                        <p className="text-gray-400">Efficiency</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictive" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Revenue Forecast */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Revenue Forecast</CardTitle>
                <CardDescription className="text-gray-400">AI-powered revenue predictions</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={[...performanceMetrics, ...predictiveData]}>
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
                    />
                    <Legend />
                    <Line
                      type="monotone"
                      dataKey="revenue"
                      stroke="#22c55e"
                      strokeWidth={2}
                      name="Actual Revenue"
                    />
                    <Line
                      type="monotone"
                      dataKey="predicted"
                      stroke="#3b82f6"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      name="Predicted Revenue"
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Confidence Intervals */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Prediction Confidence</CardTitle>
                <CardDescription className="text-gray-400">Forecast accuracy metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictiveData.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-white">{item.month}</span>
                        <div className="flex items-center space-x-2">
                          <span className="text-sm text-gray-300">${(item.predicted / 1000000).toFixed(1)}M</span>
                          <Badge
                            variant="secondary"
                            className={
                              item.confidence > 80 ? "bg-green-600/20 text-green-400" : "bg-yellow-600/20 text-yellow-400"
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

          {/* Risk Assessment */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Risk Assessment</CardTitle>
              <CardDescription>Potential challenges and opportunities</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-3">
                  <h4 className="font-medium text-destructive">Risk Factors</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span>Market volatility in Q4</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span>Supply chain disruptions</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <AlertTriangle className="h-4 w-4 text-destructive" />
                      <span>Increased competition</span>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <h4 className="font-medium text-chart-2">Opportunities</h4>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-chart-2" />
                      <span>New market expansion</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-chart-2" />
                      <span>Technology partnerships</span>
                    </div>
                    <div className="flex items-center space-x-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-chart-2" />
                      <span>Service optimization</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="operational" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* System Performance */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">System Performance</CardTitle>
                <CardDescription className="text-gray-400">Real-time operational metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Cpu className="h-4 w-4 text-blue-400" />
                      <span className="text-sm text-white">CPU Usage</span>
                    </div>
                    <span className="font-medium text-white">67%</span>
                  </div>
                  <Progress value={67} className="h-2" />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Database className="h-4 w-4 text-green-400" />
                      <span className="text-sm text-white">Database Load</span>
                    </div>
                    <span className="font-medium text-white">43%</span>
                  </div>
                  <Progress value={43} className="h-2" />

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Wifi className="h-4 w-4 text-yellow-400" />
                      <span className="text-sm text-white">Network Usage</span>
                    </div>
                    <span className="font-medium text-white">78%</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Service Metrics */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Service Metrics</CardTitle>
                <CardDescription className="text-gray-400">Current service performance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">1,247</div>
                    <p className="text-sm text-gray-400">Active Services</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">142ms</div>
                    <p className="text-sm text-gray-400">Avg Response Time</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">99.7%</div>
                    <p className="text-sm text-gray-400">Uptime</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Alert Summary */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Alert Summary</CardTitle>
                <CardDescription className="text-gray-400">Current system alerts</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                      <span className="text-sm text-white">Critical</span>
                    </div>
                    <span className="font-medium text-white">2</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                      <span className="text-sm text-white">Warning</span>
                    </div>
                    <span className="font-medium text-white">7</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                      <span className="text-sm text-white">Info</span>
                    </div>
                    <span className="font-medium text-white">14</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
