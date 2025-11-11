"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useEffect } from "react"
import Sidebar from "@/components/layout/sidebar"
import AnalyticsContent from "@/components/analytics/analytics-content"

export default function AnalyticsPage() {
  const router = useRouter()
  const { user, loading } = useAuth()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
    }
  }, [user, loading, router])

  if (loading || !user) return null

  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <main className="flex-1">
        <AnalyticsContent />
      </main>
    </div>
  )
}
