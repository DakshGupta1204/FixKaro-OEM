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
  FlaskConical,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Target,
  Search,
  Filter,
  Download,
  RefreshCw,
  Lightbulb,
  Microscope,
  FileText,
  Bug,
  Database,
  Brain,
  Atom,
  TestTube,
} from "lucide-react"
import {
  Line,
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
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts"

// Mock data for R&D insights
const failureAnalysisData = [
  {
    component: "Motor Assembly",
    failures: 45,
    severity: "high",
    rootCause: "Bearing wear",
    frequency: 12,
    cost: 125000,
  },
  {
    component: "Control Board",
    failures: 32,
    severity: "medium",
    rootCause: "Capacitor failure",
    frequency: 8,
    cost: 85000,
  },
  {
    component: "Sensor Array",
    failures: 28,
    severity: "low",
    rootCause: "Calibration drift",
    frequency: 15,
    cost: 42000,
  },
  {
    component: "Power Supply",
    failures: 18,
    severity: "high",
    rootCause: "Voltage regulation",
    frequency: 6,
    cost: 95000,
  },
  {
    component: "Cooling System",
    failures: 15,
    severity: "medium",
    rootCause: "Fan degradation",
    frequency: 10,
    cost: 38000,
  },
]

const innovationPipeline = [
  {
    project: "Next-Gen Motor Controller",
    stage: "prototype",
    progress: 75,
    team: "Hardware Team",
    budget: 250000,
    timeline: "Q2 2024",
  },
  {
    project: "AI-Powered Diagnostics",
    stage: "development",
    progress: 45,
    team: "Software Team",
    budget: 180000,
    timeline: "Q3 2024",
  },
  {
    project: "Energy Efficiency Module",
    stage: "testing",
    progress: 90,
    team: "Research Team",
    budget: 120000,
    timeline: "Q1 2024",
  },
  {
    project: "Predictive Maintenance Suite",
    stage: "concept",
    progress: 25,
    team: "Data Science",
    budget: 300000,
    timeline: "Q4 2024",
  },
  {
    project: "Wireless Communication Hub",
    stage: "prototype",
    progress: 60,
    team: "IoT Team",
    budget: 200000,
    timeline: "Q2 2024",
  },
]

const researchMetrics = [
  { metric: "Innovation Index", value: 87.5, target: 90, trend: 3.2 },
  { metric: "Time to Market", value: 8.5, target: 8.0, trend: -0.5 },
  { metric: "R&D Efficiency", value: 92.1, target: 95, trend: 2.1 },
  { metric: "Patent Applications", value: 24, target: 30, trend: 4.0 },
  { metric: "Success Rate", value: 78.3, target: 80, trend: 1.8 },
  { metric: "Cost per Innovation", value: 145000, target: 130000, trend: -8.2 },
]

const testingResults = [
  { month: "Jan", passed: 145, failed: 23, pending: 12, reliability: 86.3 },
  { month: "Feb", passed: 158, failed: 19, pending: 8, reliability: 89.2 },
  { month: "Mar", passed: 142, failed: 28, pending: 15, reliability: 83.5 },
  { month: "Apr", passed: 167, failed: 15, pending: 6, reliability: 91.8 },
  { month: "May", passed: 173, failed: 12, pending: 9, reliability: 93.5 },
  { month: "Jun", passed: 181, failed: 8, pending: 5, reliability: 95.8 },
]

const qualityMetrics = [
  { category: "Design Quality", score: 92 },
  { category: "Manufacturing", score: 88 },
  { category: "Testing", score: 95 },
  { category: "Documentation", score: 85 },
  { category: "Compliance", score: 98 },
  { category: "Innovation", score: 87 },
]

const failureHeatmap = [
  { region: "North America", component: "Motor", failures: 15, severity: "high" },
  { region: "North America", component: "Control", failures: 8, severity: "medium" },
  { region: "North America", component: "Sensor", failures: 12, severity: "low" },
  { region: "Europe", component: "Motor", failures: 22, severity: "high" },
  { region: "Europe", component: "Control", failures: 14, severity: "medium" },
  { region: "Europe", component: "Sensor", failures: 9, severity: "low" },
  { region: "Asia Pacific", component: "Motor", failures: 18, severity: "high" },
  { region: "Asia Pacific", component: "Control", failures: 11, severity: "medium" },
  { region: "Asia Pacific", component: "Sensor", failures: 16, severity: "low" },
]

export function RDInsightsDashboard() {
  const [selectedProject, setSelectedProject] = useState("all")
  const [timeRange, setTimeRange] = useState("6m")
  const [searchTerm, setSearchTerm] = useState("")

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-600/20 text-red-400"
      case "medium":
        return "bg-yellow-600/20 text-yellow-400"
      case "low":
        return "bg-green-600/20 text-green-400"
      default:
        return "bg-gray-600/20 text-gray-400"
    }
  }

  const getStageColor = (stage: string) => {
    switch (stage) {
      case "concept":
        return "bg-gray-600/20 text-gray-400"
      case "development":
        return "bg-blue-600/20 text-blue-400"
      case "prototype":
        return "bg-yellow-600/20 text-yellow-400"
      case "testing":
        return "bg-green-600/20 text-green-400"
      case "production":
        return "bg-purple-600/20 text-purple-400"
      default:
        return "bg-gray-600/20 text-gray-400"
    }
  }

  const getTrendColor = (trend: number) => {
    return trend > 0 ? "text-green-400" : "text-red-400"
  }

  return (
    <div className="space-y-6 bg-gray-900 text-white min-h-screen p-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">R&D Insights</h1>
          <p className="text-gray-400">
            Advanced analytics for research, development, and innovation optimization
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search projects..."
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
            <CardTitle className="text-sm font-medium text-white">Active Projects</CardTitle>
            <FlaskConical className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">24</div>
            <p className="text-xs text-gray-400">
              <span className="text-green-400">+3</span> new this quarter
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Innovation Score</CardTitle>
            <Lightbulb className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">87.5</div>
            <p className="text-xs text-gray-400">
              <span className="text-green-400">+3.2%</span> from last quarter
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Patent Applications</CardTitle>
            <FileText className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">24</div>
            <p className="text-xs text-gray-400">
              <span className="text-green-400">+4</span> this year
            </p>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-white">Success Rate</CardTitle>
            <Target className="h-4 w-4 text-gray-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-white">78.3%</div>
            <p className="text-xs text-gray-400">
              <span className="text-green-400">+1.8%</span> improvement
            </p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="failure-analysis" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5 bg-gray-800 border-gray-700">
          <TabsTrigger value="failure-analysis" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Failure Analysis</TabsTrigger>
          <TabsTrigger value="innovation" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Innovation Pipeline</TabsTrigger>
          <TabsTrigger value="testing" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Testing & QA</TabsTrigger>
          <TabsTrigger value="research" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">Research Metrics</TabsTrigger>
          <TabsTrigger value="insights" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">AI Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="failure-analysis" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Failure Distribution */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Failure Analysis by Component</CardTitle>
                <CardDescription className="text-gray-400">Root cause analysis and failure patterns</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={failureAnalysisData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis
                      dataKey="component"
                      stroke="#9CA3AF"
                      angle={-45}
                      textAnchor="end"
                      height={80}
                    />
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
                    <Bar dataKey="failures" fill="#ef4444" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Cost Impact */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Failure Cost Impact</CardTitle>
                <CardDescription className="text-gray-400">Financial impact of component failures</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RechartsPieChart>
                    <Pie
                      data={failureAnalysisData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="cost"
                    >
                      {failureAnalysisData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={[
                          "#22c55e", "#3b82f6", "#eab308", "#f97316", "#ef4444"
                        ][index % 5]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`$${value.toLocaleString()}`, "Cost"]}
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
          </div>

          {/* Detailed Failure Analysis */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Detailed Failure Analysis</CardTitle>
              <CardDescription className="text-gray-400">Component-wise failure breakdown with root causes</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {failureAnalysisData.map((failure, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-red-600/20 rounded-md">
                        <Bug className="h-5 w-5 text-red-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{failure.component}</h4>
                        <p className="text-sm text-gray-400">Root Cause: {failure.rootCause}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-white">{failure.failures}</p>
                        <p className="text-gray-400">Failures</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-white">{failure.frequency}/mo</p>
                        <p className="text-gray-400">Frequency</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-white">${failure.cost.toLocaleString()}</p>
                        <p className="text-gray-400">Cost Impact</p>
                      </div>
                      <Badge variant="secondary" className={getSeverityColor(failure.severity)}>
                        {failure.severity}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Failure Heatmap */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Regional Failure Heatmap</CardTitle>
              <CardDescription className="text-gray-400">Geographic distribution of component failures</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-3">
                {["North America", "Europe", "Asia Pacific"].map((region) => (
                  <div key={region} className="space-y-3">
                    <h4 className="font-medium text-white">{region}</h4>
                    <div className="space-y-2">
                      {failureHeatmap
                        .filter((item) => item.region === region)
                        .map((item, index) => (
                          <div key={index} className="flex items-center justify-between p-2 bg-gray-700 border border-gray-600 rounded">
                            <span className="text-sm text-white">{item.component}</span>
                            <div className="flex items-center space-x-2">
                              <span className="text-sm font-medium text-white">{item.failures}</span>
                              <Badge variant="secondary" className={getSeverityColor(item.severity)}>
                                {item.severity}
                              </Badge>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="innovation" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Pipeline Overview */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Innovation Pipeline</CardTitle>
                <CardDescription className="text-gray-400">Current projects by development stage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {["concept", "development", "prototype", "testing"].map((stage) => {
                    const stageProjects = innovationPipeline.filter((p) => p.stage === stage)
                    return (
                      <div key={stage} className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary" className={getStageColor(stage)}>
                            {stage}
                          </Badge>
                          <span className="text-sm text-white">{stageProjects.length} projects</span>
                        </div>
                        <Progress
                          value={(stageProjects.length / innovationPipeline.length) * 100}
                          className="w-32 h-2"
                        />
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>

            {/* Budget Allocation */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">R&D Budget Allocation</CardTitle>
                <CardDescription className="text-gray-400">Investment distribution across projects</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={200}>
                  <RechartsPieChart>
                    <Pie
                      data={innovationPipeline}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="budget"
                    >
                      {innovationPipeline.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={[
                          "#22c55e", "#3b82f6", "#eab308", "#f97316", "#ef4444"
                        ][index % 5]} />
                      ))}
                    </Pie>
                    <Tooltip 
                      formatter={(value) => [`$${value.toLocaleString()}`, "Budget"]}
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
              </CardContent>
            </Card>
          </div>

          {/* Project Details */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Active Innovation Projects</CardTitle>
              <CardDescription className="text-gray-400">Detailed view of current R&D initiatives</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {innovationPipeline.map((project, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-600/20 rounded-md">
                        <Lightbulb className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{project.project}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span>Team: {project.team}</span>
                          <span>Timeline: {project.timeline}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-white">{project.progress}%</p>
                        <Progress value={project.progress} className="w-20 h-2 mt-1" />
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-white">${project.budget.toLocaleString()}</p>
                        <p className="text-gray-400">Budget</p>
                      </div>
                      <Badge variant="secondary" className={getStageColor(project.stage)}>
                        {project.stage}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="testing" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Testing Trends */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Testing Results Trends</CardTitle>
                <CardDescription className="text-gray-400">Pass/fail rates and reliability metrics</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <ComposedChart data={testingResults}>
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
                    <Bar yAxisId="left" dataKey="passed" fill="#22c55e" name="Passed" />
                    <Bar yAxisId="left" dataKey="failed" fill="#ef4444" name="Failed" />
                    <Line
                      yAxisId="right"
                      type="monotone"
                      dataKey="reliability"
                      stroke="#3b82f6"
                      strokeWidth={3}
                      name="Reliability %"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Quality Radar */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Quality Assessment Radar</CardTitle>
                <CardDescription className="text-gray-400">Multi-dimensional quality evaluation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <RadarChart data={qualityMetrics}>
                    <PolarGrid stroke="#374151" />
                    <PolarAngleAxis dataKey="category" tick={{ fill: "#9CA3AF" }} />
                    <PolarRadiusAxis angle={90} domain={[0, 100]} tick={{ fill: "#9CA3AF" }} />
                    <Radar
                      name="Quality Score"
                      dataKey="score"
                      stroke="#3b82f6"
                      fill="#3b82f6"
                      fillOpacity={0.3}
                      strokeWidth={2}
                    />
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
                  </RadarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Test Summary */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Current Testing Summary</CardTitle>
              <CardDescription className="text-gray-400">Overview of ongoing and completed tests</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                <div className="text-center p-4 bg-gray-700 border border-gray-600 rounded-lg">
                  <TestTube className="h-8 w-8 mx-auto mb-2 text-blue-400" />
                  <div className="text-2xl font-bold text-white">181</div>
                  <p className="text-sm text-gray-400">Tests Passed</p>
                </div>
                <div className="text-center p-4 bg-gray-700 border border-gray-600 rounded-lg">
                  <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-red-400" />
                  <div className="text-2xl font-bold text-white">8</div>
                  <p className="text-sm text-gray-400">Tests Failed</p>
                </div>
                <div className="text-center p-4 bg-gray-700 border border-gray-600 rounded-lg">
                  <Clock className="h-8 w-8 mx-auto mb-2 text-yellow-400" />
                  <div className="text-2xl font-bold text-white">5</div>
                  <p className="text-sm text-gray-400">Tests Pending</p>
                </div>
                <div className="text-center p-4 bg-gray-700 border border-gray-600 rounded-lg">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-400" />
                  <div className="text-2xl font-bold text-white">95.8%</div>
                  <p className="text-sm text-gray-400">Reliability</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="research" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Research Performance Metrics</CardTitle>
              <CardDescription className="text-gray-400">Key indicators for R&D effectiveness and innovation</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {researchMetrics.map((metric, index) => (
                  <div key={index} className="space-y-3 p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-white">{metric.metric}</span>
                      <div className="flex items-center space-x-1">
                        {metric.trend > 0 ? (
                          <TrendingUp className="h-3 w-3 text-green-400" />
                        ) : (
                          <TrendingDown className="h-3 w-3 text-red-400" />
                        )}
                        <span className={`text-xs ${getTrendColor(metric.trend)}`}>{Math.abs(metric.trend)}%</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-bold text-white">
                          {metric.metric.includes("Cost")
                            ? `$${metric.value.toLocaleString()}`
                            : metric.metric.includes("Time")
                              ? `${metric.value} months`
                              : metric.value}
                          {!metric.metric.includes("Cost") &&
                          !metric.metric.includes("Time") &&
                          !metric.metric.includes("Applications")
                            ? "%"
                            : ""}
                        </span>
                        <span className="text-gray-400">
                          Target:{" "}
                          {metric.metric.includes("Cost")
                            ? `$${metric.target.toLocaleString()}`
                            : metric.metric.includes("Time")
                              ? `${metric.target} months`
                              : metric.target}
                          {!metric.metric.includes("Cost") &&
                          !metric.metric.includes("Time") &&
                          !metric.metric.includes("Applications")
                            ? "%"
                            : ""}
                        </span>
                      </div>
                      <Progress value={(metric.value / metric.target) * 100} className="h-2" />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Research Timeline */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Research Milestones</CardTitle>
              <CardDescription className="text-gray-400">Key achievements and upcoming targets</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-3 bg-green-600/20 rounded-lg">
                  <CheckCircle className="h-5 w-5 text-green-400" />
                  <div>
                    <p className="font-medium text-white">Energy Efficiency Module completed</p>
                    <p className="text-sm text-gray-400">Achieved 15% improvement in power consumption</p>
                  </div>
                  <span className="text-sm text-gray-400 ml-auto">Completed</span>
                </div>
                <div className="flex items-center space-x-4 p-3 bg-yellow-600/20 rounded-lg">
                  <Clock className="h-5 w-5 text-yellow-400" />
                  <div>
                    <p className="font-medium text-white">AI Diagnostics prototype testing</p>
                    <p className="text-sm text-gray-400">Machine learning model validation in progress</p>
                  </div>
                  <span className="text-sm text-gray-400 ml-auto">In Progress</span>
                </div>
                <div className="flex items-center space-x-4 p-3 bg-gray-700 border border-gray-600 rounded-lg">
                  <Target className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="font-medium text-white">Next-Gen Controller design review</p>
                    <p className="text-sm text-gray-400">Scheduled for Q2 2024 milestone assessment</p>
                  </div>
                  <span className="text-sm text-gray-400 ml-auto">Upcoming</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="insights" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* AI Recommendations */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <Brain className="h-5 w-5" />
                  <span>AI-Powered Insights</span>
                </CardTitle>
                <CardDescription className="text-gray-400">Machine learning recommendations for R&D optimization</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-green-600/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Lightbulb className="h-4 w-4 text-green-400" />
                      <span className="font-medium text-green-400">Optimization Opportunity</span>
                    </div>
                    <p className="text-sm text-white">
                      Motor assembly failures show 85% correlation with temperature variations. Consider implementing
                      thermal monitoring.
                    </p>
                  </div>
                  <div className="p-3 bg-yellow-600/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <AlertTriangle className="h-4 w-4 text-yellow-400" />
                      <span className="font-medium text-yellow-400">Risk Alert</span>
                    </div>
                    <p className="text-sm text-white">
                      Current testing velocity may delay Q2 releases. Recommend increasing parallel testing capacity by
                      20%.
                    </p>
                  </div>
                  <div className="p-3 bg-blue-600/20 rounded-lg">
                    <div className="flex items-center space-x-2 mb-2">
                      <Target className="h-4 w-4 text-blue-400" />
                      <span className="font-medium text-blue-400">Innovation Potential</span>
                    </div>
                    <p className="text-sm text-white">
                      Sensor calibration improvements could reduce maintenance costs by $180K annually across all
                      products.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Predictive Analytics */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-white">
                  <Atom className="h-5 w-5" />
                  <span>Predictive Analytics</span>
                </CardTitle>
                <CardDescription className="text-gray-400">Future trends and forecasting</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="text-center p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="text-2xl font-bold text-green-400">92%</div>
                    <p className="text-sm text-gray-400">Predicted Success Rate</p>
                    <p className="text-xs text-gray-400">Next Quarter Projects</p>
                  </div>
                  <div className="text-center p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="text-2xl font-bold text-blue-400">7.2 months</div>
                    <p className="text-sm text-gray-400">Avg Time to Market</p>
                    <p className="text-xs text-gray-400">Based on current velocity</p>
                  </div>
                  <div className="text-center p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="text-2xl font-bold text-yellow-400">$2.4M</div>
                    <p className="text-sm text-gray-400">Projected R&D ROI</p>
                    <p className="text-xs text-gray-400">Next 12 months</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Knowledge Base */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">R&D Knowledge Base</CardTitle>
              <CardDescription className="text-gray-400">Searchable repository of research findings and best practices</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-gray-700 border border-gray-600 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer">
                  <Database className="h-5 w-5 text-blue-400" />
                  <div>
                    <p className="font-medium text-white">Thermal Management Best Practices</p>
                    <p className="text-sm text-gray-400">
                      Comprehensive guide for temperature control in industrial applications
                    </p>
                  </div>
                  <Badge variant="secondary" className="bg-green-600/20 text-green-400">Updated</Badge>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-700 border border-gray-600 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer">
                  <FileText className="h-5 w-5 text-green-400" />
                  <div>
                    <p className="font-medium text-white">Component Failure Analysis Framework</p>
                    <p className="text-sm text-gray-400">
                      Systematic approach to root cause identification and prevention
                    </p>
                  </div>
                  <Badge variant="secondary" className="bg-blue-600/20 text-blue-400">Popular</Badge>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-700 border border-gray-600 rounded-lg hover:bg-gray-600 transition-colors cursor-pointer">
                  <Microscope className="h-5 w-5 text-yellow-400" />
                  <div>
                    <p className="font-medium text-white">Advanced Testing Methodologies</p>
                    <p className="text-sm text-gray-400">
                      Latest techniques for product validation and quality assurance
                    </p>
                  </div>
                  <Badge variant="secondary" className="bg-yellow-600/20 text-yellow-400">New</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
