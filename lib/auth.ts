export interface User {
  id: string
  email: string
  name: string
  role: "oem_executive" | "service_manager" | "admin"
  company?: string
  permissions: string[]
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
}

// Role-based permissions
export const PERMISSIONS = {
  VIEW_DASHBOARD: "view_dashboard",
  VIEW_ANALYTICS: "view_analytics",
  VIEW_RND_INSIGHTS: "view_rnd_insights",
  MANAGE_PRODUCTS: "manage_products",
  MANAGE_PARTNERS: "manage_partners",
  VIEW_REVENUE: "view_revenue",
  MANAGE_USERS: "manage_users",
  SYSTEM_ADMIN: "system_admin",
} as const

export const ROLE_PERMISSIONS = {
  oem_executive: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.VIEW_RND_INSIGHTS,
    PERMISSIONS.MANAGE_PRODUCTS,
    PERMISSIONS.MANAGE_PARTNERS,
    PERMISSIONS.VIEW_REVENUE,
  ],
  service_manager: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.VIEW_RND_INSIGHTS,
    PERMISSIONS.MANAGE_PRODUCTS,
  ],
  admin: [
    PERMISSIONS.VIEW_DASHBOARD,
    PERMISSIONS.VIEW_ANALYTICS,
    PERMISSIONS.VIEW_RND_INSIGHTS,
    PERMISSIONS.MANAGE_PRODUCTS,
    PERMISSIONS.MANAGE_PARTNERS,
    PERMISSIONS.VIEW_REVENUE,
    PERMISSIONS.MANAGE_USERS,
    PERMISSIONS.SYSTEM_ADMIN,
  ],
}

export function getUserPermissions(role: User["role"]): string[] {
  return ROLE_PERMISSIONS[role] || []
}

export function hasPermission(user: User | null, permission: string): boolean {
  if (!user) return false
  return user.permissions.includes(permission)
}

// Mock authentication function
export async function authenticateUser(credentials: {
  email: string
  password: string
  role: string
}): Promise<User> {
  console.log("[v0] Authentication attempt:", { email: credentials.email, role: credentials.role })

  // In a real app, this would validate against a backend
  const mockUsers = {
    "exec@oem.com": {
      id: "1",
      email: "exec@oem.com",
      name: "John Executive",
      role: "oem_executive" as const,
      company: "TechCorp Manufacturing",
      password: "exec123",
    },
    "manager@service.com": {
      id: "2",
      email: "manager@service.com",
      name: "Sarah Manager",
      role: "service_manager" as const,
      company: "ServicePro Solutions",
      password: "manager123",
    },
    "admin@platform.com": {
      id: "3",
      email: "admin@platform.com",
      name: "Admin User",
      role: "admin" as const,
      password: "admin123",
    },
    "rio@gmail.com": {
      id: "4",
      email: "rio@gmail.com",
      name: "Rio User",
      role: "service_manager" as const,
      company: "Demo Company",
      password: "demo123",
    },
  }

  const user = mockUsers[credentials.email as keyof typeof mockUsers]
  if (!user) {
    console.log("[v0] User not found for email:", credentials.email)
    throw new Error("Invalid email address")
  }

  if (user.password !== credentials.password) {
    console.log("[v0] Invalid password for user:", credentials.email)
    throw new Error("Invalid password")
  }

  console.log("[v0] Authentication successful for:", user.name)

  const { password, ...userWithoutPassword } = user
  return {
    ...userWithoutPassword,
    permissions: getUserPermissions(user.role),
  }
}
