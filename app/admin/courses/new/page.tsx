import { AdminGuard } from "@/components/admin-guard"
import { AdminHeader } from "@/components/admin-header"
import { CourseForm } from "@/components/course-form"

export default function NewCoursePage() {
  return (
    <AdminGuard>
      <div className="min-h-screen bg-background">
        <AdminHeader />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-8">
            <h1 className="font-serif font-bold text-3xl text-foreground mb-2">Add New Course</h1>
            <p className="text-muted-foreground">Create a new course for your platform</p>
          </div>

          <div className="bg-card border border-border rounded-lg p-6">
            <CourseForm />
          </div>
        </div>
      </div>
    </AdminGuard>
  )
}
