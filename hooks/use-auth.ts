"use client"

import { useContext } from "react"
import { AuthContext } from "@/providers/auth-provider"

export function useAuth() {
  const context = useContext(AuthContext as any)
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider")
  }
  return context
}

// Re-export AuthContext for easier importing
export { AuthContext }
