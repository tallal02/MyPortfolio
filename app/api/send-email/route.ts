import { NextResponse } from "next/server"
import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

// Visitor input goes into an HTML email, so escape it first.
const escape = (s: unknown) =>
  String(s ?? "")
    .slice(0, 5000)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  if (!body || !body.name || !body.email || !body.message) {
    return NextResponse.json({ success: false, error: "Missing fields" }, { status: 400 })
  }

  try {
    const data = await resend.emails.send({
      from: "Muhammad Tallal <onboarding@resend.dev>",
      to: "mmtallal@gmail.com",
      subject: String(body.subject || "New message from your portfolio site").slice(0, 200),
      replyTo: String(body.email).slice(0, 320),
      html: `
        <h2>You've received a new message</h2>
        <p><strong>Name:</strong> ${escape(body.name)}</p>
        <p><strong>Email:</strong> ${escape(body.email)}</p>
        <p><strong>Message:</strong></p>
        <p>${escape(body.message).replace(/\n/g, "<br />")}</p>
      `,
    })

    if (data.error) {
      console.error("Resend error:", data.error)
      return NextResponse.json({ success: false }, { status: 502 })
    }
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Error sending email:", error)
    return NextResponse.json({ success: false }, { status: 500 })
  }
}
