import { BookOpen, Clock, GraduationCap, Layers } from "lucide-react"
import { courses, labCount, theoryCount, totalCredits, totalHours, totalTopics } from "@/lib/syllabus-data"

const stats = [
  {
    label: "Total Credits",
    value: totalCredits,
    suffix: "",
    icon: GraduationCap,
    sub: `${theoryCount} theory · ${labCount} lab`,
  },
  {
    label: "Weekly Hours",
    value: totalHours,
    suffix: "h",
    icon: Clock,
    sub: "contact hours / week",
  },
  {
    label: "Courses",
    value: courses.length,
    suffix: "",
    icon: BookOpen,
    sub: "across 4 categories",
  },
  {
    label: "Topics Covered",
    value: totalTopics,
    suffix: "",
    icon: Layers,
    sub: "in this term",
  },
]

export function StatsOverview() {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((stat) => {
        const Icon = stat.icon
        return (
          <div
            key={stat.label}
            className="group relative overflow-hidden rounded-2xl border border-border bg-card p-5 transition-all hover:border-foreground/20 hover:shadow-sm"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                {stat.label}
              </span>
              <Icon className="h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground" />
            </div>
            <div className="mt-4 flex items-baseline gap-1">
              <span className="font-mono text-4xl font-semibold tabular-nums text-foreground">
                {stat.value}
              </span>
              {stat.suffix && (
                <span className="text-xl font-medium text-muted-foreground">{stat.suffix}</span>
              )}
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{stat.sub}</p>
          </div>
        )
      })}
    </div>
  )
}
