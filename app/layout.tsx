import type React from "react"
import type { Metadata } from "next"
import { IBM_Plex_Mono, IBM_Plex_Sans, Instrument_Sans, Instrument_Serif } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { person } from "@/lib/content"

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif" })
const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans" })
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono" })
const alt = Instrument_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-alt" })

const description =
  "AI engineer and M.Sc. Data Science student at TU Dortmund. LLM agents, retrieval pipelines, evaluation, and the software and data work around them."

export const metadata: Metadata = {
  metadataBase: new URL(person.site),
  title: {
    default: `${person.name} · AI Engineer`,
    template: `%s · ${person.shortName}`,
  },
  description,
  keywords: ["AI Engineer", "Werkstudent", "HiWi", "Data Science", "TU Dortmund", "LLM agents", "RAG", "NL-to-SQL", "Python", "Machine Learning"],
  authors: [{ name: person.name }],
  creator: person.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: person.site,
    title: `${person.name} · AI Engineer`,
    description,
    siteName: person.name,
  },
  twitter: { card: "summary_large_image", title: `${person.name} · AI Engineer`, description },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable} ${mono.variable} ${alt.variable}`}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-3 focus:py-2"
        >
          Skip to content
        </a>
        <div className="flex min-h-screen flex-col">
          <Navigation />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      </body>
    </html>
  )
}
