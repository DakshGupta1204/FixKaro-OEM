"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { type AuthState, authenticateUser } from "@/lib/auth"

interface AuthContextType extends AuthState {
  login: (credentials: { email: string; password: string; role: string }) => Promise<void>
  logout: () => void
  isLoading: boolean
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
  })
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored auth state on mount
    const storedUser = localStorage.getItem("oem_user")
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser)
        setAuthState({ user, isAuthenticated: true })
      } catch (error) {
        localStorage.removeItem("oem_user")
      }
    }
    setIsLoading(false)
  }, [])

  const login = async (credentials: { email: string; password: string; role: string }) => {
    try {
      const user = await authenticateUser(credentials)
      setAuthState({ user, isAuthenticated: true })
      localStorage.setItem("oem_user", JSON.stringify(user))
    } catch (error) {
      throw new Error("Authentication failed")
    }
  }

  const logout = () => {
    setAuthState({ user: null, isAuthenticated: false })
    localStorage.removeItem("oem_user")
  }

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        logout,
        isLoading,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
