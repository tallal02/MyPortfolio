import Link from "next/link"
import { EntryFigure } from "@/components/figures"
import { SectionHeader } from "@/components/section-header"
import { Hero } from "@/components/hero"
import { areaGroups, featured, listed, person, work } from "@/lib/content"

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

      {/* ─────────── By area ─────────── */}
      <section className="mt-32" aria-labelledby="areas">
        <SectionHeader
          n="03"
          id="areas"
          title="By area"
          aside={
            <Link href="/work" className="link">
              Filter all work →
            </Link>
          }
        />
        <p className="-mt-4 mb-10 max-w-prose text-paper-dim text-pretty">
          Most of my work is AI, and it needs software and data around it. Every project and role, indexed by what it
          involved. Many appear more than once.
        </p>
        <div className="space-y-12">
          {areaGroups.map((g) => (
            <div key={g.group}>
              <p className="label mb-1 text-ember">{g.group}</p>
              <dl className="m-0">
                {g.areas.map((area) => {
                  const items = listed.filter((e) => e.areas.includes(area))
                  if (!items.length) return null
                  return (
                    <div key={area} className="grid gap-2 border-b border-rule py-4 sm:grid-cols-12 sm:gap-6">
                      <dt className="text-paper sm:col-span-3">{area}</dt>
                      <dd className="m-0 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.95rem] sm:col-span-9">
                        {items.map((e) => (
                          <Link key={e.slug} href={`/work/${e.slug}`} className="link text-paper-dim">
                            {e.type === "work" ? e.kind.split(" · ")[1] : e.title}
                            {e.type === "work" && <span className="ml-1.5 font-mono text-[0.65rem] text-paper-faint">WORK</span>}
                          </Link>
                        ))}
                      </dd>
                    </div>
                  )
                })}
              </dl>
            </div>
          ))}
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
