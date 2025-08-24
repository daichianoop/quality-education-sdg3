"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { createClient } from "@/lib/supabase/client"
import { Plus, Minus, Sparkles } from "lucide-react"

interface CourseFormData {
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
}

interface CourseFormProps {
  initialData?: Partial<CourseFormData>
  courseId?: string
  isEditing?: boolean
}

export function CourseForm({ initialData, courseId, isEditing = false }: CourseFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [aiLoading, setAiLoading] = useState(false)
  const [formData, setFormData] = useState<CourseFormData>({
    title: initialData?.title || "",
    description: initialData?.description || "",
    short_description: initialData?.short_description || "",
    price: initialData?.price || 0,
    duration_hours: initialData?.duration_hours || 0,
    level: initialData?.level || "Beginner",
    category: initialData?.category || "",
    instructor_name: initialData?.instructor_name || "",
    instructor_bio: initialData?.instructor_bio || "",
    youtube_video_id: initialData?.youtube_video_id || "",
    image_url: initialData?.image_url || "",
    features: initialData?.features || ["Free Access"],
    learning_outcomes: initialData?.learning_outcomes || [""],
    requirements: initialData?.requirements || [""],
    is_featured: initialData?.is_featured || false,
    is_published: initialData?.is_published || false,
  })

  const categories = [
    "Early Childhood",
    "Special Education",
    "Social Justice",
    "Technology",
    "Vocational Training",
    "Basic Education",
    "Global Education",
    "Environmental Education",
    "Teacher Development",
    "Leadership",
    "STEM",
    "Green Skills",
    "Digital Skills",
    "Adult Education",
    "Crisis Education",
    "Higher Education",
    "Arts & Culture",
    "Rural Education",
    "Entrepreneurship",
    "Future Skills",
  ]

  const handleInputChange = (field: keyof CourseFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleArrayChange = (
    field: "features" | "learning_outcomes" | "requirements",
    index: number,
    value: string,
  ) => {
    const newArray = [...formData[field]]
    newArray[index] = value
    setFormData((prev) => ({ ...prev, [field]: newArray }))
  }

  const addArrayItem = (field: "features" | "learning_outcomes" | "requirements") => {
    setFormData((prev) => ({ ...prev, [field]: [...prev[field], ""] }))
  }

  const removeArrayItem = (field: "features" | "learning_outcomes" | "requirements", index: number) => {
    const newArray = formData[field].filter((_, i) => i !== index)
    setFormData((prev) => ({ ...prev, [field]: newArray }))
  }

  const generateAIDescription = async () => {
    if (!formData.title || !formData.category) {
      alert("Please enter a course title and category first.")
      return
    }

    setAiLoading(true)
    try {
      const response = await fetch("/api/generate-course-overview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: formData.title,
          category: formData.category,
          level: formData.level,
        }),
      })

      if (!response.ok) throw new Error("Failed to generate description")

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let description = ""

      if (reader) {
        while (true) {
          const { done, value } = await reader.read()
          if (done) break
          description += decoder.decode(value, { stream: true })
        }
      }

      setFormData((prev) => ({ ...prev, description: description.trim() }))
    } catch (error) {
      console.error("Error generating description:", error)
      alert("Failed to generate description. Please try again.")
    } finally {
      setAiLoading(false)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const supabase = createClient()

      // Filter out empty array items
      const cleanedData = {
        ...formData,
        features: formData.features.filter((item) => item.trim() !== ""),
        learning_outcomes: formData.learning_outcomes.filter((item) => item.trim() !== ""),
        requirements: formData.requirements.filter((item) => item.trim() !== ""),
      }

      if (isEditing && courseId) {
        const { error } = await supabase.from("courses").update(cleanedData).eq("id", courseId)
        if (error) throw error
      } else {
        const { error } = await supabase.from("courses").insert([cleanedData])
        if (error) throw error
      }

      router.push("/admin/courses")
    } catch (error) {
      console.error("Error saving course:", error)
      alert("Failed to save course. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Course Title *</label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => handleInputChange("title", e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Category *</label>
          <select
            value={formData.category}
            onChange={(e) => handleInputChange("category", e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            required
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Short Description *</label>
        <input
          type="text"
          value={formData.short_description}
          onChange={(e) => handleInputChange("short_description", e.target.value)}
          className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="Brief description for course cards"
          required
        />
      </div>

      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="block text-sm font-medium text-foreground">Full Description *</label>
          <button
            type="button"
            onClick={generateAIDescription}
            disabled={aiLoading}
            className="bg-secondary text-secondary-foreground px-3 py-1 rounded-md text-sm hover:bg-secondary/90 transition-colors disabled:opacity-50 inline-flex items-center gap-1"
          >
            <Sparkles className="w-4 h-4" />
            {aiLoading ? "Generating..." : "AI Generate"}
          </button>
        </div>
        <textarea
          value={formData.description}
          onChange={(e) => handleInputChange("description", e.target.value)}
          rows={6}
          className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="Detailed course description"
          required
        />
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Price ($) *<span className="text-sm text-muted-foreground block">All courses should be free (0.00)</span>
          </label>
          <input
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={(e) => handleInputChange("price", Number.parseFloat(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Duration (hours) *</label>
          <input
            type="number"
            min="1"
            value={formData.duration_hours}
            onChange={(e) => handleInputChange("duration_hours", Number.parseInt(e.target.value) || 0)}
            className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Level *</label>
          <select
            value={formData.level}
            onChange={(e) => handleInputChange("level", e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            required
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>
        </div>
      </div>

      {/* Features Array */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Course Features</label>
        {formData.features.map((feature, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={feature}
              onChange={(e) => handleArrayChange("features", index, e.target.value)}
              className="flex-1 px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="e.g., Free Access, Certificate of Completion"
            />
            {formData.features.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem("features", index)}
                className="text-destructive hover:text-destructive/80"
              >
                <Minus className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => addArrayItem("features")}
          className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Feature
        </button>
      </div>

      {/* Learning Outcomes Array */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Learning Outcomes</label>
        {formData.learning_outcomes.map((outcome, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={outcome}
              onChange={(e) => handleArrayChange("learning_outcomes", index, e.target.value)}
              className="flex-1 px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="e.g., Understand child development stages"
            />
            {formData.learning_outcomes.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem("learning_outcomes", index)}
                className="text-destructive hover:text-destructive/80"
              >
                <Minus className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => addArrayItem("learning_outcomes")}
          className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Outcome
        </button>
      </div>

      {/* Requirements Array */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Requirements</label>
        {formData.requirements.map((requirement, index) => (
          <div key={index} className="flex gap-2 mb-2">
            <input
              type="text"
              value={requirement}
              onChange={(e) => handleArrayChange("requirements", index, e.target.value)}
              className="flex-1 px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
              placeholder="e.g., Basic education background"
            />
            {formData.requirements.length > 1 && (
              <button
                type="button"
                onClick={() => removeArrayItem("requirements", index)}
                className="text-destructive hover:text-destructive/80"
              >
                <Minus className="w-5 h-5" />
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={() => addArrayItem("requirements")}
          className="text-primary hover:text-primary/80 inline-flex items-center gap-1 text-sm"
        >
          <Plus className="w-4 h-4" />
          Add Requirement
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-foreground mb-2">Instructor Name *</label>
          <input
            type="text"
            value={formData.instructor_name}
            onChange={(e) => handleInputChange("instructor_name", e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">YouTube Video ID</label>
          <input
            type="text"
            value={formData.youtube_video_id}
            onChange={(e) => handleInputChange("youtube_video_id", e.target.value)}
            className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="e.g., dQw4w9WgXcQ"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Instructor Bio</label>
        <textarea
          value={formData.instructor_bio}
          onChange={(e) => handleInputChange("instructor_bio", e.target.value)}
          rows={3}
          className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="Brief instructor biography"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-foreground mb-2">Image URL</label>
        <input
          type="url"
          value={formData.image_url}
          onChange={(e) => handleInputChange("image_url", e.target.value)}
          className="w-full px-4 py-2 border border-border rounded-md bg-background focus:outline-none focus:ring-2 focus:ring-ring"
          placeholder="https://example.com/image.jpg"
        />
      </div>

      <div className="flex gap-6">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.is_featured}
            onChange={(e) => handleInputChange("is_featured", e.target.checked)}
            className="mr-2 text-primary focus:ring-primary"
          />
          <span className="text-sm text-foreground">Featured Course</span>
        </label>

        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.is_published}
            onChange={(e) => handleInputChange("is_published", e.target.checked)}
            className="mr-2 text-primary focus:ring-primary"
          />
          <span className="text-sm text-foreground">Published</span>
        </label>
      </div>

      <div className="flex gap-4">
        <button
          type="submit"
          disabled={loading}
          className="bg-primary text-primary-foreground px-6 py-2 rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
        >
          {loading ? "Saving..." : isEditing ? "Update Course" : "Create Course"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/courses")}
          className="border border-border text-foreground px-6 py-2 rounded-md hover:bg-muted transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
