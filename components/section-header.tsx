import type React from "react"

export function SectionHeader({ n, title, aside, id }: { n: string; title: string; aside?: React.ReactNode; id?: string }) {
  return (
    <div id={id} className="mb-10 flex scroll-mt-20 items-end justify-between gap-6 border-b border-rule pb-4">
      <div className="flex items-baseline gap-4">
        <span className="label text-ember">§ {n}</span>
        <h2 className="font-serif text-3xl leading-none text-paper sm:text-4xl">{title}</h2>
      </div>
      {aside && <div className="shrink-0 text-sm">{aside}</div>}
    </div>
  )
}
