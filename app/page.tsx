"use client"

import type React from "react"

import dynamic from "next/dynamic"
import Link from "next/link"
import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Mail, PlayCircle } from "lucide-react"
import TypingName from "@/components/typing-name"
const ThreeHero = dynamic(() => import("@/components/three-hero"), { ssr: false })
import { AIAssistant } from "@/components/ai-assistant"

// Color System (4 total):
// - Primary: cyan (accent)
// - Neutrals: near-black bg, gray-300 text-muted, white text
// - Accent: amber for highlights

function Section({
  id,
  title,
  children,
  className,
}: {
  id: string
  title: string
  children: React.ReactNode
  className?: string
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  return (
    <section id={id} ref={ref} className={cn("relative mx-auto w-full max-w-5xl px-6 py-20", className)}>
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="mb-6 text-pretty text-2xl font-semibold tracking-tight text-white md:text-3xl"
      >
        {title}
      </motion.h2>
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        {children}
      </motion.div>
    </section>
  )
}

export default function Page() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0B0F14] text-white">
      {/* Hero with Three.js Background */}
      <section className="relative flex min-h-[80svh] items-center justify-center">
        <div className="pointer-events-none absolute inset-0">
          <ThreeHero />
          {/* subtle vignette for readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F14]/30 via-[#0B0F14]/40 to-[#0B0F14]"></div>
        </div>
        <div className="relative z-10 mx-auto w-full max-w-5xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-3xl"
          >
            <p className="mb-3 text-sm uppercase tracking-[0.2em] text-cyan-300/80">Portfolio</p>
            <TypingName
              names={["Meet Parekh", "0xNinja"]}
              animate={true}
              loop={false}
              className="text-pretty text-4xl font-semibold tracking-tight md:text-6xl"
            />
            <p className="mt-3 text-lg text-white/80 md:text-xl">
              Building on the web and in games — exploring cybersecurity with curiosity.
            </p>
            <p className="mt-4 max-w-2xl text-pretty text-white/70">
              I’m a website developer and game developer currently learning cybersecurity and ethical hacking. I love
              crafting interactive experiences, performant code, and secure systems.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#projects">
                <Button className="bg-cyan-500 text-black hover:bg-cyan-400">
                  <PlayCircle className="mr-2 size-4" />
                  View Projects
                </Button>
              </a>
              <a href="#contact">
                <Button variant="outline" className="border-white/10 bg-white/5 text-white hover:bg-white/10">
                  <Mail className="mr-2 size-4" />
                  Contact Me
                </Button>
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <Section id="about" title="About">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="mb-2 text-lg font-medium">Who I Am</h3>
            <p className="text-white/70">
              I’m a multi-disciplinary developer focused on web and game development. I’m also diving deep into
              cybersecurity and ethical hacking to create resilient, secure experiences from the ground up.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/5 p-6">
            <h3 className="mb-2 text-lg font-medium">What I Value</h3>
            <ul className="list-disc space-y-1 pl-5 text-white/70">
              <li>Performance and accessibility as first-class features</li>
              <li>Security-aware engineering and threat modeling</li>
              <li>Polished interactions that feel alive</li>
            </ul>
          </div>
        </div>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="mb-3 text-sm font-semibold text-white/90">Web Development</h3>
            <div className="flex flex-wrap gap-2">
              {[
                "React",
                "Next.js",
                "TypeScript",
                "Node.js",
                "Tailwind CSS",
                "Framer Motion",
                "Three.js",
                "React Three Fiber",
                "WebGL",
                "Git",
              ].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="mb-3 text-sm font-semibold text-white/90">Game Development</h3>
            <div className="flex flex-wrap gap-2">
              {["C#", "Unity (Basics)", "Unreal (Basics)"].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="mb-3 text-sm font-semibold text-white/90">Cybersecurity & Learning</h3>
            <div className="flex flex-wrap gap-2">
              {["Bash Scripting", "Networking", "Linux", "Cybersecurity (Learning)", "Ethical Hacking (Learning)"].map(
                (s) => (
                  <span
                    key={s}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80"
                  >
                    {s}
                  </span>
                ),
              )}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="mb-3 text-sm font-semibold text-white/90">Backend</h3>
            <div className="flex flex-wrap gap-2">
              {["Node.js", "Golang", "Python", "Express.js"].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="mb-3 text-sm font-semibold text-white/90">Other Programming Languages</h3>
            <div className="flex flex-wrap gap-2">
              {["Perl", "Ruby", "Rust"].map((s) => (
                <span
                  key={s}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80"
                >
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section id="projects" title="Projects">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Gracer — Website Design",
              desc: "Elegant, responsive website design with modern UI and smooth motion.",
              href: "https://v0-gracer-website-design.vercel.app/",
            },
            {
              title: "Streamify",
              desc: "Streaming app interface; authentication and flows (login page).",
              href: "https://streamify-rl5b.onrender.com/login",
            },
          ].map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-5"
            >
              <h3 className="text-lg font-medium">{p.title}</h3>
              <p className="mt-2 text-white/70">{p.desc}</p>
              <div className="mt-4">
                <Link
                  href={p.href}
                  target="_blank"
                  className="inline-flex items-center text-cyan-300 hover:text-cyan-200"
                >
                  Visit →
                </Link>
              </div>
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/10 to-amber-400/10" />
                <div className="absolute -inset-24 animate-pulse rounded-full bg-cyan-400/5 blur-3xl" />
              </div>
            </motion.article>
          ))}
        </div>
        <div className="mt-6">
          <Link href="https://github.com/ninjaparekh25" target="_blank" className="text-cyan-300 hover:text-cyan-200">
            See more on GitHub →
          </Link>
        </div>
      </Section>

      <Section id="contact" title="Contact">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <p className="text-white/70">Want to collaborate or have an opportunity in mind? Let’s talk.</p>
          <div className="flex items-center gap-3">
            <Link
              href="mailto:meetgparekh123@gmail.com"
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            >
              Email Me
            </Link>
            <Link
              href="tel:+919607340152"
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            >
              +91 96073 40152
            </Link>
            <Link
              href="https://www.linkedin.com/in/mgp25/"
              target="_blank"
              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm hover:bg-white/10"
            >
              Connect on LinkedIn
            </Link>
          </div>
        </div>
      </Section>

      <footer className="border-t border-white/10 py-10">
        <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 text-sm text-white/50">
          <span>© {new Date().getFullYear()} ninjaparekh</span>
          <div className="flex items-center gap-4">
            <Link href="https://github.com/ninjaparekh25" target="_blank" className="hover:text-white">
              GitHub
            </Link>
            <Link href="https://www.linkedin.com/in/mgp25/" target="_blank" className="hover:text-white">
              LinkedIn
            </Link>
          </div>
        </div>
      </footer>

      {/* Floating AI Assistant */}
      <AIAssistant />
    </main>
  )
}
