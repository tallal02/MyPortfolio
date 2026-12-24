"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { person } from "@/lib/content"

const items = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
]

export function Navigation() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => setOpen(false), [pathname])

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`))

  return (
    <header className="sticky top-0 z-40 border-b border-rule bg-ink/90 backdrop-blur-sm">
      <div className="mx-auto flex h-14 max-w-page items-center justify-between px-5 sm:px-8">
        <Link href="/" className="font-serif text-[1.35rem] leading-none text-paper">
          {person.shortName}
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-7 text-sm md:flex">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`transition-colors hover:text-paper ${isActive(item.href) ? "text-paper" : "text-paper-dim"}`}
            >
              {item.name}
            </Link>
          ))}
          <a
            href={`mailto:${person.email}`}
            className="border border-rule-strong px-3 py-1.5 font-mono text-xs text-paper transition-colors hover:border-ember hover:text-ember"
          >
            Email me
          </a>
        </nav>

        <button
          type="button"
          className="font-mono text-xs uppercase tracking-label text-paper-dim md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-rule px-5 pb-5 md:hidden">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block border-b border-rule py-3 font-serif text-2xl text-paper"
            >
              {item.name}
            </Link>
          ))}
          <a href={`mailto:${person.email}`} className="mt-4 inline-block font-mono text-xs text-ember">
            {person.email}
          </a>
        </nav>
      )}
    </header>
  )
}
