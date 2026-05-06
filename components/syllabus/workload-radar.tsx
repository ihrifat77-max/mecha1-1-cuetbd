"use client"

import { useMemo } from "react"
import {
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts"
import { courses } from "@/lib/syllabus-data"

export function WorkloadRadar() {
  const data = useMemo(
    () =>
      courses.map((c) => ({
        course: c.code,
        topics: c.topics.length,
        credits: c.credits,
      })),
    [],
  )

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="text-base font-semibold text-foreground">Course Workload Profile</h3>
        <span className="text-xs text-muted-foreground">Topics × Credits</span>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">
        Compare topic depth and credit weight across all 9 courses.
      </p>

      <div className="h-[320px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <RadarChart data={data} outerRadius="75%">
            <PolarGrid stroke="var(--color-border)" />
            <PolarAngleAxis
              dataKey="course"
              tick={{ fill: "var(--color-muted-foreground)", fontSize: 11 }}
            />
            <PolarRadiusAxis
              tick={{ fill: "var(--color-muted-foreground)", fontSize: 10 }}
              axisLine={false}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (!active || !payload?.length) return null
                const p = payload[0].payload as (typeof data)[number]
                return (
                  <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-md">
                    <div className="font-medium text-foreground">{p.course}</div>
                    <div className="mt-1 flex flex-col gap-0.5 text-muted-foreground">
                      <span>
                        Topics: <span className="font-mono text-foreground">{p.topics}</span>
                      </span>
                      <span>
                        Credits: <span className="font-mono text-foreground">{p.credits}</span>
                      </span>
                    </div>
                  </div>
                )
              }}
            />
            <Radar
              name="Topics"
              dataKey="topics"
              stroke="var(--color-foreground)"
              fill="var(--color-foreground)"
              fillOpacity={0.15}
            />
            <Radar
              name="Credits"
              dataKey="credits"
              stroke="var(--color-chart-4)"
              fill="var(--color-chart-4)"
              fillOpacity={0.25}
            />
          </RadarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
