"use client"

import React from "react"

type TypingNameProps = {
  names?: string[]
  typingSpeedMs?: number // per-character typing speed
  deleteSpeedMs?: number // per-character delete speed
  pauseMs?: number // wait after fully typing before deleting
  loop?: boolean
  className?: string
  animate?: boolean
}

export default function TypingName({
  names = ["Meet Parekh", "0xNinja"],
  typingSpeedMs = 75,
  deleteSpeedMs = 40,
  pauseMs = 900,
  loop = true,
  className = "",
  animate = false,
}: TypingNameProps) {
  const [index, setIndex] = React.useState(0)
  const [display, setDisplay] = React.useState(() => (animate ? "" : (names[0] ?? "")))
  const [phase, setPhase] = React.useState<"typing" | "pausing" | "deleting">("typing")
  const [cursorVisible, setCursorVisible] = React.useState(true)

  const current = names[index] ?? ""

  // Blink the caret
  React.useEffect(() => {
    if (!animate) return
    const id = setInterval(() => setCursorVisible((v) => !v), 500)
    return () => clearInterval(id)
  }, [animate])

  // Typing / deleting state machine
  React.useEffect(() => {
    if (!animate) return

    if (phase === "typing") {
      if (display.length < current.length) {
        const id = setTimeout(() => setDisplay(current.slice(0, display.length + 1)), typingSpeedMs)
        return () => clearTimeout(id)
      }
      // Finished typing current word
      const id = setTimeout(() => setPhase("deleting"), pauseMs)
      return () => clearTimeout(id)
    }

    if (phase === "deleting") {
      if (display.length > 0) {
        const id = setTimeout(() => setDisplay(display.slice(0, -1)), deleteSpeedMs)
        return () => clearTimeout(id)
      }
      // Finished deleting, move to next or stop if not looping
      const nextIndex = (index + 1) % names.length
      if (!loop && nextIndex === 0) {
        setDisplay(names[names.length - 1] || "")
        setPhase("pausing")
        return
      }
      setIndex(nextIndex)
      setPhase("typing")
    }
  }, [animate, phase, display, typingSpeedMs, deleteSpeedMs, pauseMs, current, index, names, loop])

  return (
    <span className={className} aria-live={animate ? "polite" : "off"} aria-label={animate ? "Animated name" : "Name"}>
      {display}
      {animate && (
        <span
          aria-hidden="true"
          className="inline-block w-[1ch]"
          style={{
            borderRight: cursorVisible ? "2px solid currentColor" : "2px solid transparent",
            marginLeft: "1px",
            transform: "translateY(1px)",
          }}
        />
      )}
    </span>
  )
}
