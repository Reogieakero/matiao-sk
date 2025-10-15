"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { checkAdminAuth, setAdminAuth, clearAdminAuth } from "@/utils/local-storage-utils"

interface AdminContextType {
  isAuthenticated: boolean
  login: (username: string, password: string) => boolean
  logout: () => void
}

const AdminContext = createContext<AdminContextType | undefined>(undefined)

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check authentication status on mount
    setIsAuthenticated(checkAdminAuth())
  }, [])

  const login = (username: string, password: string): boolean => {
    // Fixed credentials
    if (username === "matiao" && password === "barangay2025matiao") {
      setAdminAuth(true)
      setIsAuthenticated(true)
      return true
    }
    return false
  }

  const logout = () => {
    clearAdminAuth()
    setIsAuthenticated(false)
  }

  return <AdminContext.Provider value={{ isAuthenticated, login, logout }}>{children}</AdminContext.Provider>
}

export function useAdmin() {
  const context = useContext(AdminContext)
  if (context === undefined) {
    throw new Error("useAdmin must be used within an AdminProvider")
  }
  return context
}
