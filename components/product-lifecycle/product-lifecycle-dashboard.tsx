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
  Package,
  Wrench,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Calendar,
  Search,
  Filter,
  Download,
  RefreshCw,
  Settings,
  Activity,
  Zap,
  Shield,
  DollarSign,
  Battery,
  Thermometer,
  Gauge,
} from "lucide-react"
import {
  Line,
  AreaChart,
  Area,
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
} from "recharts"

// Mock data for product lifecycle
const productData = [
  {
    id: "TC-4521",
    name: "TechCorp Industrial Unit",
    status: "active",
    health: 87,
    lastMaintenance: "2024-01-15",
    nextMaintenance: "2024-02-15",
    location: "North America",
    uptime: 94.2,
    issues: 2,
    warranty: "Active",
  },
  {
    id: "SP-3892",
    name: "ServicePro Automation System",
    status: "warning",
    health: 72,
    lastMaintenance: "2024-01-10",
    nextMaintenance: "2024-02-10",
    location: "Europe",
    uptime: 89.1,
    issues: 5,
    warranty: "Expired",
  },
  {
    id: "AI-7634",
    name: "AutoIndustry Processing Unit",
    status: "critical",
    health: 45,
    lastMaintenance: "2024-01-05",
    nextMaintenance: "2024-01-25",
    location: "Asia Pacific",
    uptime: 76.8,
    issues: 12,
    warranty: "Active",
  },
  {
    id: "MF-2156",
    name: "ManufacturingFirst Controller",
    status: "active",
    health: 92,
    lastMaintenance: "2024-01-20",
    nextMaintenance: "2024-02-20",
    location: "Latin America",
    uptime: 96.5,
    issues: 1,
    warranty: "Active",
  },
]

const lifecycleStages = [
  { stage: "Development", products: 15, percentage: 12 },
  { stage: "Launch", products: 8, percentage: 6 },
  { stage: "Growth", products: 45, percentage: 36 },
  { stage: "Maturity", products: 52, percentage: 42 },
  { stage: "Decline", products: 5, percentage: 4 },
]

const maintenanceData = [
  { month: "Jan", scheduled: 45, emergency: 12, preventive: 38, cost: 125000 },
  { month: "Feb", scheduled: 52, emergency: 8, preventive: 42, cost: 118000 },
  { month: "Mar", scheduled: 48, emergency: 15, preventive: 35, cost: 142000 },
  { month: "Apr", scheduled: 55, emergency: 6, preventive: 45, cost: 108000 },
  { month: "May", scheduled: 58, emergency: 9, preventive: 48, cost: 115000 },
  { month: "Jun", scheduled: 62, emergency: 4, preventive: 52, cost: 95000 },
]

const performanceMetrics = [
  { metric: "Overall Equipment Effectiveness", value: 87.5, target: 90, trend: 2.3 },
  { metric: "Mean Time Between Failures", value: 2840, target: 3000, trend: 5.2 },
  { metric: "Mean Time To Repair", value: 4.2, target: 4.0, trend: -0.8 },
  { metric: "Availability", value: 94.2, target: 95, trend: 1.1 },
  { metric: "Performance Rate", value: 89.8, target: 92, trend: 1.8 },
  { metric: "Quality Rate", value: 96.1, target: 98, trend: 0.5 },
]

const predictiveInsights = [
  {
    productId: "TC-4521",
    prediction: "Bearing replacement needed in 3 weeks",
    confidence: 85,
    severity: "medium",
    estimatedCost: 2500,
  },
  {
    productId: "SP-3892",
    prediction: "Motor failure risk in 1 week",
    confidence: 92,
    severity: "high",
    estimatedCost: 8500,
  },
  {
    productId: "AI-7634",
    prediction: "Sensor calibration required",
    confidence: 78,
    severity: "low",
    estimatedCost: 500,
  },
]

