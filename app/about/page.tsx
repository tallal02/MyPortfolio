import type { Metadata } from "next"
import Link from "next/link"
import { SectionHeader } from "@/components/section-header"
import { certifications, education, languages, leadership, person, skills, summary, work } from "@/lib/content"

export const metadata: Metadata = {
  title: "About",
  description: "Experience, education, skills, certifications and leadership.",
}

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-page px-5 pt-16 sm:px-8 sm:pt-20">
      <p className="label">About</p>
      <h1 className="mt-4 max-w-[18ch] font-serif text-[clamp(2.75rem,6vw,4.75rem)] leading-[1.0] text-paper text-balance">
        {person.name}
      </h1>
      <div className="mt-8 max-w-prose space-y-4 text-[1.05rem] leading-relaxed text-paper-dim text-pretty">
        {summary.map((p) => (
          <p key={p}>{p}</p>
        ))}
      </div>

      {/* Experience */}
      <section className="mt-24">
        <SectionHeader n="01" id="experience" title="Experience" />
        <ol className="m-0 list-none p-0">
          {work.map((w) => {
            const [role, org] = w.kind.split(" · ")
            return (
              <li key={w.slug} className="grid gap-2 border-b border-rule py-7 sm:grid-cols-12 sm:gap-6">
                <span className="font-mono text-xs text-paper-faint sm:col-span-3 sm:pt-1.5">{w.period ?? "During B.Sc."}</span>
                <div className="sm:col-span-9">
                  <p className="font-serif text-2xl leading-tight text-paper">{role}</p>
                  <p className="mt-1 text-sm text-paper-faint">
                    {org} · {w.location}
                  </p>
                  <p className="mt-3 max-w-prose leading-relaxed text-paper-dim">{w.teaser}</p>
                  {w.unlisted ? (
                    <ul className="mt-3 m-0 list-none space-y-2 p-0">
                      {w.sections[0].bullets.map((b) => (
                        <li key={b} className="relative pl-5 text-sm leading-relaxed text-paper-dim">
                          <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-ember" />
                          {b}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <Link href={`/work/${w.slug}`} className="link mt-4 inline-block text-sm">
                      Full write-up →
                    </Link>
                  )}
                </div>
              </li>
            )
          })}
        </ol>
      </section>

      {/* Education */}
      <section className="mt-24">
        <SectionHeader n="02" id="education" title="Education" />
        <div className="grid gap-12 md:grid-cols-2">
          {education.map((ed) => (
            <div key={ed.school}>
              <p className="font-mono text-xs text-paper-faint">{ed.period}</p>
              <p className="mt-3 font-serif text-2xl leading-tight text-paper">{ed.degree}</p>
              <p className="mt-1 text-sm text-paper-faint">
                {ed.school} · {ed.location}
              </p>
              <p className="mt-4 leading-relaxed text-paper-dim">{ed.note}</p>
              <p className="mt-4 font-mono text-xs leading-relaxed text-paper-faint">{ed.areas.join(" · ")}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills */}
      <section className="mt-24">
        <SectionHeader n="03" id="skills" title="Skills" />
        <dl className="m-0">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-2 border-b border-rule py-4 sm:grid-cols-12 sm:gap-6">
              <dt className="label pt-0.5 text-paper-dim sm:col-span-3">{s.group}</dt>
              <dd className="m-0 leading-relaxed text-paper sm:col-span-9">{s.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Certifications + languages */}
      <section className="mt-24 grid gap-16 md:grid-cols-2">
        <div>
          <SectionHeader n="04" id="certifications" title="Certificates" />
          <ul className="m-0 list-none space-y-6 p-0">
            {certifications.map((c) => (
              <li key={c.name}>
                <p className="text-paper">{c.name}</p>
                <p className="mt-1 font-mono text-xs text-paper-faint">
                  {c.issuer}
                  {c.date ? ` · ${c.date}` : ""}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-paper-dim">{c.detail}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <SectionHeader n="05" id="languages" title="Languages" />
          <dl className="m-0">
            {languages.map((l) => (
              <div key={l.name} className="flex items-baseline justify-between border-b border-rule py-3">
                <dt className="text-paper">{l.name}</dt>
                <dd className="m-0 font-mono text-xs text-paper-dim">{l.level}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Leadership */}
      <section className="mt-24">
        <SectionHeader n="06" id="leadership" title="Leadership" />
        <div className="grid gap-12 md:grid-cols-2">
          {leadership.map((l) => (
            <div key={l.org}>
              <p className="font-mono text-xs text-paper-faint">{l.period}</p>
              <p className="mt-3 font-serif text-2xl leading-tight text-paper">{l.role}</p>
              <p className="mt-1 text-sm text-paper-faint">{l.org}</p>
              <ul className="mt-4 m-0 list-none space-y-2.5 p-0">
                {l.bullets.map((b) => (
                  <li key={b} className="relative pl-5 text-[0.95rem] leading-relaxed text-paper-dim">
                    <span aria-hidden className="absolute left-0 top-[0.7em] h-px w-2.5 bg-ember" />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
