"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  Users,
  MapPin,
  Star,
  TrendingUp,
  DollarSign,
  Phone,
  Mail,
  Award,
  Search,
  MoreVertical,
  MessageSquare,
  Calendar,
  Target,
  Globe,
  Shield,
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
} from "recharts"

const partnerData = [
  {
    id: 1,
    name: "TechServ Solutions",
    tier: "Gold",
    rating: 4.8,
    location: "North America",
    specialties: ["HVAC", "Industrial"],
    revenue: 2400000,
    growth: 15.2,
    satisfaction: 96,
    certifications: 12,
    activeContracts: 45,
    responseTime: "2.1 hrs",
    completionRate: 98.5,
    avatar: "/professional-woman-executive.png",
    contact: { phone: "+1-555-0123", email: "contact@techserv.com" },
    territories: ["California", "Nevada", "Arizona"],
    joinDate: "2019-03-15",
  },
  {
    id: 2,
    name: "Global Service Partners",
    tier: "Platinum",
    rating: 4.9,
    location: "Europe",
    specialties: ["Electronics", "Automotive"],
    revenue: 3200000,
    growth: 22.8,
    satisfaction: 98,
    certifications: 18,
    activeContracts: 67,
    responseTime: "1.8 hrs",
    completionRate: 99.2,
    avatar: "/professional-man-manager.png",
    contact: { phone: "+44-20-7123-4567", email: "info@globalservice.eu" },
    territories: ["UK", "Germany", "France"],
    joinDate: "2017-08-22",
  },
  {
    id: 3,
    name: "Asia Pacific Services",
    tier: "Silver",
    rating: 4.6,
    location: "Asia Pacific",
    specialties: ["Manufacturing", "Logistics"],
    revenue: 1800000,
    growth: 8.5,
    satisfaction: 92,
    certifications: 8,
    activeContracts: 32,
    responseTime: "3.2 hrs",
    completionRate: 95.8,
    avatar: "/professional-technician.png",
    contact: { phone: "+65-6123-4567", email: "support@apservices.sg" },
    territories: ["Singapore", "Malaysia", "Thailand"],
    joinDate: "2020-11-10",
  },
]

const performanceData = [
  { month: "Jan", revenue: 2800000, satisfaction: 94, contracts: 42 },
  { month: "Feb", revenue: 3100000, satisfaction: 95, contracts: 48 },
  { month: "Mar", revenue: 2900000, satisfaction: 96, contracts: 45 },
  { month: "Apr", revenue: 3400000, satisfaction: 97, contracts: 52 },
  { month: "May", revenue: 3600000, satisfaction: 96, contracts: 55 },
  { month: "Jun", revenue: 3800000, satisfaction: 98, contracts: 58 },
]

const tierDistribution = [
  { name: "Platinum", value: 15, color: "#e5e7eb" },
  { name: "Gold", value: 35, color: "#fbbf24" },
  { name: "Silver", value: 40, color: "#9ca3af" },
  { name: "Bronze", value: 10, color: "#cd7c2f" },
]

const territoryData = [
  { region: "North America", partners: 45, revenue: 12500000, growth: 18.2 },
  { region: "Europe", partners: 38, revenue: 11200000, growth: 15.8 },
  { region: "Asia Pacific", partners: 32, revenue: 8900000, growth: 22.5 },
  { region: "Latin America", partners: 18, revenue: 4200000, growth: 12.3 },
  { region: "Middle East", partners: 12, revenue: 3100000, growth: 28.7 },
]

