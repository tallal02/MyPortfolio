import { person } from "@/lib/content"

function Links() {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
      <a href={`mailto:${person.email}`} className="link">
        {person.email}
      </a>
      <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="link">
        LinkedIn ↗
      </a>
      <a href={person.github} target="_blank" rel="noopener noreferrer" className="link">
        GitHub ↗
      </a>
    </div>
  )
}

function Status() {
  return (
    <span className="inline-flex items-center gap-2">
      <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-ember" />
      Open to Werkstudent & HiWi roles
    </span>
  )
}

/** Home page opening: name first, quiet. */
export function Hero() {
  return (
    <section className="pb-28 pt-20 sm:pt-28">
      <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm text-paper-faint">
        <span>NRW, Germany (Open to Relocation)</span>
        <span className="hidden text-rule-strong sm:inline">·</span>
        <Status />
      </p>
      <h1 className="mt-8 font-alt text-[clamp(2.5rem,5vw,3.75rem)] font-medium leading-[1.05] tracking-[-0.025em] text-paper">
        Tallal Eatazaz
      </h1>
      <p className="mt-3 font-alt text-[clamp(1.25rem,2.2vw,1.6rem)] leading-snug tracking-[-0.01em] text-paper-dim">
        AI engineer. Studying Data Science at TU Dortmund.
      </p>
      <p className="mt-8 max-w-[38rem] leading-relaxed text-paper-dim text-pretty">
        I build LLM agents and retrieval systems, and the backend and evaluation work that makes them usable. Most
        recently at Oak Street Technologies, on natural-language-to-SQL agents for an enterprise payroll platform.
      </p>
      <div className="mt-10">
        <Links />
      </div>
    </section>
  )
}
