"use client"

import { useMemo } from "react"
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"
import { courses } from "@/lib/syllabus-data"

export function CategoryChart() {
  const data = useMemo(() => {
    const map = new Map<string, { category: string; theory: number; lab: number }>()
    for (const c of courses) {
      const entry = map.get(c.category) ?? { category: c.category, theory: 0, lab: 0 }
      if (c.type === "theory") entry.theory += c.credits
      else entry.lab += c.credits
      map.set(c.category, entry)
    }
    return Array.from(map.values()).sort((a, b) => b.theory + b.lab - (a.theory + a.lab))
  }, [])

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="text-base font-semibold text-foreground">Theory vs Lab by Category</h3>
        <div className="flex items-center gap-3 text-xs">
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-foreground" aria-hidden />
            <span className="text-muted-foreground">Theory</span>
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: "var(--color-chart-4)" }}
              aria-hidden
            />
            <span className="text-muted-foreground">Lab</span>
          </span>
        </div>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">
        Credit weight per subject area, split by delivery mode.
      </p>

      <div className="h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--color-border)" strokeDasharray="3 3" />
            <XAxis
              dataKey="category"
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tick={{ fill: "var(--color-muted-foreground)", fontSize: 12 }}
            />
            <Tooltip
              cursor={{ fill: "var(--color-muted)", opacity: 0.5 }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null
                return (
                  <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-md">
                    <div className="mb-1 font-medium text-foreground">{label}</div>
                    {payload.map((p) => (
                      <div
                        key={p.dataKey as string}
                        className="flex items-center justify-between gap-4 text-muted-foreground"
                      >
                        <span className="capitalize">{p.dataKey as string}</span>
                        <span className="font-mono text-foreground">{p.value} cr</span>
                      </div>
                    ))}
                  </div>
                )
              }}
            />
            <Bar dataKey="theory" stackId="a" fill="var(--color-foreground)" radius={[0, 0, 0, 0]} />
            <Bar dataKey="lab" stackId="a" fill="var(--color-chart-4)" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
