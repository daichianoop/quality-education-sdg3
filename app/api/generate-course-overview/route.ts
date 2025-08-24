import { streamText } from "ai"
import { xai } from "@ai-sdk/xai"
import type { NextRequest } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { title, category, level } = await request.json()

    if (!title || !category) {
      return new Response("Title and category are required", { status: 400 })
    }

    const prompt = `Create a comprehensive course description for an online course with the following details:

Course Title: ${title}
Category: ${category}
Level: ${level}

Please write a detailed, engaging course description that includes:
1. An overview of what students will learn
2. The practical skills they'll gain
3. How this course will benefit their career
4. What makes this course unique and valuable

The description should be professional, informative, and compelling to potential students. Write it in a way that would appear on a professional education platform. Make it 3-4 paragraphs long.`

    const result = streamText({
      model: xai("grok-4"),
      prompt: prompt,
      system:
        "You are an expert course curriculum designer and educational content writer. Create engaging, professional course descriptions that highlight value and learning outcomes.",
    })

    return result.toTextStreamResponse()
  } catch (error) {
    console.error("Error generating course overview:", error)
    return new Response("Failed to generate course overview", { status: 500 })
  }
}
