"use client"

import { useMemo, useState } from "react"
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import { courses } from "@/lib/syllabus-data"

const COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
  "oklch(0.55 0.15 250)",
  "oklch(0.65 0.18 30)",
  "oklch(0.6 0.12 160)",
  "oklch(0.5 0.16 290)",
]

export function CreditsChart() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const data = useMemo(
    () =>
      courses.map((c, i) => ({
        name: c.code,
        title: c.title,
        value: c.credits,
        type: c.type,
        fill: COLORS[i % COLORS.length],
      })),
    [],
  )

  const total = data.reduce((s, d) => s + d.value, 0)
  const active = activeIndex !== null ? data[activeIndex] : null

  return (
    <div className="rounded-2xl border border-border bg-card p-6">
      <div className="mb-2 flex items-baseline justify-between">
        <h3 className="text-base font-semibold text-foreground">Credit Distribution</h3>
        <span className="text-xs text-muted-foreground">Hover or tap a slice</span>
      </div>
      <p className="mb-4 text-sm text-muted-foreground">
        How {total} credits are split across the term&apos;s 9 courses.
      </p>

      <div className="relative h-[280px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={75}
              outerRadius={115}
              paddingAngle={2}
              stroke="var(--color-card)"
              strokeWidth={2}
              onMouseEnter={(_, i) => setActiveIndex(i)}
              onMouseLeave={() => setActiveIndex(null)}
            >
              {data.map((d, i) => (
                <Cell
                  key={d.name}
                  fill={d.fill}
                  opacity={activeIndex === null || activeIndex === i ? 1 : 0.35}
                  className="transition-opacity"
                />
              ))}
            </Pie>
            <Tooltip
              cursor={false}
              content={({ active: a, payload }) => {
                if (!a || !payload?.length) return null
                const p = payload[0].payload as (typeof data)[number]
                return (
                  <div className="rounded-lg border border-border bg-popover px-3 py-2 text-xs shadow-md">
                    <div className="font-medium text-foreground">{p.name}</div>
                    <div className="text-muted-foreground">{p.title}</div>
                    <div className="mt-1 font-mono text-foreground">
                      {p.value} credits · {((p.value / total) * 100).toFixed(1)}%
                    </div>
                  </div>
                )
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          {active ? (
            <>
              <span className="font-mono text-3xl font-semibold tabular-nums text-foreground">
                {active.value}
              </span>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                {active.name}
              </span>
            </>
          ) : (
            <>
              <span className="font-mono text-3xl font-semibold tabular-nums text-foreground">
                {total}
              </span>
              <span className="text-xs uppercase tracking-wider text-muted-foreground">
                total credits
              </span>
            </>
          )}
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        {data.map((d, i) => (
          <button
            key={d.name}
            onMouseEnter={() => setActiveIndex(i)}
            onMouseLeave={() => setActiveIndex(null)}
            className="flex items-center gap-2 rounded-md px-2 py-1 text-left text-xs transition-colors hover:bg-muted"
          >
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: d.fill }}
              aria-hidden
            />
            <span className="truncate text-muted-foreground">{d.name}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
