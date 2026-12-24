"use client"

import { useState } from "react"
import Link from "next/link"
import { laneLabel, type Entry, type Lane } from "@/lib/content"

const filters: (Lane | "all")[] = ["all", "ai", "software", "data"]

export function WorkIndex({ items }: { items: Entry[] }) {
  const [lane, setLane] = useState<Lane | "all">("all")
  const shown = lane === "all" ? items : items.filter((e) => e.lanes.includes(lane))
  const count = (l: Lane | "all") => (l === "all" ? items.length : items.filter((e) => e.lanes.includes(l)).length)

  return (
    <div>
      <div role="group" aria-label="Filter by kind of work" className="mb-8 flex flex-wrap gap-2">
        {filters.map((f) => {
          const on = f === lane
          return (
            <button
              key={f}
              type="button"
              aria-pressed={on}
              onClick={() => setLane(f)}
              className={`border px-3 py-1.5 font-mono text-xs transition-colors ${
                on ? "border-ember bg-ember text-ink" : "border-rule-strong text-paper-dim hover:border-paper-dim hover:text-paper"
              }`}
            >
              {f === "all" ? "Everything" : laneLabel[f]} <span className={on ? "text-ink/70" : "text-paper-faint"}>{count(f)}</span>
            </button>
          )
        })}
      </div>

      <ol className="m-0 list-none border-t border-rule p-0">
        {shown.map((e) => (
          <li key={e.slug} className="border-b border-rule">
            <Link href={`/work/${e.slug}`} className="group grid gap-2 py-6 transition-colors hover:bg-ink-2 sm:grid-cols-12 sm:gap-6 sm:px-2">
              <span className="label sm:col-span-2 sm:pt-2">{e.type === "work" ? "Work" : "Project"}</span>
              <span className="sm:col-span-7">
                <span className="block font-serif text-2xl leading-tight text-paper transition-colors group-hover:text-ember">{e.title}</span>
                <span className="mt-1 block text-sm text-paper-faint">{e.kind}</span>
                <span className="mt-3 block max-w-prose text-[0.95rem] leading-relaxed text-paper-dim">{e.teaser}</span>
              </span>
              <span className="flex flex-wrap content-start gap-x-3 gap-y-1 font-mono text-[0.7rem] text-paper-faint sm:col-span-3 sm:justify-end sm:pt-2 sm:text-right">
                {e.period && <span className="w-full">{e.period}</span>}
                {e.lanes.map((l) => (
                  <span key={l}>{laneLabel[l]}</span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
