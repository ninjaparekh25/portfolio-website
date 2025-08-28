"use client"

import type React from "react"

import { useState, useRef } from "react"
import { MessageCircle, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

type ChatMessage = {
  id: string
  role: "user" | "assistant"
  content: string
}

export function AIAssistant() {
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const abortRef = useRef<AbortController | null>(null)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const text = input.trim()
    if (!text || isLoading) return

    // push user message + placeholder assistant message
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", content: text }
    const assistantMsg: ChatMessage = { id: `a-${Date.now()}`, role: "assistant", content: "" }
    setMessages((prev) => [...prev, userMsg, assistantMsg])
    setInput("")
    setIsLoading(true)

    try {
      abortRef.current?.abort()
      const controller = new AbortController()
      abortRef.current = controller

      // Send full conversation (role/content only) including the new user message
      const payload = {
        messages: [...messages, userMsg].map((m) => ({ role: m.role, content: m.content })),
      }

      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      })

      if (!res.ok || !res.body) {
        throw new Error("Failed to stream response")
      }

      const reader = res.body.getReader()
      const decoder = new TextDecoder()

      while (true) {
        const { done, value } = await reader.read()
        if (done) break
        const chunk = decoder.decode(value, { stream: true })

        // append chunk to the last assistant message
        setMessages((prev) => {
          const next = [...prev]
          const lastIndex = next.length - 1
          if (lastIndex >= 0 && next[lastIndex].role === "assistant") {
            next[lastIndex] = { ...next[lastIndex], content: (next[lastIndex].content || "") + chunk }
          }
          return next
        })
      }
    } catch (err) {
      // show a simple error bubble
      setMessages((prev) => [
        ...prev,
        { id: `e-${Date.now()}`, role: "assistant", content: "Sorry, I ran into an error. Please try again." },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <div className="fixed bottom-5 right-5 z-50">
        {!open && (
          <Button
            onClick={() => setOpen(true)}
            className="rounded-full bg-cyan-500 text-black hover:bg-cyan-400"
            aria-label="Open AI Assistant"
          >
            <MessageCircle className="mr-2 size-4" />
            Ask AI
          </Button>
        )}
      </div>

      <div
        className={cn(
          "fixed bottom-5 right-5 z-50 w-[92vw] max-w-md overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F14]/95 shadow-2xl backdrop-blur transition-all",
          open ? "opacity-100 translate-y-0" : "pointer-events-none translate-y-4 opacity-0",
        )}
        role="dialog"
        aria-modal="true"
        aria-label="AI Assistant"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="size-2 rounded-full bg-cyan-400" />
            <span className="text-sm text-white/80">AI Assistant</span>
          </div>
          <button
            className="rounded-md p-1 text-white/70 hover:bg-white/5 hover:text-white"
            onClick={() => setOpen(false)}
            aria-label="Close AI Assistant"
          >
            <X className="size-4" />
          </button>
        </div>

        <div className="flex max-h-[50vh] flex-col gap-3 overflow-y-auto px-4 py-3">
          {messages.map((m) => (
            <div key={m.id} className={cn("flex", m.role === "user" ? "justify-end" : "justify-start")}>
              <div
                className={cn(
                  "max-w-[80%] rounded-lg px-3 py-2 text-sm",
                  m.role === "user" ? "bg-cyan-500 text-black" : "border border-white/10 bg-white/5 text-white/90",
                )}
              >
                {m.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="text-xs text-white/50" aria-live="polite">
              Thinking…
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2 border-t border-white/10 p-3">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about my work, skills, or projects…"
            className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm outline-none placeholder:text-white/40"
            aria-label="Message"
          />
          <Button
            type="submit"
            className="bg-cyan-500 text-black hover:bg-cyan-400"
            disabled={isLoading || !input.trim()}
          >
            Send
          </Button>
        </form>
      </div>
    </>
  )
}
