"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Shield,
  Search,
  Filter,
  Download,
  RefreshCw,
  Clock,
  User,
  MapPin,
  Wrench,
  CheckCircle,
  AlertTriangle,
  FileText,
  Calendar,
  Activity,
  Eye,
  Settings,
} from "lucide-react"

// Mock audit log data
const auditLogs = [
  {
    id: "AL-001",
    timestamp: "2024-08-20 14:30:25",
    action: "Repair Completed",
    technician: "John Smith",
    shop: "TechServ Solutions",
    location: "Los Angeles, CA",
    productId: "TC-4521",
    category: "HVAC Repair",
    status: "completed",
    duration: "2h 45m",
    notes: "Replaced faulty compressor unit",
    compliance: "passed",
  },
  {
    id: "AL-002",
    timestamp: "2024-08-20 13:15:10",
    action: "Parts Ordered",
    technician: "Sarah Johnson",
    shop: "Global Service Partners",
    location: "London, UK",
    productId: "SP-3892",
    category: "Parts Management",
    status: "pending",
    duration: "-",
    notes: "Ordered motor assembly for upcoming repair",
    compliance: "pending",
  },
  {
    id: "AL-003",
    timestamp: "2024-08-20 12:00:45",
    action: "Diagnostic Started",
    technician: "Mike Chen",
    shop: "Asia Pacific Services",
    location: "Singapore",
    productId: "AI-7634",
    category: "Diagnostics",
    status: "in-progress",
    duration: "1h 20m",
    notes: "Running comprehensive system diagnostics",
    compliance: "passed",
  },
  {
    id: "AL-004",
    timestamp: "2024-08-20 11:30:15",
    action: "Quality Check",
    technician: "Emily Davis",
    shop: "TechServ Solutions",
    location: "New York, NY",
    productId: "QC-1234",
    category: "Quality Assurance",
    status: "completed",
    duration: "45m",
    notes: "Post-repair quality verification completed",
    compliance: "passed",
  },
  {
    id: "AL-005",
    timestamp: "2024-08-20 10:45:30",
    action: "Warranty Claim",
    technician: "Robert Wilson",
    shop: "Precision Repair Co",
    location: "Dallas, TX",
    productId: "WC-5678",
    category: "Warranty",
    status: "approved",
    duration: "30m",
    notes: "Warranty claim processed and approved",
    compliance: "passed",
  },
  {
    id: "AL-006",
    timestamp: "2024-08-20 09:20:18",
    action: "Repair Delayed",
    technician: "Lisa Brown",
    shop: "Metro Service Hub",
    location: "Chicago, IL",
    productId: "RD-9876",
    category: "Issue Management",
    status: "delayed",
    duration: "3h 15m",
    notes: "Delayed due to parts availability",
    compliance: "review",
  },
]

const complianceMetrics = [
  { category: "Repair Procedures", score: 98.5, target: 95, trend: "+2.1%" },
  { category: "Documentation", score: 94.2, target: 90, trend: "+1.8%" },
  { category: "Safety Protocols", score: 99.1, target: 98, trend: "+0.5%" },
  { category: "Quality Standards", score: 96.8, target: 95, trend: "+1.2%" },
]

const technicianActivity = [
  { name: "John Smith", repairs: 23, compliance: 98.5, location: "Los Angeles" },
  { name: "Sarah Johnson", repairs: 19, compliance: 97.2, location: "London" },
  { name: "Mike Chen", repairs: 21, compliance: 99.1, location: "Singapore" },
  { name: "Emily Davis", repairs: 17, compliance: 96.8, location: "New York" },
  { name: "Robert Wilson", repairs: 15, compliance: 95.4, location: "Dallas" },
]