export function ProductLifecycleDashboard() {
  const [selectedProduct, setSelectedProduct] = useState("all")
  const [timeRange, setTimeRange] = useState("6m")
  const [searchTerm, setSearchTerm] = useState("")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-chart-2/10 text-chart-2"
      case "warning":
        return "bg-chart-3/10 text-chart-3"
      case "critical":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const getHealthColor = (health: number) => {
    if (health >= 80) return "text-chart-2"
    if (health >= 60) return "text-chart-3"
    return "text-destructive"
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "low":
        return "bg-chart-2/10 text-chart-2"
      case "medium":
        return "bg-chart-3/10 text-chart-3"
      case "high":
        return "bg-destructive/10 text-destructive"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  const filteredProducts = productData.filter(
    (product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.id.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Product Lifecycle Management</h1>
          <p className="text-muted-foreground">
            Monitor product health, predict maintenance needs, and optimize lifecycle performance
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products..."
              className="pl-10 w-64"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1m">1 Month</SelectItem>
              <SelectItem value="3m">3 Months</SelectItem>
              <SelectItem value="6m">6 Months</SelectItem>
              <SelectItem value="1y">1 Year</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filter
          </Button>
          <Button variant="outline" size="sm">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">125</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-chart-2">+8</span> new this month
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg Health Score</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">84.2%</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-chart-2">+2.1%</span> from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Maintenance Due</CardTitle>
            <Wrench className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-chart-3">+5</span> this week
            </p>
          </CardContent>
        </Card>

        <Card className="border-border/50">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Critical Issues</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">7</div>
            <p className="text-xs text-muted-foreground">
              <span className="text-destructive">+2</span> since yesterday
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="products">Products</TabsTrigger>
          <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
          <TabsTrigger value="predictive">Predictive</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Lifecycle Stages */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Product Lifecycle Stages</CardTitle>
                <CardDescription>Distribution across lifecycle phases</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={lifecycleStages}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="products"
                    >
                      {lifecycleStages.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={`hsl(var(--chart-${(index % 5) + 1}))`} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </RechartsPieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {lifecycleStages.map((stage, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <div className="flex items-center space-x-2">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: `hsl(var(--chart-${(index % 5) + 1}))` }}
                        ></div>
                        <span>{stage.stage}</span>
                      </div>
                      <span className="font-medium">{stage.products}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Health Distribution */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Product Health Distribution</CardTitle>
                <CardDescription>Health scores across all products</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Excellent (90-100%)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={35} className="w-32 h-2" />
                      <span className="text-sm font-medium">35%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Good (80-89%)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={42} className="w-32 h-2" />
                      <span className="text-sm font-medium">42%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Fair (70-79%)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={18} className="w-32 h-2" />
                      <span className="text-sm font-medium">18%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Poor (60-69%)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={4} className="w-32 h-2" />
                      <span className="text-sm font-medium">4%</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Critical (&lt;60%)</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={1} className="w-32 h-2" />
                      <span className="text-sm font-medium">1%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Performance Metrics */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Key Performance Indicators</CardTitle>
              <CardDescription>Critical metrics for product lifecycle optimization</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {performanceMetrics.map((metric, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium">{metric.metric}</span>
                      <div className="flex items-center space-x-1">
                        {metric.trend > 0 ? (
                          <TrendingUp className="h-3 w-3 text-chart-2" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-destructive" />
                        )}
                        <span className={metric.trend > 0 ? "text-chart-2 text-xs" : "text-destructive text-xs"}>
                          {Math.abs(metric.trend)}%
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-bold">
                        {metric.value}
                        {metric.metric.includes("Time") ? "h" : "%"}
                      </span>
                      <span className="text-muted-foreground">
                        Target: {metric.target}
                        {metric.metric.includes("Time") ? "h" : "%"}
                      </span>
                    </div>
                    <Progress value={(metric.value / metric.target) * 100} className="h-2" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="products" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Product Inventory</CardTitle>
              <CardDescription>Detailed view of all products and their current status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredProducts.map((product, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-muted/50 rounded-lg hover:bg-muted/70 transition-colors"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-primary/10 rounded-md">
                        <Package className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">{product.name}</h4>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                          <span>ID: {product.id}</span>
                          <span>Location: {product.location}</span>
                          <Badge variant="secondary" className={getStatusColor(product.status)}>
                            {product.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className={`font-medium ${getHealthColor(product.health)}`}>{product.health}%</p>
                        <p className="text-muted-foreground">Health</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium">{product.uptime}%</p>
                        <p className="text-muted-foreground">Uptime</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium">{product.issues}</p>
                        <p className="text-muted-foreground">Issues</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium">{product.warranty}</p>
                        <p className="text-muted-foreground">Warranty</p>
                      </div>
                      <Button variant="outline" size="sm">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="maintenance" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Maintenance Trends */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Maintenance Activity Trends</CardTitle>
                <CardDescription>Scheduled vs emergency maintenance over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={maintenanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Legend />
                    <Bar dataKey="scheduled" fill="hsl(var(--chart-2))" name="Scheduled" />
                    <Bar dataKey="emergency" fill="hsl(var(--destructive))" name="Emergency" />
                    <Line
                      type="monotone"
                      dataKey="preventive"
                      stroke="hsl(var(--primary))"
                      strokeWidth={2}
                      name="Preventive"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Maintenance Costs */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Maintenance Cost Analysis</CardTitle>
                <CardDescription>Monthly maintenance expenditure</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={maintenanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                    <YAxis stroke="hsl(var(--muted-foreground))" />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "hsl(var(--card))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: "8px",
                      }}
                    />
                    <Area
                      type="monotone"
                      dataKey="cost"
                      stroke="hsl(var(--chart-3))"
                      fill="hsl(var(--chart-3))"
                      fillOpacity={0.3}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Upcoming Maintenance */}
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Upcoming Maintenance Schedule</CardTitle>
              <CardDescription>Products requiring maintenance in the next 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {productData
                  .filter((p) => new Date(p.nextMaintenance) <= new Date(Date.now() + 30 * 24 * 60 * 60 * 1000))
                  .map((product, index) => (
                    <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <Calendar className="h-4 w-4 text-primary" />
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">ID: {product.id}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4 text-sm">
                        <div className="text-center">
                          <p className="font-medium">{product.nextMaintenance}</p>
                          <p className="text-muted-foreground">Due Date</p>
                        </div>
                        <Badge variant="secondary" className={getStatusColor(product.status)}>
                          {product.status}
                        </Badge>
                        <Button variant="outline" size="sm">
                          Schedule
                        </Button>
                      </div>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="predictive" className="space-y-4">
          <Card className="border-border/50">
            <CardHeader>
              <CardTitle>Predictive Maintenance Insights</CardTitle>
              <CardDescription>AI-powered predictions for maintenance needs and potential failures</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {predictiveInsights.map((insight, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-primary/10 rounded-md">
                        <Zap className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h4 className="font-medium">{insight.prediction}</h4>
                        <p className="text-sm text-muted-foreground">Product ID: {insight.productId}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="text-center">
                        <p className="font-medium">{insight.confidence}%</p>
                        <p className="text-muted-foreground">Confidence</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium">${insight.estimatedCost.toLocaleString()}</p>
                        <p className="text-muted-foreground">Est. Cost</p>
                      </div>
                      <Badge variant="secondary" className={getSeverityColor(insight.severity)}>
                        {insight.severity}
                      </Badge>
                      <Button variant="outline" size="sm">
                        Action
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Risk Assessment */}
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Failure Risk Assessment</CardTitle>
                <CardDescription>Products at risk of failure in the next 90 days</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">High Risk</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={15} className="w-32 h-2" />
                      <span className="text-sm font-medium text-destructive">3 products</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Medium Risk</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={25} className="w-32 h-2" />
                      <span className="text-sm font-medium text-chart-3">8 products</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">Low Risk</span>
                    <div className="flex items-center space-x-2">
                      <Progress value={60} className="w-32 h-2" />
                      <span className="text-sm font-medium text-chart-2">114 products</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Cost Optimization</CardTitle>
                <CardDescription>Potential savings through predictive maintenance</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-chart-2">$245K</div>
                    <p className="text-sm text-muted-foreground">Potential Annual Savings</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">32%</div>
                    <p className="text-sm text-muted-foreground">Reduction in Emergency Repairs</p>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold">18%</div>
                    <p className="text-sm text-muted-foreground">Increase in Equipment Lifespan</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-3">
            {/* Equipment Effectiveness */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Overall Equipment Effectiveness</CardTitle>
                <CardDescription>OEE breakdown by component</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center">
                    <div className="text-3xl font-bold">87.5%</div>
                    <p className="text-sm text-muted-foreground">Current OEE</p>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Availability</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={94} className="w-20 h-2" />
                        <span className="text-sm font-medium">94.2%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Performance</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={90} className="w-20 h-2" />
                        <span className="text-sm font-medium">89.8%</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Quality</span>
                      <div className="flex items-center space-x-2">
                        <Progress value={96} className="w-20 h-2" />
                        <span className="text-sm font-medium">96.1%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Energy Efficiency */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Energy Efficiency</CardTitle>
                <CardDescription>Power consumption metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Battery className="h-4 w-4 text-chart-2" />
                      <span className="text-sm">Power Usage</span>
                    </div>
                    <span className="font-medium">2.4 MW</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Gauge className="h-4 w-4 text-chart-3" />
                      <span className="text-sm">Efficiency</span>
                    </div>
                    <span className="font-medium">87.3%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-primary" />
                      <span className="text-sm">Cost/Hour</span>
                    </div>
                    <span className="font-medium">$145</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Temperature Monitoring */}
            <Card className="border-border/50">
              <CardHeader>
                <CardTitle>Environmental Monitoring</CardTitle>
                <CardDescription>Temperature and environmental conditions</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Thermometer className="h-4 w-4 text-chart-1" />
                      <span className="text-sm">Avg Temperature</span>
                    </div>
                    <span className="font-medium">72°F</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Activity className="h-4 w-4 text-chart-2" />
                      <span className="text-sm">Humidity</span>
                    </div>
                    <span className="font-medium">45%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Shield className="h-4 w-4 text-chart-3" />
                      <span className="text-sm">Air Quality</span>
                    </div>
                    <span className="font-medium">Good</span>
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
