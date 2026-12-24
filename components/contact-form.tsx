"use client"

import type React from "react"
import { useState } from "react"

type Status = "idle" | "sending" | "sent" | "error"

const field =
  "w-full border-0 border-b border-rule-strong bg-transparent px-0 py-2.5 text-paper placeholder:text-paper-faint focus:border-ember focus:outline-none focus:ring-0"

export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle")

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))
    setStatus("sending")
    try {
      const res = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (json.success) {
        form.reset()
        setStatus("sent")
      } else {
        setStatus("error")
      }
    } catch {
      setStatus("error")
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-8">
      <div className="grid gap-8 sm:grid-cols-2">
        <label className="block">
          <span className="label">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="label">Email</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="label">Subject</span>
        <input name="subject" className={field} placeholder="Werkstudent or HiWi role, project, question…" />
      </label>
      <label className="block">
        <span className="label">Message</span>
        <textarea name="message" required rows={6} className={`${field} resize-y`} />
      </label>

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={status === "sending"}
          className="border border-ember bg-ember px-5 py-2.5 font-mono text-xs uppercase tracking-label text-ink transition-colors hover:bg-transparent hover:text-ember disabled:opacity-60"
        >
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        <p role="status" className="text-sm">
          {status === "sent" && <span className="text-paper">Thanks, it's on its way. I'll reply by email.</span>}
          {status === "error" && (
            <span className="text-ember">That didn't go through. Please email me directly instead.</span>
          )}
        </p>
      </div>
    </form>
  )
}