export function AuditLogDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [filterCategory, setFilterCategory] = useState("all")

  const filteredLogs = auditLogs.filter((log) => {
    const matchesSearch = 
      log.technician.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.shop.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.productId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.action.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = filterStatus === "all" || log.status === filterStatus
    const matchesCategory = filterCategory === "all" || log.category === filterCategory
    
    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-600/20 text-green-400 border-green-600/30"
      case "in-progress":
        return "bg-blue-600/20 text-blue-400 border-blue-600/30"
      case "pending":
        return "bg-yellow-600/20 text-yellow-400 border-yellow-600/30"
      case "delayed":
        return "bg-red-600/20 text-red-400 border-red-600/30"
      case "approved":
        return "bg-green-600/20 text-green-400 border-green-600/30"
      default:
        return "bg-gray-600/20 text-gray-400 border-gray-600/30"
    }
  }

  const getComplianceColor = (compliance: string) => {
    switch (compliance) {
      case "passed":
        return "text-green-400"
      case "review":
        return "text-yellow-400"
      case "failed":
        return "text-red-400"
      default:
        return "text-gray-400"
    }
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Audit Log & Compliance</h1>
          <p className="text-gray-400">Complete traceability and accountability for all operations</p>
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

      {/* Compliance Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {complianceMetrics.map((metric, index) => (
          <Card key={index} className="bg-gray-800 border-gray-700">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">{metric.category}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-white">{metric.score}%</span>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">
                    {metric.trend}
                  </Badge>
                </div>
                <div className="space-y-1">
                  <div className="flex justify-between text-xs text-gray-400">
                    <span>Target: {metric.target}%</span>
                    <span>{((metric.score / metric.target) * 100).toFixed(0)}%</span>
                  </div>
                  <Progress value={(metric.score / metric.target) * 100} className="h-2" />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="logs" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 bg-gray-800 border-gray-700">
          <TabsTrigger value="logs" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Activity Logs
          </TabsTrigger>
          <TabsTrigger value="compliance" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Compliance
          </TabsTrigger>
          <TabsTrigger value="technicians" className="text-gray-300 data-[state=active]:bg-green-600 data-[state=active]:text-white">
            Technicians
          </TabsTrigger>
        </TabsList>

        <TabsContent value="logs" className="space-y-4">
          {/* Filters */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Filters & Search</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    placeholder="Search by technician, shop, product ID..."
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
                    <SelectItem value="completed" className="text-white hover:bg-gray-700">Completed</SelectItem>
                    <SelectItem value="in-progress" className="text-white hover:bg-gray-700">In Progress</SelectItem>
                    <SelectItem value="pending" className="text-white hover:bg-gray-700">Pending</SelectItem>
                    <SelectItem value="delayed" className="text-white hover:bg-gray-700">Delayed</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-48 bg-gray-800 border-gray-600 text-white">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent className="bg-gray-800 border-gray-700">
                    <SelectItem value="all" className="text-white hover:bg-gray-700">All Categories</SelectItem>
                    <SelectItem value="HVAC Repair" className="text-white hover:bg-gray-700">HVAC Repair</SelectItem>
                    <SelectItem value="Parts Management" className="text-white hover:bg-gray-700">Parts Management</SelectItem>
                    <SelectItem value="Diagnostics" className="text-white hover:bg-gray-700">Diagnostics</SelectItem>
                    <SelectItem value="Quality Assurance" className="text-white hover:bg-gray-700">Quality Assurance</SelectItem>
                    <SelectItem value="Warranty" className="text-white hover:bg-gray-700">Warranty</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Audit Log Table */}
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Activity Log</CardTitle>
              <CardDescription className="text-gray-400">
                Real-time tracking of all repair operations and technician activities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow className="border-gray-700">
                      <TableHead className="text-gray-300">Timestamp</TableHead>
                      <TableHead className="text-gray-300">Action</TableHead>
                      <TableHead className="text-gray-300">Technician</TableHead>
                      <TableHead className="text-gray-300">Shop</TableHead>
                      <TableHead className="text-gray-300">Product ID</TableHead>
                      <TableHead className="text-gray-300">Status</TableHead>
                      <TableHead className="text-gray-300">Duration</TableHead>
                      <TableHead className="text-gray-300">Compliance</TableHead>
                      <TableHead className="text-gray-300">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredLogs.map((log) => (
                      <TableRow key={log.id} className="border-gray-700 hover:bg-gray-700/50">
                        <TableCell className="text-gray-300 font-mono text-sm">{log.timestamp}</TableCell>
                        <TableCell className="text-white font-medium">{log.action}</TableCell>
                        <TableCell className="text-gray-300">{log.technician}</TableCell>
                        <TableCell className="text-gray-300">{log.shop}</TableCell>
                        <TableCell className="text-blue-400 font-mono">{log.productId}</TableCell>
                        <TableCell>
                          <Badge className={getStatusColor(log.status)}>
                            {log.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-gray-300">{log.duration}</TableCell>
                        <TableCell>
                          <span className={getComplianceColor(log.compliance)}>
                            {log.compliance}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                            <Eye className="h-4 w-4" />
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

        <TabsContent value="compliance" className="space-y-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Compliance Overview</CardTitle>
                <CardDescription className="text-gray-400">Regulatory compliance status</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-green-600/20 border border-green-600/30 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <h4 className="font-medium text-green-400">ISO 9001 Certification</h4>
                  </div>
                  <p className="text-sm text-gray-300">Quality management standards fully compliant</p>
                  <Progress value={100} className="mt-2 h-2" />
                </div>
                
                <div className="p-4 bg-green-600/20 border border-green-600/30 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <h4 className="font-medium text-green-400">Safety Regulations</h4>
                  </div>
                  <p className="text-sm text-gray-300">OSHA compliance maintained</p>
                  <Progress value={99} className="mt-2 h-2" />
                </div>

                <div className="p-4 bg-yellow-600/20 border border-yellow-600/30 rounded-lg">
                  <div className="flex items-center space-x-2 mb-2">
                    <AlertTriangle className="h-5 w-5 text-yellow-400" />
                    <h4 className="font-medium text-yellow-400">Environmental Standards</h4>
                  </div>
                  <p className="text-sm text-gray-300">Minor documentation updates required</p>
                  <Progress value={85} className="mt-2 h-2" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Audit Trail Summary</CardTitle>
                <CardDescription className="text-gray-400">Recent audit findings and actions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <FileText className="h-5 w-5 text-blue-400" />
                    <div>
                      <p className="font-medium text-white">Documentation Review</p>
                      <p className="text-sm text-gray-400">Last audit: Aug 15, 2024</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Passed</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Settings className="h-5 w-5 text-purple-400" />
                    <div>
                      <p className="font-medium text-white">Process Audit</p>
                      <p className="text-sm text-gray-400">Last audit: Aug 10, 2024</p>
                    </div>
                  </div>
                  <Badge className="bg-green-600/20 text-green-400 border-green-600/30">Passed</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Shield className="h-5 w-5 text-green-400" />
                    <div>
                      <p className="font-medium text-white">Security Audit</p>
                      <p className="text-sm text-gray-400">Last audit: Aug 5, 2024</p>
                    </div>
                  </div>
                  <Badge className="bg-yellow-600/20 text-yellow-400 border-yellow-600/30">Review</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="technicians" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Technician Performance & Accountability</CardTitle>
              <CardDescription className="text-gray-400">Individual technician activity and compliance tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {technicianActivity.map((tech, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 border border-gray-600 rounded-lg">
                    <div className="flex items-center space-x-4">
                      <div className="p-2 bg-blue-600/20 rounded-md">
                        <User className="h-5 w-5 text-blue-400" />
                      </div>
                      <div>
                        <h4 className="font-medium text-white">{tech.name}</h4>
                        <p className="text-sm text-gray-400 flex items-center">
                          <MapPin className="h-3 w-3 mr-1" />
                          {tech.location}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-6 text-sm">
                      <div className="text-center">
                        <p className="font-medium text-white">{tech.repairs}</p>
                        <p className="text-gray-400">Repairs</p>
                      </div>
                      <div className="text-center">
                        <p className="font-medium text-green-400">{tech.compliance}%</p>
                        <p className="text-gray-400">Compliance</p>
                      </div>
                      <Progress value={tech.compliance} className="w-20 h-2" />
                      <Button variant="outline" size="sm" className="bg-gray-800 border-gray-600 text-white hover:bg-gray-700">
                        View Details
                      </Button>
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
