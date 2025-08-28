import type { NextRequest } from "next/server"
import { streamText } from "ai"
import { xai } from "@ai-sdk/xai"

// Note: Do NOT use runtime = 'edge' when using the AI SDK per guidelines.

export async function POST(req: NextRequest) {
  const { messages } = await req.json()

  const result = await streamText({
    model: xai("grok-4"),
    system:
      "You are a portfolio AI assistant for a developer who builds websites and games, and is learning cybersecurity and ethical hacking. Be concise, friendly, and helpful. If asked about projects or skills, summarize clearly. Avoid sensitive or illegal guidance; keep ethical and educational.",
    messages,
  })

  return result.toTextStreamResponse()
}