export default function PartnerNetworkDashboard() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedTier, setSelectedTier] = useState("all")
  const [selectedPartner, setSelectedPartner] = useState(null)

  const filteredPartners = partnerData.filter((partner) => {
    const matchesSearch =
      partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partner.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesTier = selectedTier === "all" || partner.tier.toLowerCase() === selectedTier.toLowerCase()
    return matchesSearch && matchesTier
  })

  const getTierColor = (tier) => {
    switch (tier.toLowerCase()) {
      case "platinum":
        return "bg-gray-100 text-gray-800 border-gray-300"
      case "gold":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      case "silver":
        return "bg-gray-100 text-gray-600 border-gray-400"
      case "bronze":
        return "bg-orange-100 text-orange-800 border-orange-300"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Partner Network</h1>
          <p className="text-gray-400 mt-1">Manage and optimize your partner ecosystem</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent">
            <MessageSquare className="w-4 h-4 mr-2" />
            Communicate
          </Button>
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Users className="w-4 h-4 mr-2" />
            Add Partner
          </Button>
        </div>
      </div>

      {/* Network Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Total Partners</p>
                <p className="text-2xl font-bold text-white">145</p>
                <p className="text-green-400 text-sm flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +12% this quarter
                </p>
              </div>
              <Users className="w-8 h-8 text-blue-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Network Revenue</p>
                <p className="text-2xl font-bold text-white">$42.8M</p>
                <p className="text-green-400 text-sm flex items-center mt-1">
                  <TrendingUp className="w-3 h-3 mr-1" />
                  +18.5% YoY
                </p>
              </div>
              <DollarSign className="w-8 h-8 text-green-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Avg Satisfaction</p>
                <p className="text-2xl font-bold text-white">96.2%</p>
                <p className="text-green-400 text-sm flex items-center mt-1">
                  <Star className="w-3 h-3 mr-1" />
                  +2.1% this month
                </p>
              </div>
              <Award className="w-8 h-8 text-yellow-400" />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gray-800 border-gray-700">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-400 text-sm">Active Contracts</p>
                <p className="text-2xl font-bold text-white">1,247</p>
                <p className="text-green-400 text-sm flex items-center mt-1">
                  <Target className="w-3 h-3 mr-1" />
                  +8.3% this month
                </p>
              </div>
              <Shield className="w-8 h-8 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="partners" className="space-y-4">
        <TabsList className="bg-gray-800 border-gray-700">
          <TabsTrigger value="partners" className="data-[state=active]:bg-gray-700">
            Partners
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-gray-700">
            Performance
          </TabsTrigger>
          <TabsTrigger value="territories" className="data-[state=active]:bg-gray-700">
            Territories
          </TabsTrigger>
          <TabsTrigger value="analytics" className="data-[state=active]:bg-gray-700">
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="partners" className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search partners..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-gray-800 border-gray-600 text-white"
              />
            </div>
            <select
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
              className="px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white"
            >
              <option value="all">All Tiers</option>
              <option value="platinum">Platinum</option>
              <option value="gold">Gold</option>
              <option value="silver">Silver</option>
              <option value="bronze">Bronze</option>
            </select>
          </div>

          {/* Partner Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredPartners.map((partner) => (
              <Card key={partner.id} className="bg-gray-800 border-gray-700 hover:border-gray-600 transition-colors">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={partner.avatar || "/placeholder.svg"} />
                        <AvatarFallback className="bg-gray-700 text-white">
                          {partner.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <CardTitle className="text-white text-lg">{partner.name}</CardTitle>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge className={getTierColor(partner.tier)}>{partner.tier}</Badge>
                          <div className="flex items-center text-yellow-400">
                            <Star className="w-3 h-3 mr-1 fill-current" />
                            <span className="text-sm">{partner.rating}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white">
                      <MoreVertical className="w-4 h-4" />
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-400">Location</p>
                      <p className="text-white flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {partner.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-gray-400">Revenue</p>
                      <p className="text-white">${(partner.revenue / 1000000).toFixed(1)}M</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Growth</p>
                      <p className="text-green-400">+{partner.growth}%</p>
                    </div>
                    <div>
                      <p className="text-gray-400">Contracts</p>
                      <p className="text-white">{partner.activeContracts}</p>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Satisfaction</span>
                      <span className="text-white">{partner.satisfaction}%</span>
                    </div>
                    <Progress value={partner.satisfaction} className="h-2" />
                  </div>

                  <div className="space-y-2">
                    <p className="text-gray-400 text-sm">Specialties</p>
                    <div className="flex flex-wrap gap-1">
                      {partner.specialties.map((specialty, index) => (
                        <Badge key={index} variant="secondary" className="text-xs bg-gray-700 text-gray-300">
                          {specialty}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                    >
                      <Phone className="w-3 h-3 mr-1" />
                      Call
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-gray-600 text-gray-300 hover:bg-gray-700 bg-transparent"
                    >
                      <Mail className="w-3 h-3 mr-1" />
                      Email
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Network Revenue Trend</CardTitle>
                <CardDescription className="text-gray-400">
                  Monthly revenue performance across all partners
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px" }}
                      labelStyle={{ color: "#F3F4F6" }}
                    />
                    <Area type="monotone" dataKey="revenue" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.3} />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Partner Tier Distribution</CardTitle>
                <CardDescription className="text-gray-400">Current distribution of partner tiers</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={tierDistribution}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                      label={({ name, value }) => `${name}: ${value}%`}
                    >
                      {tierDistribution.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px" }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Satisfaction Scores</CardTitle>
                <CardDescription className="text-gray-400">Customer satisfaction trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" domain={[90, 100]} />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px" }}
                      labelStyle={{ color: "#F3F4F6" }}
                    />
                    <Line type="monotone" dataKey="satisfaction" stroke="#10B981" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Active Contracts</CardTitle>
                <CardDescription className="text-gray-400">Contract volume trends</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={performanceData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="month" stroke="#9CA3AF" />
                    <YAxis stroke="#9CA3AF" />
                    <Tooltip
                      contentStyle={{ backgroundColor: "#1F2937", border: "1px solid #374151", borderRadius: "8px" }}
                      labelStyle={{ color: "#F3F4F6" }}
                    />
                    <Bar dataKey="contracts" fill="#8B5CF6" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="territories" className="space-y-4">
          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Regional Performance</CardTitle>
              <CardDescription className="text-gray-400">
                Partner distribution and performance by region
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {territoryData.map((region, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
                    <div className="flex items-center gap-4">
                      <Globe className="w-8 h-8 text-blue-400" />
                      <div>
                        <h3 className="text-white font-semibold">{region.region}</h3>
                        <p className="text-gray-400 text-sm">{region.partners} partners</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-white font-semibold">${(region.revenue / 1000000).toFixed(1)}M</p>
                      <p className="text-green-400 text-sm">+{region.growth}% growth</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Avg Response Time</p>
                    <p className="text-2xl font-bold text-white">2.3 hrs</p>
                    <p className="text-green-400 text-sm">-15% improvement</p>
                  </div>
                  <Calendar className="w-8 h-8 text-blue-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Completion Rate</p>
                    <p className="text-2xl font-bold text-white">97.8%</p>
                    <p className="text-green-400 text-sm">+2.1% this quarter</p>
                  </div>
                  <Target className="w-8 h-8 text-green-400" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gray-800 border-gray-700">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-sm">Partner Retention</p>
                    <p className="text-2xl font-bold text-white">94.2%</p>
                    <p className="text-green-400 text-sm">Industry leading</p>
                  </div>
                  <Shield className="w-8 h-8 text-purple-400" />
                </div>
              </CardContent>
            </Card>
          </div>

          <Card className="bg-gray-800 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white">Partner Performance Insights</CardTitle>
              <CardDescription className="text-gray-400">
                AI-powered recommendations for partner optimization
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 bg-blue-900/20 border border-blue-700 rounded-lg">
                <h4 className="text-blue-300 font-semibold mb-2">Growth Opportunity</h4>
                <p className="text-gray-300 text-sm">
                  Asia Pacific region shows 22.5% growth potential. Consider expanding partner network in Thailand and
                  Vietnam.
                </p>
              </div>
              <div className="p-4 bg-yellow-900/20 border border-yellow-700 rounded-lg">
                <h4 className="text-yellow-300 font-semibold mb-2">Performance Alert</h4>
                <p className="text-gray-300 text-sm">
                  3 partners showing declining satisfaction scores. Recommend immediate performance review and support.
                </p>
              </div>
              <div className="p-4 bg-green-900/20 border border-green-700 rounded-lg">
                <h4 className="text-green-300 font-semibold mb-2">Success Pattern</h4>
                <p className="text-gray-300 text-sm">
                  Gold-tier partners with HVAC specialization show 18% higher revenue. Consider targeted recruitment.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
