"use client"

import { useState, useEffect } from "react"
import { AdminGuard } from "@/components/admin-guard"
import { AdminHeader } from "@/components/admin-header"
import { createClient } from "@/lib/supabase/client"
import { BookOpen, Users, MessageSquare, TrendingUp } from "lucide-react"

interface DashboardStats {
  totalCourses: number
  publishedCourses: number
  totalContacts: number
  featuredCourses: number
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalCourses: 0,
    publishedCourses: 0,
    totalContacts: 0,
    featuredCourses: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const supabase = createClient()

      // Fetch course stats
      const { data: courses } = await supabase.from("courses").select("is_published, is_featured")
      const { data: contacts } = await supabase.from("contact_submissions").select("id")

      const totalCourses = courses?.length || 0
      const publishedCourses = courses?.filter((c) => c.is_published).length || 0
      const featuredCourses = courses?.filter((c) => c.is_featured).length || 0
      const totalContacts = contacts?.length || 0

      setStats({
        totalCourses,
        publishedCourses,
        totalContacts,
        featuredCourses,
      })
    } catch (error) {
      console.error("Error fetching stats:", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-background">
        <AdminHeader />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="font-serif font-bold text-3xl text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Overview of your Quality Education platform</p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading dashboard...</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Total Courses</p>
                    <p className="text-2xl font-bold text-foreground">{stats.totalCourses}</p>
                  </div>
                  <div className="bg-primary/10 p-3 rounded-full">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Published</p>
                    <p className="text-2xl font-bold text-foreground">{stats.publishedCourses}</p>
                  </div>
                  <div className="bg-secondary/10 p-3 rounded-full">
                    <TrendingUp className="w-6 h-6 text-secondary" />
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Featured</p>
                    <p className="text-2xl font-bold text-foreground">{stats.featuredCourses}</p>
                  </div>
                  <div className="bg-accent/10 p-3 rounded-full">
                    <Users className="w-6 h-6 text-accent" />
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-muted-foreground text-sm">Contact Messages</p>
                    <p className="text-2xl font-bold text-foreground">{stats.totalContacts}</p>
                  </div>
                  <div className="bg-primary/10 p-3 rounded-full">
                    <MessageSquare className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-serif font-bold text-xl mb-4">Quick Actions</h2>
              <div className="space-y-3">
                <a
                  href="/admin/courses/new"
                  className="block bg-primary text-primary-foreground px-4 py-3 rounded-md hover:bg-primary/90 transition-colors text-center"
                >
                  Add New Course
                </a>
                <a
                  href="/admin/courses"
                  className="block border border-border text-foreground px-4 py-3 rounded-md hover:bg-muted transition-colors text-center"
                >
                  Manage Courses
                </a>
                <a
                  href="/admin/contacts"
                  className="block border border-border text-foreground px-4 py-3 rounded-md hover:bg-muted transition-colors text-center"
                >
                  View Messages
                </a>
              </div>
            </div>

            <div className="bg-card border border-border rounded-lg p-6">
              <h2 className="font-serif font-bold text-xl mb-4">System Status</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Database</span>
                  <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-md text-sm">Connected</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground">AI Integration</span>
                  <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-md text-sm">Active</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Admin Session</span>
                  <span className="bg-secondary/10 text-secondary px-2 py-1 rounded-md text-sm">Valid</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminGuard>
  )
}
