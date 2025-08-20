"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Building2, Shield, Users } from "lucide-react"

interface LoginFormProps {
  onLogin: (credentials: { email: string; password: string; role: string }) => void
}

export function LoginForm({ onLogin }: LoginFormProps) {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  const demoCredentials = [
    { email: "exec@oem.com", password: "exec123", role: "oem_executive", label: "OEM Executive Demo" },
    { email: "manager@service.com", password: "manager123", role: "service_manager", label: "Service Manager Demo" },
    { email: "admin@platform.com", password: "admin123", role: "admin", label: "Platform Admin Demo" },
    { email: "rio@gmail.com", password: "demo123", role: "service_manager", label: "Your Account" },
  ]

  const fillDemoCredentials = (demo: (typeof demoCredentials)[0]) => {
    setEmail(demo.email)
    setPassword(demo.password)
    setRole(demo.role)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password || !role) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    onLogin({ email, password, role })
    setIsLoading(false)
  }

  const roleOptions = [
    { value: "oem_executive", label: "OEM Executive", icon: Building2 },
    { value: "service_manager", label: "Service Manager", icon: Users },
    { value: "admin", label: "Platform Admin", icon: Shield },
  ]

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
            <Building2 className="w-6 h-6 text-primary" />
          </div>
          <CardTitle className="text-2xl font-bold">OEM Intelligence Platform</CardTitle>
          <CardDescription>Access your post-sales management dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="mb-6 p-4 bg-muted/50 rounded-lg">
            <h3 className="text-sm font-medium mb-3 text-muted-foreground">Demo Accounts:</h3>
            <div className="grid gap-2">
              {demoCredentials.map((demo, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  className="justify-start h-auto p-2 text-left"
                  onClick={() => fillDemoCredentials(demo)}
                  type="button"
                >
                  <div className="flex flex-col">
                    <span className="text-xs font-medium">{demo.label}</span>
                    <span className="text-xs text-muted-foreground">{demo.email}</span>
                  </div>
                </Button>
              ))}
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="role">Role</Label>
              <Select value={role} onValueChange={setRole} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select your role" />
                </SelectTrigger>
                <SelectContent>
                  {roleOptions.map((option) => {
                    const Icon = option.icon
                    return (
                      <SelectItem key={option.value} value={option.value}>
                        <div className="flex items-center gap-2">
                          <Icon className="w-4 h-4" />
                          {option.label}
                        </div>
                      </SelectItem>
                    )
                  })}
                </SelectContent>
              </Select>
            </div>
            <Button type="submit" className="w-full" disabled={isLoading || !email || !password || !role}>
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
