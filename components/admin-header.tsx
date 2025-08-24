"use client"

import { useRouter } from "next/navigation"
import { clearAdminSession, getAdminSession } from "@/lib/admin-auth"
import { LogOut, Settings } from "lucide-react"
import Link from "next/link"

export function AdminHeader() {
  const router = useRouter()
  const session = getAdminSession()

  const handleLogout = () => {
    clearAdminSession()
    router.push("/admin")
  }

  return (
    <header className="bg-card border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/admin/dashboard" className="flex items-center gap-2">
            <div className="bg-primary text-primary-foreground p-2 rounded-lg">
              <Settings className="w-6 h-6" />
            </div>
            <span className="font-serif font-bold text-xl text-foreground">Admin Panel</span>
          </Link>

          <nav className="flex items-center gap-6">
            <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
              View Site
            </Link>
            <Link href="/admin/dashboard" className="text-foreground hover:text-primary transition-colors">
              Dashboard
            </Link>
            <Link href="/admin/courses" className="text-foreground hover:text-primary transition-colors">
              Courses
            </Link>
            <Link href="/admin/contacts" className="text-foreground hover:text-primary transition-colors">
              Contacts
            </Link>

            <div className="flex items-center gap-3 pl-6 border-l border-border">
              <span className="text-sm text-muted-foreground">Welcome, {session.username}</span>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 text-muted-foreground hover:text-destructive transition-colors"
                title="Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  )
}
