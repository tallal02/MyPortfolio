import Link from "next/link"

export default function NotFound() {
  return (
    <div className="mx-auto max-w-page px-5 py-32 sm:px-8">
      <p className="label">404</p>
      <h1 className="mt-4 font-serif text-[clamp(2.75rem,6vw,4.5rem)] leading-none text-paper">Nothing here.</h1>
      <p className="mt-6 text-paper-dim">The page may have moved when the site was rebuilt.</p>
      <div className="mt-8 flex gap-6 text-sm">
        <Link href="/" className="link">
          Home
        </Link>
        <Link href="/work" className="link">
          All work
        </Link>
      </div>
    </div>
  )
}
