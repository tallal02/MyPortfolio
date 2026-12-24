import Link from "next/link"
import { EntryFigure } from "@/components/figures"
import { SectionHeader } from "@/components/section-header"
import { Hero } from "@/components/hero"
import { featured, laneLabel, listed, person, work, type Lane } from "@/lib/content"

const lanes: Lane[] = ["ai", "software", "data"]

export default function HomePage() {
  return (
    <div className="mx-auto max-w-page px-5 sm:px-8">
      <Hero />

      {/* ─────────── Selected work ─────────── */}
      <section aria-labelledby="selected-work">
        <SectionHeader
          n="01"
          id="selected-work"
          title="Selected work"
          aside={
            <Link href="/work" className="link">
              All {listed.length} →
            </Link>
          }
        />

        <div className="space-y-24">
          {featured.map((e, i) => (
            <article key={e.slug} className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <p className="label">
                  {String(i + 1).padStart(2, "0")} <span className="text-rule-strong">—</span>{" "}
                  {e.type === "work" ? "Work" : "Project"}
                  {e.period ? ` · ${e.period}` : ""}
                </p>
                <h3 className="mt-4 font-serif text-[2.1rem] leading-[1.05] text-paper text-balance">
                  <Link href={`/work/${e.slug}`} className="transition-colors hover:text-ember">
                    {e.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm text-paper-faint">{e.kind}</p>
                <p className="mt-5 leading-relaxed text-paper-dim text-pretty">{e.teaser}</p>

                {e.facts && (
                  <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-rule pt-5">
                    {e.facts.slice(0, 4).map((f) => (
                      <div key={f.label}>
                        <dt className="font-mono text-lg text-paper">{f.value}</dt>
                        <dd className="mt-0.5 text-xs leading-snug text-paper-faint">{f.label}</dd>
                      </div>
                    ))}
                  </dl>
                )}

                <p className="mt-6 font-mono text-xs leading-relaxed text-paper-faint">{e.stack.slice(0, 8).join(" · ")}</p>

                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                  <Link href={`/work/${e.slug}`} className="link">
                    Full write-up →
                  </Link>
                  {e.repo && (
                    <a href={e.repo} target="_blank" rel="noopener noreferrer" className="link">
                      Code ↗
                    </a>
                  )}
                </div>
              </div>

              <div className="md:col-span-7">{e.figure && <EntryFigure id={e.figure} n={i + 1} />}</div>
            </article>
          ))}
        </div>
      </section>

      {/* ─────────── Experience ─────────── */}
      <section className="mt-32" aria-labelledby="experience">
        <SectionHeader
          n="02"
          id="experience"
          title="Experience"
          aside={
            <Link href="/about" className="link">
              Education & more →
            </Link>
          }
        />
        <ol className="m-0 list-none p-0">
          {work.map((w) => {
            const [role, org] = w.kind.split(" · ")
            const inner = (
              <div className="grid gap-1 py-5 sm:grid-cols-12 sm:gap-6">
                <span className="font-mono text-xs text-paper-faint sm:col-span-3 sm:pt-1">{w.period ?? "During B.Sc."}</span>
                <span className="sm:col-span-6">
                  <span className="text-paper">{role}</span>
                  <span className="text-paper-faint"> · {org}</span>
                  <span className="mt-1 block text-sm text-paper-dim">{w.teaser}</span>
                </span>
                <span className="text-sm text-paper-faint sm:col-span-3 sm:text-right">{w.location}</span>
              </div>
            )
            return (
              <li key={w.slug} className="border-b border-rule">
                {w.unlisted ? (
                  inner
                ) : (
                  <Link href={`/work/${w.slug}`} className="block transition-colors hover:bg-ink-2">
                    {inner}
                  </Link>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      {/* ─────────── Range ─────────── */}
      <section className="mt-32" aria-labelledby="range">
        <SectionHeader n="03" id="range" title="Everything else" />
        <p className="-mt-4 mb-10 max-w-prose text-paper-dim text-pretty">
          AI is where I spend most of my time, but the work keeps needing software and data around it. Every project,
          by the kind of work it is.
        </p>
        <div className="grid gap-10 md:grid-cols-3">
          {lanes.map((lane) => {
            const items = listed.filter((e) => e.lanes[0] === lane)
            return (
              <div key={lane}>
                <p className="label mb-3 border-b border-rule pb-3 text-paper-dim">
                  {laneLabel[lane]} <span className="text-paper-faint">· {items.length}</span>
                </p>
                <ul className="m-0 list-none space-y-3 p-0">
                  {items.map((e) => (
                    <li key={e.slug}>
                      <Link href={`/work/${e.slug}`} className="group block">
                        <span className="text-paper transition-colors group-hover:text-ember">{e.title}</span>
                        <span className="block text-xs text-paper-faint">{e.kind}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </section>

      {/* ─────────── Contact ─────────── */}
      <section className="mt-32" aria-labelledby="contact">
        <SectionHeader n="04" id="contact" title="Contact" />
        <p className="max-w-[20ch] font-serif text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.02] text-paper text-balance">
          Looking for a Werkstudent or HiWi role in AI or data.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-8">
          <a href={`mailto:${person.email}`} className="link font-mono text-lg">
            {person.email}
          </a>
          <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="link text-sm">
            LinkedIn ↗
          </a>
          <a href={person.github} target="_blank" rel="noopener noreferrer" className="link text-sm">
            GitHub ↗
          </a>
          <Link href="/contact" className="link text-sm">
            Send a message →
          </Link>
        </div>
      </section>
    </div>
  )
}
