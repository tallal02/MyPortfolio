"use client"

import { useState } from "react"
import Link from "next/link"
import { areaGroups, type Area, type Entry } from "@/lib/content"

export function WorkIndex({ items }: { items: Entry[] }) {
  const [area, setArea] = useState<Area | null>(null)
  const [open, setOpen] = useState<string | null>(null)
  const shown = area ? items.filter((e) => e.areas.includes(area)) : items
  const count = (a: Area) => items.filter((e) => e.areas.includes(a)).length
  const openGroup = areaGroups.find((g) => g.group === open)

  const chip = (on: boolean) =>
    `border px-2.5 py-1 font-mono text-[0.72rem] transition-colors ${
      on ? "border-ember bg-ember text-ink" : "border-rule-strong text-paper-dim hover:border-paper-dim hover:text-paper"
    }`

  return (
    <div>
      <div className="border-t border-rule py-4">
        <div role="group" aria-label="Filter by area" className="flex flex-wrap items-center gap-2">
          <span className="label mr-2">Filter</span>
          <button
            type="button"
            aria-pressed={area === null}
            onClick={() => {
              setArea(null)
              setOpen(null)
            }}
            className={chip(area === null)}
          >
            Everything <span className={area === null ? "text-ink/70" : "text-paper-faint"}>{items.length}</span>
          </button>
          {areaGroups.map((g) => {
            const picked = area && (g.areas as readonly string[]).includes(area) ? area : null
            const isOpen = open === g.group
            return (
              <button
                key={g.group}
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : g.group)}
                className={`${chip(!!picked)} ${isOpen && !picked ? "border-paper-dim text-paper" : ""}`}
              >
                {g.group}
                {picked && <span className="text-ink/80"> · {picked}</span>}
                <span aria-hidden className="ml-1.5 inline-block transition-transform" style={{ transform: isOpen ? "rotate(180deg)" : "none" }}>
                  ▾
                </span>
              </button>
            )
          })}
        </div>

        {openGroup && (
          <div className="mt-3 flex flex-wrap gap-2 border-t border-rule pt-3 sm:pl-[4.6rem]">
            {openGroup.areas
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
        )}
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
