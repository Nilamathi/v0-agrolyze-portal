"use client"

import { useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { useEffect } from "react"
import Sidebar from "@/components/layout/sidebar"
import DataTablesContent from "@/components/tables/data-tables-content"

export default function DataTablesPage() {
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
        <DataTablesContent />
      </main>
    </div>
  )
}
