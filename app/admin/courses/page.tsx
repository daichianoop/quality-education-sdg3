"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { AdminGuard } from "@/components/admin-guard"
import { AdminHeader } from "@/components/admin-header"
import { createClient } from "@/lib/supabase/client"
import { Edit, Trash2, Plus, Eye, EyeOff } from "lucide-react"

interface Course {
  id: string
  title: string
  short_description: string
  price: number
  duration_hours: number
  level: string
  category: string
  instructor_name: string
  is_featured: boolean
  is_published: boolean
  created_at: string
}

export default function AdminCoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(true)
  const [deleteLoading, setDeleteLoading] = useState<string | null>(null)

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("courses").select("*").order("created_at", { ascending: false })

      if (error) throw error
      setCourses(data || [])
    } catch (error) {
      console.error("Error fetching courses:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (courseId: string) => {
    if (!confirm("Are you sure you want to delete this course? This action cannot be undone.")) {
      return
    }

    setDeleteLoading(courseId)
    try {
      const supabase = createClient()
      const { error } = await supabase.from("courses").delete().eq("id", courseId)

      if (error) throw error

      setCourses(courses.filter((course) => course.id !== courseId))
    } catch (error) {
      console.error("Error deleting course:", error)
      alert("Failed to delete course. Please try again.")
    } finally {
      setDeleteLoading(null)
    }
  }

  const togglePublished = async (courseId: string, currentStatus: boolean) => {
    try {
      const supabase = createClient()
      const { error } = await supabase.from("courses").update({ is_published: !currentStatus }).eq("id", courseId)

      if (error) throw error

      setCourses(
        courses.map((course) => (course.id === courseId ? { ...course, is_published: !currentStatus } : course)),
      )
    } catch (error) {
      console.error("Error updating course:", error)
      alert("Failed to update course status. Please try again.")
    }
  }

  if (loading) {
    return (
      <AdminGuard>
        <div className="min-h-screen bg-background">
          <AdminHeader />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading courses...</p>
            </div>
          </div>
        </div>
      </AdminGuard>
    )
  }

  return (
    <AdminGuard>
      <div className="min-h-screen bg-background">
        <AdminHeader />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="font-serif font-bold text-3xl text-foreground mb-2">Manage Courses</h1>
              <p className="text-muted-foreground">Add, edit, and manage your course catalog</p>
            </div>
            <Link
              href="/admin/courses/new"
              className="bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Course
            </Link>
          </div>

          {courses.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg mb-4">No courses found.</p>
              <Link
                href="/admin/courses/new"
                className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors inline-flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                Create Your First Course
              </Link>
            </div>
          ) : (
            <div className="bg-card border border-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Course
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Price
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {courses.map((course) => (
                      <tr key={course.id} className="hover:bg-muted/50">
                        <td className="px-6 py-4">
                          <div>
                            <div className="font-medium text-foreground">{course.title}</div>
                            <div className="text-sm text-muted-foreground">{course.short_description}</div>
                            <div className="text-xs text-muted-foreground mt-1">
                              {course.instructor_name} • {course.duration_hours}h • {course.level}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-medium">
                            {course.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-foreground font-medium">${course.price}</td>
                        <td className="px-6 py-4">
                          <div className="flex flex-col gap-1">
                            <span
                              className={`inline-flex px-2 py-1 rounded-md text-xs font-medium ${
                                course.is_published
                                  ? "bg-secondary/10 text-secondary"
                                  : "bg-muted text-muted-foreground"
                              }`}
                            >
                              {course.is_published ? "Published" : "Draft"}
                            </span>
                            {course.is_featured && (
                              <span className="bg-accent/10 text-accent px-2 py-1 rounded-md text-xs font-medium">
                                Featured
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => togglePublished(course.id, course.is_published)}
                              className="text-muted-foreground hover:text-primary transition-colors"
                              title={course.is_published ? "Unpublish" : "Publish"}
                            >
                              {course.is_published ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                            <Link
                              href={`/admin/courses/${course.id}/edit`}
                              className="text-muted-foreground hover:text-primary transition-colors"
                              title="Edit"
                            >
                              <Edit className="w-4 h-4" />
                            </Link>
                            <button
                              onClick={() => handleDelete(course.id)}
                              disabled={deleteLoading === course.id}
                              className="text-muted-foreground hover:text-destructive transition-colors disabled:opacity-50"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </AdminGuard>
  )
}
