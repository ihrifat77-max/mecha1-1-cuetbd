"use client"

import { useMemo, useState } from "react"
import { ChevronRight, FlaskConical, GraduationCap, Search } from "lucide-react"
import { courses, type Course } from "@/lib/syllabus-data"

type Filter = "all" | "theory" | "lab"

export function CourseExplorer() {
  const [filter, setFilter] = useState<Filter>("all")
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState<Course>(courses[0])

  const filtered = useMemo(() => {
    return courses.filter((c) => {
      if (filter !== "all" && c.type !== filter) return false
      if (!query.trim()) return true
      const q = query.toLowerCase()
      return (
        c.title.toLowerCase().includes(q) ||
        c.code.toLowerCase().includes(q) ||
        c.topics.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [filter, query])

  return (
    <div className="rounded-2xl border border-border bg-card">
      <div className="flex flex-col gap-3 border-b border-border p-5 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-base font-semibold text-foreground">Course Explorer</h3>
          <p className="text-sm text-muted-foreground">
            Click any course to see its full topic list.
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topics..."
              className="h-9 w-full rounded-md border border-border bg-background pl-8 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-foreground/40 sm:w-52"
            />
          </div>
          <div className="inline-flex rounded-md border border-border bg-background p-0.5 text-xs">
            {(["all", "theory", "lab"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-sm px-3 py-1.5 font-medium capitalize transition-colors ${
                  filter === f
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <div className="max-h-[520px] overflow-y-auto border-b border-border md:border-b-0 md:border-r">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-sm text-muted-foreground">
              No courses match your search.
            </div>
          ) : (
            <ul className="divide-y divide-border">
              {filtered.map((c) => {
                const isActive = selected.code === c.code
                const Icon = c.type === "theory" ? GraduationCap : FlaskConical
                return (
                  <li key={c.code}>
                    <button
                      onClick={() => setSelected(c)}
                      className={`flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors ${
                        isActive ? "bg-muted" : "hover:bg-muted/60"
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-border ${
                            isActive ? "bg-foreground text-background" : "bg-background text-foreground"
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-xs font-medium text-muted-foreground">
                              {c.code}
                            </span>
                            <span className="rounded-sm bg-muted px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                              {c.category}
                            </span>
                          </div>
                          <div className="truncate text-sm font-medium text-foreground">
                            {c.title}
                          </div>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2 text-xs">
                        <span className="font-mono tabular-nums text-foreground">
                          {c.credits} cr
                        </span>
                        <ChevronRight
                          className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${
                            isActive ? "translate-x-0.5 text-foreground" : ""
                          }`}
                        />
                      </div>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
        </div>

        <div className="p-6">
          <CourseDetail course={selected} highlight={query} />
        </div>
      </div>
    </div>
  )
}

function CourseDetail({ course, highlight }: { course: Course; highlight: string }) {
  const Icon = course.type === "theory" ? GraduationCap : FlaskConical
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <div className="mb-1 flex items-center gap-2">
            <Icon className="h-4 w-4 text-muted-foreground" />
            <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
              {course.code} · {course.type}
            </span>
          </div>
          <h4 className="text-balance text-2xl font-semibold leading-tight text-foreground">
            {course.title}
          </h4>
          <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
            {course.description}
          </p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <Metric label="Credits" value={course.credits} />
        <Metric label="Hours/wk" value={course.hours} />
        <Metric label="Topics" value={course.topics.length} />
      </div>

      <div className="mt-6">
        <h5 className="mb-3 text-xs font-medium uppercase tracking-wider text-muted-foreground">
          Topic Outline
        </h5>
        <ol className="grid gap-2 sm:grid-cols-2">
          {course.topics.map((t, i) => {
            const match =
              highlight.trim() && t.toLowerCase().includes(highlight.toLowerCase())
            return (
              <li
                key={t}
                className={`flex items-start gap-2.5 rounded-md border px-3 py-2 text-sm transition-colors ${
                  match
                    ? "border-foreground/40 bg-muted text-foreground"
                    : "border-border bg-background text-foreground"
                }`}
              >
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted font-mono text-[10px] font-medium text-muted-foreground">
                  {i + 1}
                </span>
                <span className="leading-snug">{t}</span>
              </li>
            )
          })}
        </ol>
      </div>
    </div>
  )
}

function Metric({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-lg border border-border bg-background px-3 py-2">
      <div className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
        {label}
      </div>
      <div className="font-mono text-lg font-semibold tabular-nums text-foreground">{value}</div>
    </div>
  )
}
