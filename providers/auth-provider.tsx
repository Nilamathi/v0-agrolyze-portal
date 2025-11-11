"use client"

import type React from "react"

import { createContext, useContext, useState, useEffect } from "react"

export interface User {
  id: string
  email: string
  name: string
  role: "farmer" | "lab" | "regulator" | "admin"
  farm: {
    id: string
    name: string
  }
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (email: string, password: string) => Promise<void>
  register: (email: string, password: string, name: string, role: string, farmName: string) => Promise<void>
  logout: () => void
  updateProfile: (name: string, farmName: string) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export { AuthContext }

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("agrolyze_user")
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser))
      } catch (error) {
        console.error("[v0] Failed to parse stored user:", error)
        localStorage.removeItem("agrolyze_user")
      }
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))

    const demoUsers: Record<string, User> = {
      "farmer@agrolyze.com": {
        id: "1",
        email: "farmer@agrolyze.com",
        name: "John Farmer",
        role: "farmer",
        farm: { id: "farm1", name: "Sunrise Farm" },
      },
      "lab@agrolyze.com": {
        id: "2",
        email: "lab@agrolyze.com",
        name: "Lab Technician",
        role: "lab",
        farm: { id: "farm2", name: "Testing Lab" },
      },
      "regulator@agrolyze.com": {
        id: "3",
        email: "regulator@agrolyze.com",
        name: "Food Safety Officer",
        role: "regulator",
        farm: { id: "farm3", name: "Regional Authority" },
      },
      "admin@agrolyze.com": {
        id: "4",
        email: "admin@agrolyze.com",
        name: "System Administrator",
        role: "admin",
        farm: { id: "farm4", name: "Agrolyze Central" },
      },
    }

    if (password === "demo" && demoUsers[email]) {
      const userData = demoUsers[email]
      setUser(userData)
      localStorage.setItem("agrolyze_user", JSON.stringify(userData))
    } else {
      throw new Error(
        "Invalid credentials. Try demo password with farmer@agrolyze.com, lab@agrolyze.com, regulator@agrolyze.com, or admin@agrolyze.com",
      )
    }
  }

  const register = async (email: string, password: string, name: string, role: string, farmName: string) => {
    await new Promise((resolve) => setTimeout(resolve, 500))

    const newUser: User = {
      id: Math.random().toString(),
      email,
      name,
      role: role as "farmer" | "lab" | "regulator" | "admin",
      farm: { id: "farm_new", name: farmName },
    }

    setUser(newUser)
    localStorage.setItem("agrolyze_user", JSON.stringify(newUser))
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("agrolyze_user")
  }

  const updateProfile = (name: string, farmName: string) => {
    if (user) {
      const updatedUser = { ...user, name, farm: { ...user.farm, name: farmName } }
      setUser(updatedUser)
      localStorage.setItem("agrolyze_user", JSON.stringify(updatedUser))
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}
