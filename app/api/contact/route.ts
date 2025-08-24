import { createClient } from "@/lib/supabase/client"
import type { NextRequest } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { name, email, subject, message } = await request.json()

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return new Response("All fields are required", { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return new Response("Invalid email format", { status: 400 })
    }

    // Create Supabase client
    const supabase = createClient()

    // Insert contact submission
    const { error } = await supabase.from("contact_submissions").insert([
      {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        subject: subject.trim(),
        message: message.trim(),
      },
    ])

    if (error) {
      console.error("Database error:", error)
      return new Response("Failed to submit contact form", { status: 500 })
    }

    return new Response(JSON.stringify({ success: true, message: "Contact form submitted successfully" }), {
      status: 200,
      headers: { "Content-Type": "application/json" },
    })
  } catch (error) {
    console.error("Error in contact API:", error)
    return new Response("Internal server error", { status: 500 })
  }
}
