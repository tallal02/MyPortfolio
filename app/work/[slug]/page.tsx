import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { EntryFigure } from "@/components/figures"
import { entries, getEntry, laneLabel, listed } from "@/lib/content"

type Params = Promise<{ slug: string }>

export function generateStaticParams() {
  return entries.filter((e) => !e.unlisted).map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const e = getEntry((await params).slug)
  return e ? { title: e.title, description: e.teaser } : {}
}

export default async function EntryPage({ params }: { params: Params }) {
  const e = getEntry((await params).slug)
  if (!e || e.unlisted) notFound()

  const i = listed.findIndex((x) => x.slug === e.slug)
  const prev = listed[i - 1]
  const next = listed[i + 1]

  return (
    <article className="mx-auto max-w-page px-5 pt-12 sm:px-8 sm:pt-16">
      <Link href="/work" className="label transition-colors hover:text-ember">
        ← All work
      </Link>

      <header className="mt-10 grid gap-8 border-b border-rule pb-10 md:grid-cols-12">
        <div className="md:col-span-8">
          <p className="label">{e.type === "work" ? "Work" : "Project"}</p>
          <h1 className="mt-4 font-serif text-[clamp(2.5rem,5.5vw,4.5rem)] leading-[1.02] text-paper text-balance">{e.title}</h1>
          <p className="mt-4 text-paper-dim">{e.kind}</p>
        </div>
        <dl className="grid grid-cols-2 gap-5 self-end text-sm md:col-span-4 md:grid-cols-1">
          {e.period && (
            <div>
              <dt className="label">When</dt>
              <dd className="mt-1 text-paper">{e.period}</dd>
            </div>
          )}
          {e.location && (
            <div>
              <dt className="label">Where</dt>
              <dd className="mt-1 text-paper">{e.location}</dd>
            </div>
          )}
          <div>
            <dt className="label">Kind</dt>
            <dd className="mt-1 text-paper">{e.lanes.map((l) => laneLabel[l]).join(", ")}</dd>
          </div>
          {e.repo && (
            <div>
              <dt className="label">Code</dt>
              <dd className="mt-1">
                <a href={e.repo} target="_blank" rel="noopener noreferrer" className="link">
                  GitHub ↗
                </a>
              </dd>
            </div>
          )}
        </dl>
      </header>

      <div className="mt-12 grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="space-y-4 text-[1.1rem] leading-relaxed text-paper text-pretty">
            {e.overview.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          {e.sections.map((s, si) => (
            <section key={s.heading ?? si} className="mt-12">
              <h2 className="label mb-4 border-b border-rule pb-3 text-paper-dim">{s.heading ?? "What I did"}</h2>
              <ul className="m-0 list-none space-y-3 p-0">
                {s.bullets.map((b) => (
                  <li key={b} className="relative pl-5 leading-relaxed text-paper-dim text-pretty">
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-ember" />
                    {b}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <aside className="space-y-10 md:col-span-5">
          {e.figure && <EntryFigure id={e.figure} n={1} />}

          {e.facts && (
            <div>
              <h2 className="label mb-4 border-b border-rule pb-3 text-paper-dim">In numbers</h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-5">
                {e.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="font-mono text-xl text-paper">{f.value}</dt>
                    <dd className="mt-1 text-xs leading-snug text-paper-faint">{f.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {e.stack.length > 0 && (
            <div>
              <h2 className="label mb-4 border-b border-rule pb-3 text-paper-dim">Stack</h2>
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {e.stack.map((t) => (
                  <li key={t} className="border border-rule px-2 py-1 font-mono text-[0.72rem] text-paper-dim">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <nav aria-label="More work" className="mt-24 grid border-t border-rule sm:grid-cols-2">
        {prev ? (
          <Link href={`/work/${prev.slug}`} className="group py-6 pr-6">
            <span className="label">← Previous</span>
            <span className="mt-2 block font-serif text-xl text-paper transition-colors group-hover:text-ember">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/work/${next.slug}`} className="group border-t border-rule py-6 sm:border-l sm:border-t-0 sm:pl-6 sm:text-right">
            <span className="label">Next →</span>
            <span className="mt-2 block font-serif text-xl text-paper transition-colors group-hover:text-ember">{next.title}</span>
          </Link>
        )}
      </nav>
    </article>
  )
}
