"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Clock, Users, Award, CheckCircle, Play, Star } from "lucide-react"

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

interface CourseModule {
  id: string
  title: string
  description: string
  order_index: number
  duration_minutes: number
}

export default function CourseDetailPage() {
  const params = useParams()
  const courseId = params.id as string
  const [course, setCourse] = useState<Course | null>(null)
  const [modules, setModules] = useState<CourseModule[]>([])
  const [loading, setLoading] = useState(true)
  const [aiOverview, setAiOverview] = useState("")
  const [aiLoading, setAiLoading] = useState(false)

  useEffect(() => {
    fetchCourse()
  }, [courseId])

  const fetchCourse = async () => {
    try {
      const supabase = createClient()

      // Fetch course details
      const { data: courseData, error: courseError } = await supabase
        .from("courses")
        .select("*")
        .eq("id", courseId)
        .eq("is_published", true)
        .single()

      if (courseError) throw courseError

      // Fetch course modules
      const { data: modulesData, error: modulesError } = await supabase
        .from("course_modules")
        .select("*")
        .eq("course_id", courseId)
        .order("order_index")

      if (modulesError) throw modulesError

      setCourse(courseData)
      setModules(modulesData || [])

      // Generate AI overview
      if (courseData) {
        generateAIOverview(courseData)
      }
    } catch (error) {
      console.error("Error fetching course:", error)
    } finally {
      setLoading(false)
    }
  }

  const generateAIOverview = async (courseData: Course) => {
    setAiLoading(true)
    try {
      const response = await fetch("/api/generate-course-overview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: courseData.title,
          category: courseData.category,
          level: courseData.level,
        }),
      })

      if (!response.ok) throw new Error("Failed to generate overview")

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let overview = ""

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          overview += decoder.decode(value, { stream: true })
        }
      }

      setAiOverview(overview.trim())
    } catch (error) {
      console.error("Error generating AI overview:", error)
    } finally {
      setAiLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading course...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!course) {
    return (
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <h1 className="font-serif font-bold text-2xl text-foreground mb-4">Course Not Found</h1>
            <p className="text-muted-foreground">The course you're looking for doesn't exist or is not published.</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2">
            {/* Course Header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-md text-sm font-medium">
                  {course.category}
                </span>
                <span className="bg-muted text-muted-foreground px-3 py-1 rounded-md text-sm">{course.level}</span>
                {course.is_featured && (
                  <span className="bg-secondary/10 text-secondary px-3 py-1 rounded-md text-sm font-medium">
                    Featured
                  </span>
                )}
              </div>

              <h1 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-4">{course.title}</h1>
              <p className="text-xl text-muted-foreground mb-6">{course.short_description}</p>

              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{course.instructor_name}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{course.duration_hours} hours</span>
                </div>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-current text-yellow-500" />
                  <span>4.8 (1,234 reviews)</span>
                </div>
              </div>
            </div>

            {/* YouTube Video */}
            {course.youtube_video_id && (
              <div className="mb-8">
                <div className="aspect-video bg-muted rounded-lg overflow-hidden">
                  <iframe
                    src={`https://www.youtube.com/embed/${course.youtube_video_id}`}
                    title={course.title}
                    className="w-full h-full"
                    allowFullScreen
                  />
                </div>
              </div>
            )}

            {/* Course Description */}
            <div className="mb-8">
              <h2 className="font-serif font-bold text-2xl text-foreground mb-4">Course Description</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{course.description}</p>
              </div>
            </div>

            {/* AI-Generated Overview */}
            {(aiOverview || aiLoading) && (
              <div className="mb-8">
                <h2 className="font-serif font-bold text-2xl text-foreground mb-4">AI Course Overview</h2>
                <div className="bg-gradient-to-r from-primary/5 to-secondary/5 border border-primary/20 rounded-lg p-6">
                  {aiLoading ? (
                    <div className="flex items-center gap-3">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
                      <span className="text-muted-foreground">Generating detailed overview...</span>
                    </div>
                  ) : (
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-wrap">{aiOverview}</p>
                  )}
                </div>
              </div>
            )}

            {/* Learning Outcomes */}
            {course.learning_outcomes && course.learning_outcomes.length > 0 && (
              <div className="mb-8">
                <h2 className="font-serif font-bold text-2xl text-foreground mb-4">What You'll Learn</h2>
                <div className="grid md:grid-cols-2 gap-3">
                  {course.learning_outcomes.map((outcome, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                      <span className="text-muted-foreground">{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Course Curriculum */}
            {modules.length > 0 && (
              <div className="mb-8">
                <h2 className="font-serif font-bold text-2xl text-foreground mb-4">Course Curriculum</h2>
                <div className="space-y-3">
                  {modules.map((module, index) => (
                    <div key={module.id} className="bg-card border border-border rounded-lg p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="bg-primary/10 text-primary w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium">
                            {index + 1}
                          </div>
                          <div>
                            <h3 className="font-medium text-foreground">{module.title}</h3>
                            {module.description && (
                              <p className="text-sm text-muted-foreground mt-1">{module.description}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Play className="w-4 h-4" />
                          <span>{module.duration_minutes} min</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Requirements */}
            {course.requirements && course.requirements.length > 0 && (
              <div className="mb-8">
                <h2 className="font-serif font-bold text-2xl text-foreground mb-4">Requirements</h2>
                <ul className="space-y-2">
                  {course.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0 mt-2"></div>
                      <span className="text-muted-foreground">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Instructor */}
            <div className="mb-8">
              <h2 className="font-serif font-bold text-2xl text-foreground mb-4">Instructor</h2>
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold">
                    {course.instructor_name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-medium text-foreground text-lg mb-2">{course.instructor_name}</h3>
                    {course.instructor_bio && (
                      <p className="text-muted-foreground leading-relaxed">{course.instructor_bio}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <div className="bg-card border border-border rounded-lg p-6">
                <div className="text-center mb-6">
                  <div className="text-3xl font-bold text-foreground mb-2">${course.price}</div>
                  <p className="text-muted-foreground">One-time payment</p>
                </div>

                <button className="w-full bg-primary text-primary-foreground py-3 rounded-md font-medium hover:bg-primary/90 transition-colors mb-4">
                  Enroll Now
                </button>

                <button className="w-full border border-border text-foreground py-3 rounded-md font-medium hover:bg-muted transition-colors mb-6">
                  Add to Wishlist
                </button>

                <div className="space-y-4">
                  <h3 className="font-medium text-foreground">This course includes:</h3>
                  {course.features && course.features.length > 0 ? (
                    <ul className="space-y-2">
                      {course.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-3">
                          <Award className="w-4 h-4 text-primary flex-shrink-0" />
                          <span className="text-sm text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="space-y-2">
                      <li className="flex items-center gap-3">
                        <Award className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Lifetime access</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Award className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Certificate of completion</span>
                      </li>
                      <li className="flex items-center gap-3">
                        <Award className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Expert support</span>
                      </li>
                    </ul>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
