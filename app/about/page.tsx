import { Users, Award, BookOpen, Target, Heart, Lightbulb } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="font-serif font-bold text-3xl md:text-4xl text-foreground mb-6">About Quality Education</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're on a mission to make high-quality education accessible to everyone, everywhere. Our platform connects
            learners with expert instructors and cutting-edge content to help you achieve your goals.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-serif font-bold text-2xl text-foreground mb-4">Our Mission</h2>
            <p className="text-muted-foreground mb-6">
              At Quality Education, we believe that learning should be engaging, accessible, and transformative. We're
              committed to providing world-class educational experiences that empower individuals to reach their full
              potential and advance their careers.
            </p>
            <p className="text-muted-foreground">
              Our carefully curated courses are designed by industry experts and delivered through an intuitive platform
              that makes learning enjoyable and effective.
            </p>
          </div>
          <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg p-8">
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Users className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-foreground">50K+</div>
                <div className="text-sm text-muted-foreground">Students</div>
              </div>
              <div className="text-center">
                <div className="bg-secondary text-secondary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-foreground">200+</div>
                <div className="text-sm text-muted-foreground">Courses</div>
              </div>
              <div className="text-center">
                <div className="bg-accent text-accent-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Award className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-foreground">95%</div>
                <div className="text-sm text-muted-foreground">Completion Rate</div>
              </div>
              <div className="text-center">
                <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Target className="w-6 h-6" />
                </div>
                <div className="text-2xl font-bold text-foreground">4.9</div>
                <div className="text-sm text-muted-foreground">Avg Rating</div>
              </div>
            </div>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl text-foreground mb-4">Our Values</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              These core principles guide everything we do and shape the learning experience we provide.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Lightbulb className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-serif font-bold text-xl mb-3">Innovation</h3>
              <p className="text-muted-foreground">
                We continuously evolve our platform and content to incorporate the latest educational technologies and
                methodologies.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="font-serif font-bold text-xl mb-3">Accessibility</h3>
              <p className="text-muted-foreground">
                Quality education should be available to everyone, regardless of background, location, or financial
                situation.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-accent" />
              </div>
              <h3 className="font-serif font-bold text-xl mb-3">Excellence</h3>
              <p className="text-muted-foreground">
                We maintain the highest standards in course content, instructor expertise, and student support to ensure
                exceptional outcomes.
              </p>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="font-serif font-bold text-3xl text-foreground mb-4">Meet Our Team</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our diverse team of educators, technologists, and industry experts work together to create exceptional
              learning experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="bg-primary text-primary-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                JS
              </div>
              <h3 className="font-medium text-foreground mb-2">Dr. Jane Smith</h3>
              <p className="text-sm text-primary mb-3">Chief Education Officer</p>
              <p className="text-muted-foreground text-sm">
                Former Stanford professor with 15+ years in educational technology and curriculum development.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="bg-secondary text-secondary-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                MJ
              </div>
              <h3 className="font-medium text-foreground mb-2">Michael Johnson</h3>
              <p className="text-sm text-secondary mb-3">Head of Technology</p>
              <p className="text-muted-foreground text-sm">
                Tech industry veteran who's built learning platforms used by millions of students worldwide.
              </p>
            </div>

            <div className="bg-card border border-border rounded-lg p-6 text-center">
              <div className="bg-accent text-accent-foreground w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                SL
              </div>
              <h3 className="font-medium text-foreground mb-2">Sarah Lee</h3>
              <p className="text-sm text-accent mb-3">Director of Student Success</p>
              <p className="text-muted-foreground text-sm">
                Passionate about student outcomes with expertise in learning analytics and personalized education.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 border border-primary/20 rounded-lg p-8 text-center">
          <h2 className="font-serif font-bold text-2xl text-foreground mb-4">Ready to Start Your Learning Journey?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Join thousands of learners who have transformed their careers with Quality Education. Explore our courses
            and find the perfect fit for your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/courses"
              className="bg-primary text-primary-foreground px-6 py-3 rounded-md hover:bg-primary/90 transition-colors"
            >
              Browse Courses
            </a>
            <a
              href="/contact"
              className="border border-border text-foreground px-6 py-3 rounded-md hover:bg-muted transition-colors"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
