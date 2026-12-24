import Link from "next/link"
import { person } from "@/lib/content"

export function Footer() {
  return (
    <footer className="mt-24 border-t border-rule">
      <div className="mx-auto flex max-w-page flex-col gap-6 px-5 py-10 sm:flex-row sm:items-end sm:justify-between sm:px-8">
        <div>
          <p className="font-serif text-2xl text-paper">{person.name}</p>
          <p className="label mt-2">
            {person.role} · {person.location}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper-dim">
          <li>
            <a className="link" href={`mailto:${person.email}`}>
              Email
            </a>
          </li>
          <li>
            <a className="link" href={person.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a className="link" href={person.github} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
          </li>
          <li>
            <Link className="link" href="/work">
              All work
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  )
}
