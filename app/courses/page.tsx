"use client"

import { useState, useEffect } from "react"
import { CourseCard } from "@/components/course-card"
import { CourseFilters } from "@/components/course-filters"
import { createClient } from "@/lib/supabase/client"

interface Course {
  id: string
  title: string
  description: string
  short_description: string
  price: number
  duration_hours: number
  level: string
  category: string
  instructor_name: string
  instructor_bio: string
  youtube_video_id: string
  image_url: string
  features: string[]
  learning_outcomes: string[]
  requirements: string[]
  is_featured: boolean
  is_published: boolean
  created_at: string
  updated_at: string
}

export default function CoursesPage() {
  const [courses, setCourses] = useState<Course[]>([])
  const [filteredCourses, setFilteredCourses] = useState<Course[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchCourses()
  }, [])

  const fetchCourses = async () => {
    try {
      const supabase = createClient()
      const { data, error } = await supabase
        .from("courses")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false })

      if (error) throw error

      setCourses(data || [])
      setFilteredCourses(data || [])

      // Extract unique categories
      const uniqueCategories = [...new Set(data?.map((course) => course.category) || [])]
      setCategories(uniqueCategories)
    } catch (error) {
      console.error("Error fetching courses:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (query: string) => {
    if (!query.trim()) {
      setFilteredCourses(courses)
      return
    }

    const filtered = courses.filter(
      (course) =>
        course.title.toLowerCase().includes(query.toLowerCase()) ||
        course.description.toLowerCase().includes(query.toLowerCase()) ||
        course.instructor_name.toLowerCase().includes(query.toLowerCase()),
    )
    setFilteredCourses(filtered)
  }

  const handleCategoryFilter = (category: string) => {
    if (category === "all") {
      setFilteredCourses(courses)
      return
    }

    const filtered = courses.filter((course) => course.category === category)
    setFilteredCourses(filtered)
  }

  const handleLevelFilter = (level: string) => {
    if (level === "all") {
      setFilteredCourses(courses)
      return
    }

    const filtered = courses.filter((course) => course.level === level)
    setFilteredCourses(filtered)
  }

  const handlePriceFilter = (priceRange: string) => {
    if (priceRange === "all") {
      setFilteredCourses(courses)
      return
    }

    let filtered: Course[] = []
    switch (priceRange) {
      case "free":
        filtered = courses.filter((course) => course.price === 0)
        break
      case "under-100":
        filtered = courses.filter((course) => course.price > 0 && course.price < 100)
        break
      case "100-300":
        filtered = courses.filter((course) => course.price >= 100 && course.price <= 300)
        break
      case "over-300":
        filtered = courses.filter((course) => course.price > 300)
        break
    }
    setFilteredCourses(filtered)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-muted-foreground">Loading courses...</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-4">All Courses</h1>
          <p className="text-xl text-muted-foreground">Discover our comprehensive collection of professional courses</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <CourseFilters
              onSearch={handleSearch}
              onCategoryFilter={handleCategoryFilter}
              onLevelFilter={handleLevelFilter}
              onPriceFilter={handlePriceFilter}
              categories={categories}
            />
          </div>

          {/* Courses Grid */}
          <div className="lg:col-span-3">
            {filteredCourses.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No courses found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
