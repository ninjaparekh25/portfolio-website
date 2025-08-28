"use client"

type SkillsGroup = {
  title: string
  items: string[]
}

const groups: SkillsGroup[] = [
  {
    title: "Cybersecurity",
    items: ["Bash Scripting", "Networking", "Linux", "Ethical Hacking"],
  },
  {
    title: "Backend",
    items: ["Node.js", "Golang", "Python", "Express.js"],
  },
  {
    title: "Other Programming Languages",
    items: ["Perl", "Ruby", "Rust"],
  },
  // ... You can keep other groups elsewhere (e.g., Web Dev, Game Dev) in your page if already present
]

function Pill({ label }: { label: string }) {
  return <span className="inline-block rounded-md bg-muted px-3 py-1 text-sm text-muted-foreground">{label}</span>
}

export default function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="w-full py-16 md:py-20">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <header className="mb-8 md:mb-10">
          <h2 id="skills-title" className="text-balance text-2xl font-semibold tracking-tight md:text-3xl">
            Skills
          </h2>
          <p className="mt-2 text-sm text-muted-foreground md:text-base">
            Organized into focused categories. Recently added: Cybersecurity, Backend, and Other Languages.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {groups.map((group) => (
            <div key={group.title} className="rounded-lg border border-border bg-card p-5">
              <h3 className="mb-4 text-lg font-medium text-foreground">{group.title}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <Pill key={item} label={item} />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Optional note to keep consistency with existing sections */}
        <p className="mt-6 text-xs text-muted-foreground">
          Want to merge with your existing skills lists? I can consolidate them here to avoid duplication.
        </p>
      </div>
    </section>
  )
}
