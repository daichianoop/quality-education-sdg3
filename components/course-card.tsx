import Link from "next/link"
import { Clock, Users } from "lucide-react"

interface Course {
  id: string
  title: string
  short_description: string
  price: number
  duration_hours: number
  level: string
  category: string
  instructor_name: string
  image_url?: string
  is_featured: boolean
}

interface CourseCardProps {
  course: Course
}

export function CourseCard({ course }: CourseCardProps) {
  return (
    <Link href={`/courses/${course.id}`} className="group">
      <div className="bg-card rounded-lg border border-border overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="aspect-video bg-muted relative overflow-hidden">
          {course.image_url ? (
            <img
              src={course.image_url || "/placeholder.svg"}
              alt={course.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary/10 to-secondary/10 flex items-center justify-center">
              <div className="text-4xl font-serif font-bold text-primary/30">{course.title.charAt(0)}</div>
            </div>
          )}
          {course.is_featured && (
            <div className="absolute top-3 left-3 bg-secondary text-secondary-foreground px-2 py-1 rounded-md text-xs font-medium">
              Featured
            </div>
          )}
          <div className="absolute top-3 right-3 bg-background/90 backdrop-blur-sm text-foreground px-2 py-1 rounded-md text-sm font-medium">
            ${course.price}
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="bg-primary/10 text-primary px-2 py-1 rounded-md text-xs font-medium">
              {course.category}
            </span>
            <span className="bg-muted text-muted-foreground px-2 py-1 rounded-md text-xs">{course.level}</span>
          </div>

          <h3 className="font-serif font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
            {course.title}
          </h3>

          <p className="text-muted-foreground text-sm mb-3 line-clamp-2">{course.short_description}</p>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{course.instructor_name}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{course.duration_hours}h</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  )
}
