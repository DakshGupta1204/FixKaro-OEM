"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  User,
  Star,
  MessageSquare,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Clock,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Search,
  Filter,
  Download,
  RefreshCw,
  ThumbsUp,
  ThumbsDown,
  Heart,
  Frown,
  Meh,
  Smile,
} from "lucide-react"
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"

// Mock customer data
const customerData = [
  {
    id: "CUST-001",
    name: "TechCorp Manufacturing",
    email: "contact@techcorp.com",
    phone: "+1-555-0123",
    location: "Los Angeles, CA",
    joinDate: "2023-01-15",
    npsScore: 9,
    csatScore: 4.8,
    totalRepairs: 23,
    lastRepair: "2024-08-18",
    status: "active",
    tier: "premium",
    satisfaction: "promoter",
  },
  {
    id: "CUST-002",
    name: "Industrial Solutions Inc",
    email: "support@industrial.com",
    phone: "+1-555-0456",
    location: "Chicago, IL",
    joinDate: "2023-03-22",
    npsScore: 7,
    csatScore: 4.2,
    totalRepairs: 15,
    lastRepair: "2024-08-15",
    status: "active",
    tier: "standard",
    satisfaction: "passive",
  },
  {
    id: "CUST-003",
    name: "Global Manufacturing Co",
    email: "service@global.com",
    phone: "+1-555-0789",
    location: "New York, NY",
    joinDate: "2023-06-10",
    npsScore: 4,
    csatScore: 2.8,
    totalRepairs: 8,
    lastRepair: "2024-08-12",
    status: "at-risk",
    tier: "basic",
    satisfaction: "detractor",
  },
]

const npsData = [
  { month: "Jan", promoters: 65, passives: 25, detractors: 10, nps: 55 },
  { month: "Feb", promoters: 68, passives: 22, detractors: 10, nps: 58 },
  { month: "Mar", promoters: 70, passives: 20, detractors: 10, nps: 60 },
  { month: "Apr", promoters: 72, passives: 18, detractors: 10, nps: 62 },
  { month: "May", promoters: 75, passives: 17, detractors: 8, nps: 67 },
  { month: "Jun", promoters: 78, passives: 15, detractors: 7, nps: 71 },
]

const csatTrends = [
  { month: "Jan", score: 4.2, target: 4.0 },
  { month: "Feb", score: 4.3, target: 4.0 },
  { month: "Mar", score: 4.1, target: 4.0 },
  { month: "Apr", score: 4.4, target: 4.0 },
  { month: "May", score: 4.6, target: 4.0 },
  { month: "Jun", score: 4.8, target: 4.0 },
]

const complaints = [
  {
    id: "COMP-001",
    customer: "TechCorp Manufacturing",
    category: "Service Quality",
    priority: "high",
    status: "open",
    createdDate: "2024-08-19",
    description: "Technician was late for scheduled repair appointment",
    assignedTo: "Sarah Johnson",
    responseTime: "2h",
  },
  {
    id: "COMP-002",
    customer: "Industrial Solutions Inc",
    category: "Parts Quality",
    priority: "medium",
    status: "in-progress",
    createdDate: "2024-08-18",
    description: "Replacement part failed within warranty period",
    assignedTo: "Mike Chen",
    responseTime: "4h",
  },
  {
    id: "COMP-003",
    customer: "Global Manufacturing Co",
    category: "Communication",
    priority: "low",
    status: "resolved",
    createdDate: "2024-08-17",
    description: "Lack of updates during repair process",
    assignedTo: "Emily Davis",
    responseTime: "1h",
  },
]

const satisfactionDistribution = [
  { name: "Promoters (9-10)", value: 78, color: "#22c55e" },
  { name: "Passives (7-8)", value: 15, color: "#eab308" },
  { name: "Detractors (0-6)", value: 7, color: "#ef4444" },
]

