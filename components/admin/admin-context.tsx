"use client"

import { createContext, useContext, useEffect, useState, type ReactNode } from "react"

interface AdminUser {
  id: string
  email: string
  name: string
  role: string
}

interface AdminContextType {
  isAdmin: boolean
  user: AdminUser | null
  isLoading: boolean
  logout: () => Promise<void>
}

const AdminContext = createContext<AdminContextType>({
  isAdmin: false,
  user: null,
  isLoading: true,
  logout: async () => {},
})

export function AdminProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AdminUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    checkSession()
  }, [])

  const checkSession = async () => {
    try {
      const res = await fetch("/api/auth/session")
      if (res.ok) {
        const data = await res.json()
        if (data.user) {
          setUser(data.user)
        }
      }
    } catch (error) {
      console.error("Session check failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const logout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" })
      setUser(null)
      window.location.href = "/"
    } catch (error) {
      console.error("Logout failed:", error)
    }
  }

  return (
    <AdminContext.Provider value={{ isAdmin: !!user, user, isLoading, logout }}>
      {children}
    </AdminContext.Provider>
  )
}

export function useAdmin() {
  return useContext(AdminContext)
}
