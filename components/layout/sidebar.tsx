"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { useAuth } from "@/hooks/use-auth"
import { Button } from "@/components/ui/button"
import { LayoutDashboard, FileText, Table2, BarChart3, Settings, User, LogOut, Leaf, Menu, X } from "lucide-react"
import { useState } from "react"

// Farmer: Enter AMU ✅, Dashboard ✅, Upload Lab ❌, View All Farms ❌, Manage Users/MRLs ❌
// Lab: Upload Lab ✅, Dashboard ✅, Enter AMU ❌, View All Farms ❌, Manage Users/MRLs ❌
// Regulator: Dashboard ✅, View All Farms ✅, Enter AMU ❌, Upload Lab ❌, Manage Users/MRLs ❌
// Admin: Dashboard ✅, View All Farms ✅, Manage Users/MRLs ✅, Enter AMU ❌, Upload Lab ❌
const navigationItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard, roles: ["farmer", "lab", "regulator", "admin"] },
  { href: "/data-entry", label: "Data Entry (AMU)", icon: FileText, roles: ["farmer"] },
  { href: "/lab-upload", label: "Lab Upload", icon: FileText, roles: ["lab"] },
  { href: "/data-tables", label: "Data Tables", icon: Table2, roles: ["regulator", "admin"] },
  { href: "/analytics", label: "Analytics", icon: BarChart3, roles: ["regulator", "admin"] },
  { href: "/manage-users", label: "Manage Users/MRLs", icon: Settings, roles: ["admin"] },
  { href: "/profile", label: "Profile", icon: User, roles: ["farmer", "lab", "regulator", "admin"] },
  { href: "/settings", label: "Settings", icon: Settings, roles: ["farmer", "lab", "regulator", "admin"] },
]

export default function Sidebar() {
  const pathname = usePathname()
  const router = useRouter()
  const { user, logout } = useAuth()
  const [open, setOpen] = useState(false)

  if (!user) return null

  const visibleItems = navigationItems.filter((item) => item.roles.includes(user.role))

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  const NavItems = () => (
    <>
      {visibleItems.map((item) => {
        const Icon = item.icon
        const isActive = pathname === item.href
        return (
          <Link key={item.href} href={item.href}>
            <Button
              variant={isActive ? "default" : "ghost"}
              className="w-full justify-start"
              onClick={() => setOpen(false)}
            >
              <Icon className="w-4 h-4 mr-2" />
              {item.label}
            </Button>
          </Link>
        )
      })}
    </>
  )

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="md:hidden fixed top-4 right-4 z-50">
        <Button variant="outline" size="icon" onClick={() => setOpen(!open)}>
          {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </Button>
      </div>

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-sidebar border-r border-sidebar-border h-screen sticky top-0">
        <div className="p-6 border-b border-sidebar-border">
          <div className="flex items-center gap-2">
            <Leaf className="w-6 h-6 text-sidebar-primary" />
            <span className="text-lg font-bold text-sidebar-primary">Agrolyze</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          <NavItems />
        </nav>

        <div className="p-4 border-t border-sidebar-border space-y-2">
          <div className="text-sm font-medium text-sidebar-foreground truncate">{user.name}</div>
          <div className="text-xs text-sidebar-accent-foreground capitalize truncate">
            {user.role.replace("_", " ")}
          </div>
          <Button
            variant="outline"
            className="w-full justify-start text-destructive bg-transparent"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile Sidebar */}
      {open && (
        <div className="md:hidden fixed inset-0 z-40 bg-black/50">
          <aside className="w-64 bg-sidebar h-screen flex flex-col">
            <div className="p-6 border-b border-sidebar-border">
              <div className="flex items-center gap-2">
                <Leaf className="w-6 h-6 text-sidebar-primary" />
                <span className="text-lg font-bold text-sidebar-primary">Agrolyze</span>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-2">
              <NavItems />
            </nav>

            <div className="p-4 border-t border-sidebar-border space-y-2">
              <div className="text-sm font-medium text-sidebar-foreground">{user.name}</div>
              <div className="text-xs text-sidebar-accent-foreground capitalize">{user.role.replace("_", " ")}</div>
              <Button
                variant="outline"
                className="w-full justify-start text-destructive bg-transparent"
                onClick={() => {
                  handleLogout()
                  setOpen(false)
                }}
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </aside>
        </div>
      )}
    </>
  )
}