export function CustomerManagementDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null)

  const filteredCustomers = customerData.filter((customer) => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.location.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === "all" || customer.status === filterStatus
    
    return matchesSearch && matchesStatus
  })

  const getSatisfactionIcon = (satisfaction: string) => {
    switch (satisfaction) {
      case "promoter":
        return <Smile className="h-4 w-4 text-green-400" />
      case "passive":
        return <Meh className="h-4 w-4 text-yellow-400" />
      case "detractor":
        return <Frown className="h-4 w-4 text-red-400" />
      default:
        return <Meh className="h-4 w-4 text-gray-400" />
    }
  }

  const getSatisfactionColor = (satisfaction: string) => {
    switch (satisfaction) {
      case "promoter":
        return "bg-green-600/20 text-green-400 border-green-600/30"
      case "passive":
        return "bg-yellow-600/20 text-yellow-400 border-yellow-600/30"
      case "detractor":
        return "bg-red-600/20 text-red-400 border-red-600/30"
      default:
        return "bg-gray-600/20 text-gray-400 border-gray-600/30"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-600/20 text-green-400 border-green-600/30"
      case "at-risk":
        return "bg-red-600/20 text-red-400 border-red-600/30"
      case "churned":
        return "bg-gray-600/20 text-gray-400 border-gray-600/30"
      default:
        return "bg-blue-600/20 text-blue-400 border-blue-600/30"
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

  const getComplaintStatusColor = (status: string) => {
    switch (status) {
      case "open":
        return "bg-red-600/20 text-red-400 border-red-600/30"
      case "in-progress":
        return "bg-yellow-600/20 text-yellow-400 border-yellow-600/30"
      case "resolved":
        return "bg-green-600/20 text-green-400 border-green-600/30"
      default:
        return "bg-gray-600/20 text-gray-400 border-gray-600/30"
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Customer Management</h1>
          <p className="text-gray-400">NPS/CSAT tracking, satisfaction management, and complaint resolution</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" size="sm" className="bg-gray-800 border-gray-700 text-white hover:bg-gray-700">
            <Download className="h-4 w-4 mr-2" />
            Export
          </Button>
          <Button size="sm" className="bg-green-600 hover:bg-green-700">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Net Promoter Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-white">71</span>
                <Badge className="bg-green-600/20 text-green-400 border-green-600/30">
                  +4 this month
                </Badge>
              </div>
              <Progress value={71} className="h-2" />
              <p className="text-xs text-gray-400">Excellent performance</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">CSAT Score</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-white">4.8</span>
                <Badge className="bg-green-600/20 text-green-400 border-green-600/30">
                  +0.2
                </Badge>
              </div>
              <div className="flex items-center space-x-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className={`h-3 w-3 ${star <= 4.8 ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} />
                ))}
              </div>
              <p className="text-xs text-gray-400">Above target (4.0)</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Active Complaints</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-white">3</span>
                <Badge className="bg-yellow-600/20 text-yellow-400 border-yellow-600/30">
                  -2 this week
                </Badge>
              </div>
              <Progress value={20} className="h-2" />
              <p className="text-xs text-gray-400">2h avg response time</p>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-400">Customer Retention</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-white">96.8%</span>
                <Badge className="bg-green-600/20 text-green-400 border-green-600/30">
                  +1.2%
                </Badge>
              </div>
              <Progress value={96.8} className="h-2" />
              <p className="text-xs text-gray-400">Industry leading</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList className="grid w-full grid-cols-4 bg-gray-800 border-gray-700">
          <TabsTrigger value="overview" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Overview
          </TabsTrigger>
          <TabsTrigger value="customers" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Customers
          </TabsTrigger>
          <TabsTrigger value="complaints" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Complaints
          </TabsTrigger>
          <TabsTrigger value="surveys" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Surveys
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* NPS Trends */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">NPS Trends</CardTitle>
                <CardDescription className="text-gray-400">Net Promoter Score evolution over time</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={npsData}>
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
                    <Line type="monotone" dataKey="nps" stroke="#22c55e" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Satisfaction Distribution */}
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Satisfaction Distribution</CardTitle>
                <CardDescription className="text-gray-400">Customer satisfaction segmentation</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={satisfactionDistribution}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={120}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {satisfactionDistribution.map((entry, index) => (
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
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* CSAT Trends */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">CSAT Score Trends</CardTitle>
              <CardDescription className="text-gray-400">Customer satisfaction score performance vs target</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={csatTrends}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                  <XAxis dataKey="month" stroke="#9CA3AF" />
                  <YAxis stroke="#9CA3AF" domain={[3, 5]} />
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
                  <Area type="monotone" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.3} />
                  <Line type="monotone" dataKey="target" stroke="#ef4444" strokeDasharray="5 5" />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-4">
          {/* Search and Filters */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Customer Search & Filters</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search customers..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 bg-gray-800 border-gray-600 text-white"
                  />
                </div>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-40 bg-gray-800 border-gray-600 text-white">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="all" className="text-white hover:bg-gray-700">All Status</SelectItem>
                    <SelectItem value="active" className="text-white hover:bg-gray-700">Active</SelectItem>
                    <SelectItem value="at-risk" className="text-white hover:bg-gray-700">At Risk</SelectItem>
                    <SelectItem value="churned" className="text-white hover:bg-gray-700">Churned</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Customer List */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Customer Directory</CardTitle>
              <CardDescription className="text-gray-400">Detailed customer information and satisfaction scores</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredCustomers.map((customer) => (
                  <div key={customer.id} className="flex items-center justify-between p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-600/20 rounded-md">
                        <User className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{customer.name}</h4>
                        <div className="flex items-center space-x-4 text-sm text-gray-400">
                          <span className="flex items-center">
                            <Mail className="h-3 w-3 mr-1" />
                            {customer.email}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="h-3 w-3 mr-1" />
                            {customer.location}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-white">NPS: {customer.npsScore}</p>
                        <div className="flex items-center">
                          {getSatisfactionIcon(customer.satisfaction)}
                          <Badge className={`ml-1 ${getSatisfactionColor(customer.satisfaction)}`}>
                            {customer.satisfaction}
                          </Badge>
                        </div>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-white">CSAT: {customer.csatScore}</p>
                        <div className="flex items-center space-x-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <Star key={star} className={`h-3 w-3 ${star <= customer.csatScore ? 'text-yellow-400 fill-current' : 'text-gray-600'}`} />
                          ))}
                        </div>
                      </div>
                      <div className="text-center">
                        <Badge className={getStatusColor(customer.status)}>
                          {customer.status}
                        </Badge>
                        <p className="text-gray-400 text-xs mt-1">{customer.totalRepairs} repairs</p>
                      </div>
                      <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                        View Profile
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="complaints" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Complaint Management</CardTitle>
              <CardDescription className="text-gray-400">Track and resolve customer complaints efficiently</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="text-gray-300">ID</TableHead>
                      <TableHead className="text-gray-300">Customer</TableHead>
                      <TableHead className="text-gray-300">Category</TableHead>
                      <TableHead className="text-gray-300">Priority</TableHead>
                      <TableHead className="text-gray-300">Status</TableHead>
                      <TableHead className="text-gray-300">Assigned To</TableHead>
                      <TableHead className="text-gray-300">Response Time</TableHead>
                      <TableHead className="text-gray-300">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {complaints.map((complaint) => (
                      <TableRow key={complaint.id} className="border-gray-700 hover:bg-gray-700/50">
                        <TableCell className="text-blue-400 font-mono">{complaint.id}</TableCell>
                        <TableCell className="text-white">{complaint.customer}</TableCell>
                        <TableCell className="text-gray-300">{complaint.category}</TableCell>
                        <TableCell>
                          <Badge className={getPriorityColor(complaint.priority)}>
                            {complaint.priority}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge className={getComplaintStatusColor(complaint.status)}>
                            {complaint.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-300">{complaint.assignedTo}</TableCell>
                        <TableCell className="text-gray-300">{complaint.responseTime}</TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                            Resolve
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="surveys" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Customer Feedback Surveys</CardTitle>
              <CardDescription className="text-gray-400">Collect and analyze customer feedback</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Quick Survey */}
              <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg">
                <h4 className="font-medium text-white mb-4">Post-Repair Satisfaction Survey</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">How would you rate our service? (1-10)</label>
                    <div className="flex space-x-2">
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                        <Button key={num} variant="outline" size="sm" className="w-10 h-10 bg-gray-800 border-gray-600 text-white hover:bg-green-600">
                          {num}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="text-sm text-gray-400 mb-2 block">Additional Comments</label>
                    <Textarea 
                      placeholder="Please share any additional feedback..."
                      className="bg-gray-800 border-gray-600 text-white"
                    />
                  </div>
                  <Button className="bg-green-600 hover:bg-green-700">Submit Feedback</Button>
                </div>
              </div>

              {/* Survey Results Summary */}
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg text-center">
                  <ThumbsUp className="h-8 w-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">89%</div>
                  <p className="text-sm text-gray-400">Positive Feedback</p>
                </div>
                <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg text-center">
                  <Star className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">4.6</div>
                  <p className="text-sm text-gray-400">Avg Rating</p>
                </div>
                <div className="p-4 bg-gray-700 border border-gray-600 rounded-lg text-center">
                  <MessageSquare className="h-8 w-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-white">156</div>
                  <p className="text-sm text-gray-400">Total Responses</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
