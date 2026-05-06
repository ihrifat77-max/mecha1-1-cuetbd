import { Cog } from "lucide-react"
import { CategoryChart } from "@/components/syllabus/category-chart"
import { CourseExplorer } from "@/components/syllabus/course-explorer"
import { CreditsChart } from "@/components/syllabus/credits-chart"
import { StatsOverview } from "@/components/syllabus/stats-overview"
import { WorkloadRadar } from "@/components/syllabus/workload-radar"

export default function Page() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
        <header className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
              <Cog className="h-3.5 w-3.5" />
              Mechanical Engineering · CUET
            </div>
            <h1 className="text-balance text-4xl font-semibold tracking-tight text-foreground md:text-5xl">
              Level 1 — Term I Syllabus
            </h1>
            <p className="mt-3 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              An interactive breakdown of your first-term curriculum. Explore credit weight,
              theory-vs-lab balance, and the full topic outline for every course.
            </p>
          </div>
          <div className="hidden shrink-0 items-center gap-2 text-xs text-muted-foreground md:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-foreground" aria-hidden />
            Live data from ME-Curriculum-1.pdf
          </div>
        </header>

        <section aria-label="Key statistics" className="mb-8">
          <StatsOverview />
        </section>

        <section aria-label="Charts" className="mb-8 grid gap-6 lg:grid-cols-2">
          <CreditsChart />
          <CategoryChart />
        </section>

        <section aria-label="Workload" className="mb-8">
          <WorkloadRadar />
        </section>

        <section aria-label="Course explorer" className="mb-12">
          <CourseExplorer />
        </section>

        <footer className="mt-12 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>
            Source: ME-Curriculum-1.pdf · Total {25} contact hours per week across 9 courses (5
            theory + 4 lab).
          </p>
        </footer>
      </div>
    </main>
  )
}
