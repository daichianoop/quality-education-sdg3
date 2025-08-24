"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { AdminGuard } from "@/components/admin-guard"
import { AdminHeader } from "@/components/admin-header"
import { CourseForm } from "@/components/course-form"
import { createClient } from "@/lib/supabase/client"

export default function EditCoursePage() {
  const params = useParams()
  const courseId = params.id as string
  const [courseData, setCourseData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourse()
  }, [courseId])

  const fetchCourse = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase.from("courses").select("*").eq("id", courseId).single()

      if (error) throw error
      setCourseData(data)
    } catch (error) {
      console.error("Error fetching course:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <AdminGuard>
        <div className="min-h-screen bg-background">
          <AdminHeader />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-muted-foreground">Loading course...</p>
            </div>
          </div>
        </div>
      </AdminGuard>
    )
  }

  if (!courseData) {
    return (
      <AdminGuard>
        <div className="min-h-screen bg-background">
          <AdminHeader />
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">Course not found.</p>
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

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="font-serif font-bold text-3xl text-foreground mb-2">Edit Course</h1>
            <p className="text-muted-foreground">Update course information</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <CourseForm initialData={courseData} courseId={courseId} isEditing={true} />
          </div>
        </div>
      </div>
    </AdminGuard>
  )
}
