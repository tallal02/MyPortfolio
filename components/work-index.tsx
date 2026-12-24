"use client"

import { useState } from "react"
import Link from "next/link"
import { areaGroups, type Area, type Entry } from "@/lib/content"

export function WorkIndex({ items }: { items: Entry[] }) {
  const [area, setArea] = useState<Area | null>(null)
  const shown = area ? items.filter((e) => e.areas.includes(area)) : items
  const count = (a: Area) => items.filter((e) => e.areas.includes(a)).length

  const chip = (on: boolean) =>
    `border px-2.5 py-1 font-mono text-[0.72rem] transition-colors ${
      on ? "border-ember bg-ember text-ink" : "border-rule-strong text-paper-dim hover:border-paper-dim hover:text-paper"
    }`

  return (
    <div>
      <div role="group" aria-label="Filter by area" className="mb-10 space-y-3 border-y border-rule py-5">
        <div className="flex items-baseline gap-4">
          <span className="label w-20 shrink-0">Show</span>
          <button type="button" aria-pressed={area === null} onClick={() => setArea(null)} className={chip(area === null)}>
            Everything <span className={area === null ? "text-ink/70" : "text-paper-faint"}>{items.length}</span>
          </button>
        </div>
        {areaGroups.map((g) => (
          <div key={g.group} className="flex items-baseline gap-4">
            <span className="label w-20 shrink-0">{g.group}</span>
            <div className="flex flex-wrap gap-2">
              {g.areas
                .filter((a) => count(a) > 0)
                .map((a) => {
                  const on = area === a
                  return (
                    <button key={a} type="button" aria-pressed={on} onClick={() => setArea(on ? null : a)} className={chip(on)}>
                      {a} <span className={on ? "text-ink/70" : "text-paper-faint"}>{count(a)}</span>
                    </button>
                  )
                })}
            </div>
          </div>
        ))}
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
                {e.areas.map((a) => (
                  <span key={a} className={a === area ? "text-ember" : undefined}>
                    {a}
                  </span>
                ))}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
