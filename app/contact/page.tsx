import type { Metadata } from "next"
import { ContactForm } from "@/components/contact-form"
import { person } from "@/lib/content"

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch about Werkstudent and HiWi roles in AI and data.",
}

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-page px-5 pt-16 sm:px-8 sm:pt-20">
      <div className="grid gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <p className="label">Contact</p>
          <h1 className="mt-4 font-serif text-[clamp(2.75rem,6vw,4.5rem)] leading-[1.0] text-paper text-balance">
            Let's talk.
          </h1>
          <p className="mt-6 max-w-prose leading-relaxed text-paper-dim text-pretty">
            I'm looking for a Werkstudent or HiWi role in AI, machine learning or data engineering, alongside my M.Sc. at TU
            Dortmund. Email is fastest; the form sends to the same inbox.
          </p>

          <dl className="mt-10 space-y-5 border-t border-rule pt-6 text-sm">
            <div>
              <dt className="label">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${person.email}`} className="link font-mono">
                  {person.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="label">Elsewhere</dt>
              <dd className="mt-1 flex gap-5">
                <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="link">
                  LinkedIn ↗
                </a>
                <a href={person.github} target="_blank" rel="noopener noreferrer" className="link">
                  GitHub ↗
                </a>
              </dd>
            </div>
            <div>
              <dt className="label">Based in</dt>
              <dd className="mt-1 text-paper">{person.location}</dd>
            </div>
          </dl>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <ContactForm />
        </div>
      </div>
    </div>
  )
}
