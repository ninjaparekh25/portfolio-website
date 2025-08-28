"use client"

import React from "react"

type NameRotatorProps = {
  names?: string[]
  intervalMs?: number
  loop?: boolean
  className?: string
  typingSpeedMs?: number
  deleteSpeedMs?: number
  pauseMs?: number
}

export function NameRotator({
  names = ["Meet Parekh", "0xNinja"],
  intervalMs = 2500,
  loop = true,
  className,
  typingSpeedMs = 60,
  deleteSpeedMs = 40,
  pauseMs = 900,
}: NameRotatorProps) {
  const [index, setIndex] = React.useState(0)
  const [visible, setVisible] = React.useState(true)
  const nextIndexRef = React.useRef(1)
  const hasSwitchedOnceRef = React.useRef(false)
  const [nameIndex, setNameIndex] = React.useState(0)
  const [displayText, setDisplayText] = React.useState("")
  const [phase, setPhase] = React.useState<"typing" | "pausing" | "deleting" | "done">("typing")

  React.useEffect(() => {
    const current = names[nameIndex] ?? ""
    let t: number | undefined

    if (phase === "typing") {
      if (displayText.length < current.length) {
        t = window.setTimeout(() => {
          setDisplayText(current.slice(0, displayText.length + 1))
        }, typingSpeedMs)
      } else {
        // finished typing current name
        t = window.setTimeout(() => setPhase("pausing"), pauseMs)
      }
    } else if (phase === "pausing") {
      // after pause, decide to delete or move on
      if (!loop && nameIndex === names.length - 1) {
        // last name and no loop: stop
        setPhase("done")
      } else {
        // delete before moving to next
        t = window.setTimeout(() => setPhase("deleting"), pauseMs / 2)
      }
    } else if (phase === "deleting") {
      if (displayText.length > 0) {
        t = window.setTimeout(() => {
          setDisplayText(current.slice(0, displayText.length - 1))
        }, deleteSpeedMs)
      } else {
        // move to next name (wrap if needed)
        const next = (nameIndex + 1) % names.length
        setNameIndex(next)
        setPhase("typing")
      }
    } else if (phase === "done") {
      // do nothing; we stay on the last fully typed name
    }

    return () => {
      if (t) window.clearTimeout(t)
    }
  }, [displayText, phase, deleteSpeedMs, nameIndex, names, pauseMs, typingSpeedMs, loop])

  React.useEffect(() => {
    // If we just finished the first name and loop is false, proceed to delete then type second.
    // If we are on the last name and phase hits pausing, we mark done.
    if (!loop && nameIndex === names.length - 1 && phase === "pausing") {
      setPhase("done")
    }
  }, [loop, nameIndex, names.length, phase])

  // Render with a blinking caret
  return (
    <span
      aria-live="polite"
      aria-label="Typing animated name"
      className={["inline-flex items-center", className ?? ""].join(" ")}
    >
      <span className="transition-none">{displayText}</span>
      <span className="ml-1 inline-block h-5 w-px bg-current animate-pulse" aria-hidden="true" />
    </span>
  )
}

export default NameRotator
