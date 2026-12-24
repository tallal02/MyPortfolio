import type { Metadata } from "next"
import { WorkIndex } from "@/components/work-index"
import { listed } from "@/lib/content"

export const metadata: Metadata = {
  title: "Work",
  description: "Every project and role: AI and machine learning, software engineering and data.",
}

export default function WorkPage() {
  return (
    <div className="mx-auto max-w-page px-5 pt-16 sm:px-8 sm:pt-20">
      <p className="label">Index</p>
      <h1 className="mt-4 font-serif text-[clamp(2.75rem,6vw,4.75rem)] leading-none text-paper">All work</h1>
      <p className="mb-12 mt-6 max-w-prose text-[1.05rem] leading-relaxed text-paper-dim text-pretty">
        Jobs and projects, newest work first. Most of it is AI and machine learning; the rest is the software and data
        engineering that AI work keeps depending on. Each one has a full write-up.
      </p>
      <WorkIndex items={listed} />
    </div>
  )
}
